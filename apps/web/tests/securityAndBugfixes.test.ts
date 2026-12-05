import { describe, it, expect, vi, beforeEach } from "vitest";

const { mockAuth, mockPrisma, mockSendNotification } = vi.hoisted(() => ({
  mockAuth: vi.fn(),
  mockSendNotification: vi.fn().mockResolvedValue(undefined),
  mockPrisma: {
    user: { findFirst: vi.fn(), findUnique: vi.fn(), findMany: vi.fn() },
    parentLink: { findUnique: vi.fn() },
    guardianOf: { create: vi.fn(), delete: vi.fn(), findMany: vi.fn() },
    student: { findUnique: vi.fn(), findFirst: vi.fn(), update: vi.fn() },
    feeAssignment: { findUnique: vi.fn(), findFirst: vi.fn(), findMany: vi.fn() },
    transaction: {
      findUnique: vi.fn(),
      findMany: vi.fn(),
      groupBy: vi.fn(),
      update: vi.fn(),
    },
    reminderLog: { create: vi.fn() },
    pushSubscription: { findMany: vi.fn() },
    waiver: { create: vi.fn() },
    auditLog: { create: vi.fn() },
    school: { findUnique: vi.fn() },
    $queryRaw: vi.fn(),
    $transaction: vi.fn(),
  },
}));

vi.mock("@/auth", () => ({
  auth: mockAuth,
  handlers: { GET: vi.fn(), POST: vi.fn() },
  signIn: vi.fn(),
  signOut: vi.fn(),
}));

vi.mock("@smart-school/db", () => ({
  prisma: mockPrisma,
  PaymentChannel: { upi: "upi", cash: "cash", cheque: "cheque" },
  ReconciliationStatus: {
    posted: "posted",
    flagged: "flagged",
    reversed: "reversed",
    cheque_pending: "cheque_pending",
  },
}));

vi.mock("web-push", () => ({
  default: {
    setVapidDetails: vi.fn(),
    sendNotification: mockSendNotification,
  },
}));

vi.mock("@smart-school/ai", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@smart-school/ai")>();
  return {
    ...actual,
    copilotQuery: vi.fn().mockResolvedValue({ type: "answer", text: "Mocked copilot response" }),
    draftReminderText: vi.fn().mockResolvedValue("Mocked reminder draft text"),
  };
});

const { mockUpload } = vi.hoisted(() => ({
  mockUpload: vi.fn().mockResolvedValue({ error: { message: "test storage fallback" } }),
}));

vi.mock("@/lib/supabase-admin", () => ({
  supabaseAdmin: {
    storage: {
      from: vi.fn(() => ({
        upload: mockUpload,
        getPublicUrl: vi.fn(() => ({ data: { publicUrl: "https://example.com/mock" } })),
      })),
    },
  },
}));

import { requireAdminForSchool } from "@/lib/require-session";
import { addStudentToParent, removeStudentFromParent, payDueViaUpi, getParentLinkId } from "@/app/actions/parents";
import { generate80CTaxCertificateAction as generate80CFromReceipts } from "@/app/actions/receipts";
import { copilotQueryAction } from "@/app/actions/ai";
import { updateStudentStatus } from "@/app/actions/students";
import { queueRemindersForStudent } from "@/app/actions/defaulters";
import { reverseTransaction, getLedgerSnapshot } from "@/app/actions/ledger";
import { exportTallyXmlReport } from "@/app/actions/reports";

describe("Security, AuthZ & Bugfix Regression Suite", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPrisma.$transaction.mockImplementation(async (cb: any) => cb(mockPrisma));
  });

  it("requireAdminForSchool rejects an authenticated parent session even in non-prod", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "parent-1", role: "parent", schoolId: "school-1", parentLinkId: "pl-1" },
    });

    await expect(requireAdminForSchool("school-1")).rejects.toThrow(/Admin access required/i);
  });

  it("addStudentToParent and removeStudentFromParent reject parent callers (Admin-only)", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "parent-1", role: "parent", schoolId: "school-1", parentLinkId: "pl-1" },
    });

    mockPrisma.student.findUnique.mockResolvedValue({ id: "stu-1", schoolId: "school-1" });
    mockPrisma.parentLink.findUnique.mockResolvedValue({ id: "pl-target", userId: "parent-2" });

    await expect(addStudentToParent("parent-2", "stu-1")).rejects.toThrow(/Admin access required/i);
    await expect(removeStudentFromParent("parent-2", "stu-1")).rejects.toThrow(/Admin access required/i);
  });

  it("payDueViaUpi resolves real DB ParentLink by userId even if JWT parentLinkId equals userId", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "parent-user-1", role: "parent", schoolId: "school-1", parentLinkId: "parent-user-1" },
    });

    mockPrisma.parentLink.findUnique.mockResolvedValue({ id: "pl-real-db-id", userId: "parent-user-1" });
    mockPrisma.feeAssignment.findUnique.mockResolvedValue({
      id: "fa-1",
      amount: { toNumber: () => 1000 },
      student: { guardianOf: [{ parentLinkId: "pl-real-db-id" }] },
      transactions: [],
      waivers: [],
    });

    // Ownership should succeed and reach Razorpay call (not throw "You do not have access")
    await expect(payDueViaUpi("fa-1", 500)).rejects.not.toThrow(/do not have access/i);
  });

  it("receipts.ts generate80CTaxCertificateAction blocks IDOR for unlinked student and returns 0 when 0 paid", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "parent-1", role: "parent", schoolId: "school-1", parentLinkId: "pl-1" },
    });

    // Case 1: unlinked student -> must throw UnauthorizedError (no Aarav Sharma fallback!)
    mockPrisma.student.findUnique.mockResolvedValueOnce({
      id: "other-student",
      name: "Other Child",
      class: "10A",
      admissionNumber: "ADM-99",
      school: { name: "School" },
      guardianOf: [{ parentLinkId: "pl-other", parentLink: { userId: "parent-other" } }],
      feeAssignments: [],
    });

    await expect(generate80CFromReceipts("other-student", "2025-26")).rejects.toThrow(/do not have access|Unauthorized/i);

    // Case 2: linked student with 0 tuition paid -> must return 0, not 15000
    mockPrisma.student.findUnique.mockResolvedValueOnce({
      id: "my-student",
      name: "My Child",
      class: "8B",
      admissionNumber: "ADM-10",
      school: { name: "School" },
      guardianOf: [{ parentLinkId: "pl-1", parentLink: { userId: "parent-1" } }],
      feeAssignments: [],
    });

    const cert = await generate80CFromReceipts("my-student", "2025-26");
    expect(cert.deductibleTuitionAmount).toBe(0);
    expect(cert.totalTuitionFeePaid).toBe(0);
  });

  it("copilotQueryAction ignores untrusted client parentLinkId and derives from requireParentSession", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "parent-1", role: "parent", schoolId: "school-1", parentLinkId: "pl-real" },
    });
    mockPrisma.school.findUnique.mockResolvedValue({ name: "Test School" });
    mockPrisma.parentLink.findUnique.mockResolvedValue({ id: "pl-real", guardianOf: [] });

    await copilotQueryAction("parent", "school-1", "show my dues", [], {
      parentLinkId: "VICTIM_LINK_ID",
    });

    expect(mockPrisma.parentLink.findUnique).toHaveBeenCalledWith(
      expect.objectContaining({
        where: { userId: "parent-1" },
      })
    );
  });

  it("getParentLinkId ignores arbitrary userId argument and uses authenticated session parentUserId", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "parent-1", role: "parent", schoolId: "school-1", parentLinkId: "pl-1" },
    });
    mockPrisma.parentLink.findUnique.mockResolvedValue({ id: "pl-1" });

    await getParentLinkId("VICTIM_USER_ID");

    expect(mockPrisma.parentLink.findUnique).toHaveBeenCalledWith(
      expect.objectContaining({ where: { userId: "parent-1" } })
    );
  });

  it("updateStudentStatus always records verified sessionAdminId in AuditLog", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "real-session-admin", role: "admin", schoolId: "school-1" },
    });
    mockPrisma.student.findUnique.mockResolvedValue({
      id: "stu-1",
      schoolId: "school-1",
      status: "active",
      feeAssignments: [
        { id: "fa-1", amount: { toNumber: () => 500 }, transactions: [], waivers: [] },
      ],
    });
    mockPrisma.student.update.mockResolvedValue({ id: "stu-1", status: "withdrawn" });

    await updateStudentStatus("stu-1", "spoofed-client-admin", {
      status: "withdrawn",
      balanceDisposition: "write_off",
    });

    expect(mockPrisma.auditLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ actorId: "real-session-admin" }),
      })
    );
  });

  it("queueRemindersForStudent still triggers Tier 3 when prior log stored day-format tier 7", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "admin-1", role: "admin", schoolId: "school-1" },
    });
    const due20DaysAgo = new Date(Date.now() - 20 * 24 * 60 * 60 * 1000);

    mockPrisma.student.findFirst.mockResolvedValue({
      id: "stu-1",
      schoolId: "school-1",
      feeAssignments: [
        {
          id: "fa-1",
          amount: { toNumber: () => 5000 },
          dueDate: due20DaysAgo,
          transactions: [],
          waivers: [],
          reminderLogs: [{ tier: 7 }], // legacy day-based tier 2
        },
      ],
    });
    mockPrisma.feeAssignment.findFirst.mockResolvedValue({
      id: "fa-1",
      schoolId: "school-1",
      amount: { toNumber: () => 5000 },
      dueDate: due20DaysAgo,
      student: { name: "Aarav", guardianOf: [] },
      feeType: { name: "Tuition" },
      transactions: [],
      waivers: [],
    });
    mockPrisma.reminderLog.create.mockResolvedValue({ id: "rem-new" });

    const res = await queueRemindersForStudent("school-1", "stu-1");
    expect(res.queuedCount).toBe(1);
    expect(mockPrisma.reminderLog.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ tier: 3 }),
      })
    );
  });

  it("reverseTransaction rejects empty/whitespace reason", async () => {
    await expect(reverseTransaction("admin-1", "tx-1", "   ")).rejects.toThrow(/reason is required/i);
  });

  it("getLedgerSnapshot applies date filters to groupBy aggregates and rethrows non-network DB errors", async () => {
    const startDate = new Date("2026-01-01T00:00:00Z");
    const endDate = new Date("2026-01-31T23:59:59Z");

    mockPrisma.transaction.findMany.mockResolvedValue([]);
    mockPrisma.transaction.groupBy.mockResolvedValue([]);
    mockPrisma.$queryRaw.mockResolvedValue([{ outstanding: 0 }]);

    await getLedgerSnapshot("school-1", { startDate, endDate });

    expect(mockPrisma.transaction.groupBy).toHaveBeenCalledWith(
      expect.objectContaining({
        where: expect.objectContaining({
          schoolId: "school-1",
          postedAt: expect.objectContaining({ gte: startDate, lte: endDate }),
        }),
      })
    );

    mockPrisma.transaction.findMany.mockRejectedValueOnce(new Error("Invalid SQL syntax"));
    await expect(getLedgerSnapshot("school-1")).rejects.toThrow("Invalid SQL syntax");
  });

  it("exportTallyXmlReport escapes XML special characters in student and fee names", async () => {
    mockAuth.mockResolvedValue({
      user: { id: "admin-1", role: "admin", schoolId: "school-1" },
    });
    mockPrisma.transaction.findMany.mockResolvedValue([
      {
        id: "tx-1",
        channel: "cash",
        amount: { toNumber: () => 1000 },
        reconciliationStatus: "posted",
        postedAt: new Date("2026-01-15T10:00:00Z"),
        student: { id: "s1", name: "Rohan & Meera <Test>", admissionNumber: "A1" },
        feeAssignment: { feeType: { name: "Lab & Sports <Fee>" } },
      },
    ]);
    mockPrisma.transaction.groupBy.mockResolvedValue([
      { reconciliationStatus: "posted", _sum: { amount: { toNumber: () => 1000 } }, _count: { id: 1 } },
    ]);
    mockPrisma.$queryRaw.mockResolvedValue([{ outstanding: 0 }]);
    mockPrisma.user.findUnique.mockResolvedValue({ id: "admin-1" });
    mockPrisma.auditLog.create.mockResolvedValue({ id: "log-1" });

    const res = await exportTallyXmlReport("school-1", "2026-01-01", "2026-01-31");
    expect(res.count).toBe(1);
    const uploadedBuf: Buffer = mockUpload.mock.calls[0]?.[1];
    const xmlStr = uploadedBuf.toString("utf-8");
    expect(xmlStr).toContain("Rohan &amp; Meera &lt;Test&gt;");
    expect(xmlStr).toContain("Lab &amp; Sports &lt;Fee&gt;");
    expect(xmlStr).not.toContain("Rohan & Meera <Test>");
  });
});
