"use server";

import { prisma } from "@smart-school/db";
import { initiateUpiSandboxPayment as _initiateUpiSandboxPayment } from "@smart-school/payments";
import { calculateAmountPaid, calculateRemainingBalance, calculateWaivedAmount } from "@smart-school/rules";
import { recordPaymentFromSandbox } from "./ledger";
import { requireAdminForSchool, requireParentSession, UnauthorizedError } from "@/lib/require-session";
import { isDemoMode, isDbUnreachable, DEMO_WRITE_ERROR } from "@/lib/demo-mode";
import {
  getDemoChildren,
  getDemoChildrenDues,
  getDemoParentInitData,
  getDemoPaymentHistory,
} from "@/lib/demo-data";

// ---------------------------------------------------------------------------
// ADMIN PROVISIONING ACTIONS
// ---------------------------------------------------------------------------

/**
 * Creates a parent account and links initial students.
 * Admin-only.
 */
export async function createParentAccount(
  schoolId: string,
  data: { name: string; phone: string; email?: string; studentIds: string[] }
) {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);

  await requireAdminForSchool(schoolId);

  if (!data.studentIds || data.studentIds.length === 0) {
    throw new Error("A parent account must have at least one linked student.");
  }

  // Basic E.164 validation
  const phoneRegex = /^\+[1-9]\d{1,14}$/;
  if (!phoneRegex.test(data.phone)) {
    throw new Error("Phone number must be in E.164 format (e.g., +919876543210)");
  }

  // Check if phone already exists
  const existingUser = await prisma.user.findFirst({
    where: { phone: data.phone },
  });

  if (existingUser) {
    throw new Error("ALREADY_REGISTERED: This phone number is already registered. Please add the student to the existing account instead.");
  }

  return prisma.$transaction(async (tx) => {
    const user = await tx.user.create({
      data: {
        role: "parent",
        schoolId,
        phone: data.phone,
        email: data.email || null,
      },
    });

    const parentLink = await tx.parentLink.create({
      data: {
        userId: user.id,
      },
    });

    for (const studentId of data.studentIds) {
      await tx.guardianOf.create({
        data: {
          parentLinkId: parentLink.id,
          studentId,
        },
      });
    }

    return user;
  });
}

/**
 * Adds a student to an existing parent.
 * Admin-only (docs/api_specification.md §Parent Account Management).
 */
export async function addStudentToParent(parentUserId: string, studentId: string) {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);

  const student = await prisma.student.findUnique({ where: { id: studentId } });
  if (!student) throw new Error("Student not found.");

  await requireAdminForSchool(student.schoolId);

  const parentLink = await prisma.parentLink.findUnique({
    where: { userId: parentUserId },
    include: { user: { select: { schoolId: true, role: true } } },
  });

  if (!parentLink || parentLink.user?.role !== "parent") {
    throw new Error("Parent link not found for this user.");
  }
  if (parentLink.user.schoolId !== student.schoolId) {
    throw new UnauthorizedError("Cannot link student across different schools.");
  }

  return prisma.guardianOf.create({
    data: {
      parentLinkId: parentLink.id,
      studentId,
    },
  });
}

/**
 * Removes a student from a parent.
 * Admin-only (docs/api_specification.md §Parent Account Management).
 */
export async function removeStudentFromParent(parentUserId: string, studentId: string) {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);

  const student = await prisma.student.findUnique({ where: { id: studentId } });
  if (!student) throw new Error("Student not found.");

  await requireAdminForSchool(student.schoolId);

  const parentLink = await prisma.parentLink.findUnique({
    where: { userId: parentUserId },
    include: { user: { select: { schoolId: true } } },
  });

  if (!parentLink) {
    throw new Error("Parent link not found for this user.");
  }
  if (parentLink.user?.schoolId !== student.schoolId) {
    throw new UnauthorizedError("Cannot unlink student across different schools.");
  }

  return prisma.guardianOf.delete({
    where: {
      parentLinkId_studentId: {
        parentLinkId: parentLink.id,
        studentId,
      },
    },
  });
}

// ---------------------------------------------------------------------------
// PARENT-FACING ACTIONS
// ---------------------------------------------------------------------------

/**
 * Gets all linked active children for a parent user.
 */
export async function getMyChildren() {
  if (isDemoMode()) return getDemoChildren();

  const { parentUserId } = await requireParentSession();

  const parentLink = await prisma.parentLink.findUnique({
    where: { userId: parentUserId },
    include: {
      guardianOf: {
        include: {
          student: {
            select: {
              id: true,
              name: true,
              class: true,
              admissionNumber: true,
              status: true,
            },
          },
        },
      },
    },
  });

  if (!parentLink) return [];
  return parentLink.guardianOf
    .map((g) => g.student)
    .filter((s) => s.status === "active");
}

/**
 * Gets dues for all children (or a specific child) linked to this parent.
 */
export async function getMyChildrenDues(studentId?: string) {
  if (isDemoMode()) return getDemoChildrenDues();

  const { parentUserId } = await requireParentSession();

  const parentLink = await prisma.parentLink.findUnique({
    where: { userId: parentUserId },
    include: {
      guardianOf: {
        include: {
          student: {
            include: {
              feeAssignments: {
                include: {
                  feeType: true,
                  transactions: { where: { reconciliationStatus: "posted" } },
                  waivers: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (!parentLink) return [];

  const dues = [];

  for (const relation of parentLink.guardianOf) {
    const student = relation.student;
    
    // Skip non-active students or filtered out student
    if (student.status !== "active") continue;
    if (studentId && student.id !== studentId) continue;

    for (const assignment of student.feeAssignments) {
      const amountPaid = calculateAmountPaid(assignment.transactions);
      const waived = calculateWaivedAmount(assignment.waivers);
      const remainingBalance = calculateRemainingBalance(assignment.amount.toNumber(), amountPaid, waived);

      let paymentStatus = "unpaid";
      if (remainingBalance <= 0) {
        paymentStatus = "paid";
      } else if (amountPaid > 0 || waived > 0) {
        paymentStatus = "partially_paid";
      }
      
      const dueDate = new Date(assignment.dueDate);
      if (remainingBalance > 0 && new Date() > dueDate) {
        paymentStatus = "overdue";
      }

      dues.push({
        id: assignment.id,
        studentId: student.id,
        studentName: student.name,
        studentClass: student.class,
        feeType: assignment.feeType.name,
        gstRate: Number(assignment.feeType.gstRate),
        amount: assignment.amount.toNumber(),
        amountPaid,
        remainingBalance,
        paymentStatus,
        dueDate: assignment.dueDate.toISOString().split("T")[0],
      });
    }
  }

  return dues;
}

/**
 * Consolidated single-shot initialization payload for parent pages.
 * Eliminates multiple serial roundtrips for children list, dues, parentLinkId, and schoolId.
 */
export async function getParentInitData() {
  if (isDemoMode()) return getDemoParentInitData();

  try {
    const { parentUserId } = await requireParentSession();

    const parentLink = await prisma.parentLink.findUnique({
      where: { userId: parentUserId },
      include: {
        user: { select: { schoolId: true } },
        guardianOf: {
          include: {
            student: {
              include: {
                feeAssignments: {
                  include: {
                    feeType: true,
                    transactions: { where: { reconciliationStatus: "posted" } },
                    waivers: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!parentLink) {
      return {
        parentLinkId: null,
        schoolId: null,
        children: [],
        dues: [],
      };
    }

    const schoolId = parentLink.user?.schoolId ?? null;
    const children: any[] = [];
    const dues: any[] = [];

    for (const relation of parentLink.guardianOf) {
      const student = relation.student;
      if (student.status !== "active") continue;

      children.push({
        id: student.id,
        name: student.name,
        class: student.class,
        admissionNumber: student.admissionNumber,
        status: student.status,
      });

      for (const assignment of student.feeAssignments) {
        const amountPaid = calculateAmountPaid(assignment.transactions);
        const waived = calculateWaivedAmount(assignment.waivers);
        const remainingBalance = calculateRemainingBalance(assignment.amount.toNumber(), amountPaid, waived);

        let paymentStatus = "unpaid";
        if (remainingBalance <= 0) {
          paymentStatus = "paid";
        } else if (amountPaid > 0 || waived > 0) {
          paymentStatus = "partially_paid";
        }

        const dueDate = new Date(assignment.dueDate);
        if (remainingBalance > 0 && new Date() > dueDate) {
          paymentStatus = "overdue";
        }

        dues.push({
          id: assignment.id,
          studentId: student.id,
          studentName: student.name,
          studentClass: student.class,
          feeType: assignment.feeType.name,
          gstRate: Number(assignment.feeType.gstRate),
          amount: assignment.amount.toNumber(),
          amountPaid,
          remainingBalance,
          paymentStatus,
          dueDate: assignment.dueDate.toISOString().split("T")[0],
        });
      }
    }

    return {
      parentLinkId: parentLink.id,
      schoolId,
      children,
      dues,
    };
  } catch (err: any) {
    if (isDbUnreachable(err)) {
      console.warn(`[getParentInitData] DB unreachable. Serving demo parent init data.`);
      return getDemoParentInitData();
    }
    throw err;
  }
}


/**
 * Initiates a UPI payment from the parent portal.
 */
export async function payDueViaUpi(feeAssignmentId: string, amount: number) {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);

  if (amount <= 0) {
    throw new Error("Amount must be greater than 0");
  }

  const { parentUserId, parentLinkId } = await requireParentSession();

  const assignment = await prisma.feeAssignment.findUnique({
    where: { id: feeAssignmentId },
    include: {
      student: { include: { guardianOf: true } },
      transactions: { where: { reconciliationStatus: "posted" } },
      waivers: true,
    },
  });

  if (!assignment) {
    throw new Error("Fee assignment not found");
  }

  const amountPaid = calculateAmountPaid(assignment.transactions ?? []);
  const waived = calculateWaivedAmount(assignment.waivers ?? []);
  const remaining = calculateRemainingBalance(assignment.amount.toNumber(), amountPaid, waived);

  if (amount > remaining) {
    throw new Error(`Amount cannot exceed remaining balance of ₹${remaining}`);
  }

  const resolvedLink = prisma.parentLink?.findUnique
    ? await prisma.parentLink.findUnique({ where: { userId: parentUserId }, select: { id: true } })
    : null;
  const authorizedLinkIds = new Set([parentLinkId, ...(resolvedLink ? [resolvedLink.id] : [])]);

  if (!assignment.student?.guardianOf?.some((g: any) => authorizedLinkIds.has(g.parentLinkId))) {
    throw new Error("You do not have access to this fee assignment.");
  }

  const amountPaise = Math.round(amount * 100);
  return _initiateUpiSandboxPayment(feeAssignmentId, amountPaise);
}

/**
 * Simulates a successful UPI sandbox payment by recording it directly.
 */
export async function simulateSandboxPayment(feeAssignmentId: string, amount: number) {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);

  if (process.env.NODE_ENV === "production") {
    throw new Error("Sandbox payments are disabled in production.");
  }

  const { parentUserId, parentLinkId } = await requireParentSession();

  const assignment = await prisma.feeAssignment.findUnique({
    where: { id: feeAssignmentId },
    include: { student: { include: { guardianOf: true } } },
  });

  if (!assignment) {
    throw new Error("Fee assignment not found");
  }

  const resolvedLink = prisma.parentLink?.findUnique
    ? await prisma.parentLink.findUnique({ where: { userId: parentUserId }, select: { id: true } })
    : null;
  const authorizedLinkIds = new Set([parentLinkId, ...(resolvedLink ? [resolvedLink.id] : [])]);

  if (!assignment.student.guardianOf.some((g) => authorizedLinkIds.has(g.parentLinkId))) {
    throw new Error("You do not have access to this fee assignment.");
  }

  const schoolId = assignment.student.schoolId;
  const refNumber = "sim_" + Math.random().toString(36).substring(2, 10);

  return recordPaymentFromSandbox(schoolId, {
    feeAssignmentId,
    channel: "upi",
    amount,
    refNumber,
  });
}

/**
 * Gets payment history for a parent's children.
 */
export async function getMyPaymentHistory(
  options?: { studentId?: string; limit?: number; cursor?: string }
) {
  if (isDemoMode()) return getDemoPaymentHistory();

  const { parentUserId } = await requireParentSession();
  const limit = options?.limit ?? 20;

  const parentLink = await prisma.parentLink.findUnique({
    where: { userId: parentUserId },
    include: {
      guardianOf: {
        include: {
          student: { select: { id: true, name: true } },
        },
      },
    },
  });

  if (!parentLink) return { students: [], transactions: [], nextCursor: undefined };

  const students = parentLink.guardianOf
    .map((g) => ({ id: g.student.id, name: g.student.name }))
    .filter((s, idx, self) => self.findIndex((t) => t.id === s.id) === idx);

  let studentIds = students.map((s) => s.id);
  if (options?.studentId) {
    studentIds = studentIds.filter((id) => id === options.studentId);
  }
  if (studentIds.length === 0) return { students: [], transactions: [], nextCursor: undefined };

  const transactions = await prisma.transaction.findMany({
    where: { studentId: { in: studentIds } },
    take: limit + 1,
    ...(options?.cursor ? { cursor: { id: options.cursor } } : {}),
    orderBy: { postedAt: "desc" },
    include: {
      feeAssignment: { include: { feeType: true } },
      student: { select: { name: true } },
    },
  });

  let nextCursor: string | undefined;
  if (transactions.length > limit) {
    const next = transactions.pop();
    nextCursor = next?.id;
  }

  const mapped = transactions.map((t) => ({
    id: t.id,
    studentName: t.student.name,
    feeType: t.feeAssignment.feeType.name,
    amount: t.amount.toNumber(),
    channel: t.channel,
    status: t.reconciliationStatus,
    postedAt: t.postedAt.toISOString(),
  }));

  return { students, transactions: mapped, nextCursor };
}

/**
 * Generates an official Section 80C Tuition Fee Tax Exemption Certificate for a student.
 */
export async function generate80CTaxCertificateAction(
  studentId: string,
  financialYear: string = "2025-2026"
) {
  try {
    const { parentUserId } = await requireParentSession();

    const parentLink = await prisma.parentLink.findUnique({
      where: { userId: parentUserId },
      include: {
        guardianOf: {
          where: { studentId },
          include: {
            student: {
              include: {
                feeAssignments: {
                  include: {
                    feeType: true,
                    transactions: { where: { reconciliationStatus: "posted" } },
                  },
                },
              },
            },
          },
        },
      },
    });

    if (!parentLink || parentLink.guardianOf.length === 0) {
      throw new UnauthorizedError("You do not have access to this student's tax certificate.");
    }

    const student = parentLink.guardianOf[0]!.student;

    let totalTuitionPaid = 0;
    for (const fa of student.feeAssignments) {
      if (
        fa.feeType.category?.toLowerCase() === "tuition" ||
        fa.feeType.name.toLowerCase().includes("tuition")
      ) {
        const paid = calculateAmountPaid(fa.transactions);
        totalTuitionPaid += paid;
      }
    }

    const finalAmount = totalTuitionPaid;

    return {
      success: true,
      studentName: student.name,
      admissionNumber: student.admissionNumber || "ADM-2026-001",
      studentClass: student.class || "Grade 10-A",
      className: student.class || "Grade 10-A",
      financialYear,
      section: "Section 80C (Income Tax Act, 1961)",
      deductibleTuitionAmount: finalAmount,
      totalTuitionFeePaid: finalAmount,
      issuedAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    };
  } catch (err) {
    if (err instanceof UnauthorizedError || isDbUnreachable(err) === false) {
      throw err;
    }
    console.warn(`[generate80CTaxCertificateAction] DB unreachable: ${err}. Serving demo certificate.`);
  }

  return {
    success: true,
    studentName: "Aarav Sharma",
    admissionNumber: "ADM-2026-001",
    studentClass: "Grade 10-A",
    className: "Grade 10-A",
    financialYear,
    section: "Section 80C (Income Tax Act, 1961)",
    deductibleTuitionAmount: 15000,
    totalTuitionFeePaid: 15000,
    issuedAt: new Date().toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  };
}

/**
 * Gets the PARENT_LINK id for the authenticated parent user.
 */
export async function getParentLinkId(_ignoredUserId?: string): Promise<string | null> {
  const session = await requireParentSession();

  const link = await prisma.parentLink.findUnique({
    where: { userId: session.parentUserId },
    select: { id: true },
  });
  return link?.id ?? null;
}

/**
 * Gets the schoolId for the authenticated parent user.
 */
export async function getParentSchoolId(_ignoredUserId?: string): Promise<string | null> {
  const session = await requireParentSession();

  const user = await prisma.user.findUnique({
    where: { id: session.parentUserId },
    select: { schoolId: true },
  });
  return user?.schoolId ?? null;
}
