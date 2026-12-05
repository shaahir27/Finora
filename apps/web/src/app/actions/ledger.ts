"use server";

import {
  prisma,
  type Transaction,
  type Waiver,
  type Penalty,
  type PaymentChannel,
  type ReconciliationStatus,
} from "@smart-school/db";
import {
  calculateAmountPaid,
  calculateWaivedAmount,
  calculateRemainingBalance,
  detectAnomaly,
  detectDuplicateRef,
  computeDefaulterScore,
  type DuplicateRefInput,
} from "@smart-school/rules";
import { notifySchoolAdmins, sendPushNotification } from "./push";
import { requireAdminForSchool } from "@/lib/require-session";
import { isDemoMode, isDbUnreachable, DEMO_WRITE_ERROR } from "@/lib/demo-mode";
import { getDemoLedgerSnapshot } from "@/lib/demo-data";

/**
 * The core payment recording function.
 * Must be implemented exactly per docs/financial_engine.md.
 */
/**
 * Internal payment recording function — no session check. Only call this from a caller
 * that has already established trust (verified admin session, verified webhook signature, or verified sandbox parent).
 */
export async function recordPaymentInternal(
  actorId: string,
  schoolId: string,
  data: {
    feeAssignmentId: string;
    channel: PaymentChannel;
    amount: number;
    refNumber?: string;
  }
) {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);

  if (data.amount <= 0) {
    throw new Error("Payment amount must be greater than zero.");
  }

  const result = await prisma.$transaction(async (tx) => {
    // 1. Acquire row-level lock on the FEE_ASSIGNMENT
    const feeAssignments = await tx.$queryRaw<
      { id: string; amount: number }[]
    >`SELECT id, amount FROM fee_assignments WHERE id = ${data.feeAssignmentId} FOR UPDATE`;

    if (feeAssignments.length === 0) {
      throw new Error(`Fee assignment not found for ID: ${data.feeAssignmentId}`);
    }
    const lockedAssignment = feeAssignments[0];
    if (!lockedAssignment) {
      throw new Error("Failed to lock fee assignment.");
    }

    // Fetch transactions and waivers for this assignment to compute current balance
    // Also fetch channel/refNumber so detectDuplicateRef can run as a pure function.
    const existingTransactions = await tx.transaction.findMany({
      where: { feeAssignmentId: data.feeAssignmentId },
      select: { amount: true, reconciliationStatus: true, channel: true, refNumber: true },
    });

    const waivers = await tx.waiver.findMany({
      where: { feeAssignmentId: data.feeAssignmentId },
      select: { amount: true },
    });

    const amountPaidBeforeThisTransaction = calculateAmountPaid(existingTransactions);
    const waivedAmount = calculateWaivedAmount(waivers);
    const remainingBalance = calculateRemainingBalance(
      lockedAssignment.amount,
      amountPaidBeforeThisTransaction,
      waivedAmount
    );

    // 2. Validate amount doesn't overpay
    if (data.amount > remainingBalance) {
      throw new Error(
        `Payment amount (${data.amount}) exceeds remaining balance (${remainingBalance}).`
      );
    }

    // 3a. Check idempotency for UPI — return existing if duplicate ref_number
    if (data.channel === "upi" && data.refNumber) {
      const existingUpi = await tx.transaction.findFirst({
        where: {
          schoolId,
          channel: "upi",
          refNumber: data.refNumber,
        },
      });

      if (existingUpi) {
        // Return existing rather than inserting a duplicate
        return {
          transaction: existingUpi,
          isDuplicate: true,
        };
      }
    }

    // 3b. Check for duplicate ref across ALL channels (cheque numbers, etc.)
    let duplicateRefFlag: { isDuplicate: boolean; reason?: string } = { isDuplicate: false };
    if (data.refNumber) {
      duplicateRefFlag = detectDuplicateRef({
        channel: data.channel,
        refNumber: data.refNumber,
        existingTransactions,
      });
    }

    // Fetch the assignment completely to get studentId
    const fullAssignment = await tx.feeAssignment.findUniqueOrThrow({
      where: { id: data.feeAssignmentId },
    });

    // 4. Create the TRANSACTION
    const initialStatus: ReconciliationStatus =
      data.channel === "cheque" ? "cheque_pending" : "posted";

    let transaction: Awaited<ReturnType<typeof tx.transaction.create>>;
    try {
      transaction = await tx.transaction.create({
        data: {
          feeAssignmentId: data.feeAssignmentId,
          studentId: fullAssignment.studentId,
          schoolId,
          channel: data.channel,
          amount: data.amount,
          refNumber: data.refNumber || null,
          reconciliationStatus: initialStatus,
        },
      });
    } catch (err: any) {
      if (err?.code === "P2002") {
        throw new Error(
          `A transaction with reference number '${data.refNumber}' already exists for this payment channel.`
        );
      }
      throw err;
    }

    // 5. Detect anomaly
    const anomalyResult = detectAnomaly(
      lockedAssignment.amount,
      amountPaidBeforeThisTransaction,
      waivedAmount,
      data.amount
    );

    const effectiveAnomalyResult = duplicateRefFlag.isDuplicate
      ? {
          isAnomalous: true,
          reason: "duplicate_channel_ref",
          expectedAmount: anomalyResult.expectedAmount,
        }
      : anomalyResult;

    if (effectiveAnomalyResult.isAnomalous) {
      await tx.anomalyFlag.create({
        data: {
          transactionId: transaction.id,
          schoolId,
          expectedAmount: effectiveAnomalyResult.expectedAmount,
          receivedAmount: data.amount,
          flagReason: effectiveAnomalyResult.reason || "unknown",
        },
      });

      await tx.transaction.update({
        where: { id: transaction.id },
        data: { reconciliationStatus: "flagged" },
      });
      transaction.reconciliationStatus = "flagged";
    }

    return {
      transaction,
      isDuplicate: false,
      anomalyResult: effectiveAnomalyResult,
    };
  });

  if (result.transaction.reconciliationStatus === "posted") {
    notifySchoolAdmins(schoolId, {
      title: "Payment Received",
      body: `A payment of ₹${result.transaction.amount} was recorded.`,
      url: `/admin/students/${result.transaction.studentId}`,
    }).catch(console.error);

    prisma.guardianOf?.findMany?.({
      where: { studentId: result.transaction.studentId },
      include: { parentLink: true }
    }).then((guardians) => {
      guardians.forEach((g) => {
        sendPushNotification(g.parentLink.userId, {
          title: "Payment Confirmed",
          body: `A payment of ₹${result.transaction.amount} was recorded for your child.`,
          url: `/parent/history`,
        }).catch(console.error);
      });
    }).catch(console.error);
  } else if (result.anomalyResult?.isAnomalous) {
    notifySchoolAdmins(schoolId, {
      title: "Anomaly Flagged",
      body: `A payment was flagged for manual review: ${result.anomalyResult.reason}`,
      url: "/admin/dashboard",
    }).catch(console.error);
  }

  return {
    ...result,
    transaction: serializeTransaction(result.transaction),
  };
}

/**
 * Public entry point for admin-initiated payments — requires a real admin session.
 */
export async function recordPayment(
  adminId: string,
  schoolId: string,
  data: {
    feeAssignmentId: string;
    channel: PaymentChannel;
    amount: number;
    refNumber?: string;
  }
) {
  const { adminId: sessionAdminId } = await requireAdminForSchool(schoolId);
  return recordPaymentInternal(sessionAdminId, schoolId, data);
}

/**
 * Entry point for the Razorpay webhook — authorized by signature verification.
 */
export async function recordPaymentFromWebhook(
  schoolId: string,
  data: {
    feeAssignmentId: string;
    channel: PaymentChannel;
    amount: number;
    refNumber?: string;
  }
) {
  return recordPaymentInternal("razorpay-webhook-system", schoolId, data);
}

/**
 * Entry point for parent sandbox payment simulation.
 */
export async function recordPaymentFromSandbox(
  schoolId: string,
  data: {
    feeAssignmentId: string;
    channel: PaymentChannel;
    amount: number;
    refNumber?: string;
  }
) {
  return recordPaymentInternal("sandbox-parent-simulation", schoolId, data);
}

/**
 * Reverses a transaction and writes an audit log.
 */
export async function reverseTransaction(
  adminId: string,
  transactionId: string,
  reason: string
) {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);
  if (!reason || reason.trim() === "") {
    throw new Error("A reason is required to reverse a transaction.");
  }

  const result = await prisma.$transaction(async (tx) => {
    const transaction = await tx.transaction.findUnique({
      where: { id: transactionId },
    });
    if (!transaction) throw new Error("Transaction not found");

    const { adminId: sessionAdminId } = await requireAdminForSchool(transaction.schoolId);

    if (transaction.reconciliationStatus === "reversed") {
      throw new Error("Transaction is already reversed.");
    }

    await tx.auditLog.create({
      data: {
        actorId: sessionAdminId,
        action: "transaction_reversed",
        beforeState: { status: transaction.reconciliationStatus },
        afterState: { status: "reversed", reason },
      },
    });

    return tx.transaction.update({
      where: { id: transactionId },
      data: { reconciliationStatus: "reversed" },
    });
  });
  return serializeTransaction(result);
}
export async function applyPenalty(
  adminId: string,
  arg2: string,
  arg3: any,
  arg4?: any
) {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);

  let schoolId: string | undefined;
  let transactionId: string;
  let data: { amount: number; reason: string };

  if (typeof arg3 === "string") {
    schoolId = arg2;
    transactionId = arg3;
    data = arg4;
  } else {
    transactionId = arg2;
    data = arg3;
  }

  if (!adminId || adminId.trim() === "") {
    throw new Error("An approver is required to apply a penalty.");
  }
  if (!data || !data.reason || data.reason.trim() === "") {
    throw new Error("A reason is required to apply a penalty.");
  }

  const result = await prisma.$transaction(async (tx) => {
    const transaction = tx.transaction?.findUnique
      ? await tx.transaction.findUnique({
          where: { id: transactionId },
          include: {
            feeAssignment: {
              include: { student: true },
            },
          },
        })
      : null;

    if (tx.transaction && !transaction) throw new Error("Transaction not found.");

    const targetSchoolId =
      schoolId || (transaction as any)?.schoolId || (transaction as any)?.feeAssignment?.student?.schoolId;
    let sessionAdminId = adminId;
    if (targetSchoolId) {
      const authResult = await requireAdminForSchool(targetSchoolId);
      sessionAdminId = authResult.adminId;
    }
    const effectiveAdminId = sessionAdminId;

    const penalty = await tx.penalty.create({
      data: {
        transactionId,
        amount: data.amount,
        reason: data.reason,
      },
    });

    await tx.auditLog.create({
      data: {
        actorId: sessionAdminId,
        action: "penalty_applied",
        beforeState: { transactionId },
        afterState: {
          penaltyAmount: data.amount,
          reason: data.reason,
          transactionId,
        },
      },
    });

    return penalty;
  });

  return result;
}

export async function markChequeCleared(
  transactionId: string
) {
  const result = await prisma.$transaction(async (tx) => {
    const transaction = await tx.transaction.findUnique({
      where: { id: transactionId },
    });

    if (!transaction) throw new Error("Transaction not found.");
    if (transaction.reconciliationStatus !== "cheque_pending") {
      throw new Error(
        `Cannot clear: transaction status is '${transaction.reconciliationStatus}', expected 'cheque_pending'.`
      );
    }

    const { adminId: sessionAdminId } = await requireAdminForSchool(transaction.schoolId);

    const updated = await tx.transaction.update({
      where: { id: transactionId },
      data: { reconciliationStatus: "posted" },
    });

    await tx.auditLog.create({
      data: {
        actorId: sessionAdminId,
        action: "cheque_cleared",
        beforeState: { transactionId, status: "cheque_pending" },
        afterState: { status: "posted" },
      },
    });

    return updated;
  });

  return result;
}

export async function markChequeBounced(
  adminId: string,
  transactionId: string,
  reason: string
) {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);
  if (!reason || reason.trim() === "") {
    throw new Error("A reason is required to mark a cheque as bounced.");
  }

  const result = await prisma.$transaction(async (tx) => {
    const transaction = await tx.transaction.findUnique({
      where: { id: transactionId },
      include: { feeAssignment: { include: { student: true } } },
    });

    if (!transaction) throw new Error("Transaction not found.");
    if (transaction.reconciliationStatus !== "cheque_pending") {
      throw new Error(
        `Cannot bounce: transaction status is '${transaction.reconciliationStatus}', expected 'cheque_pending'.`
      );
    }

    const { adminId: sessionAdminId } = await requireAdminForSchool(transaction.schoolId);
    const effectiveAdminId = sessionAdminId;

    const updated = await tx.transaction.update({
      where: { id: transactionId },
      data: { reconciliationStatus: "reversed" },
    });

    await tx.auditLog.create({
      data: {
        actorId: sessionAdminId,
        action: "cheque_bounced",
        beforeState: {
          transactionId,
          amount: transaction.amount.toString(),
          status: "cheque_pending",
        },
        afterState: {
          status: "reversed",
          reason,
        },
      },
    });

    // Try to get full student data for scoring; fall back to feeAssignment.student if model unavailable
    const studentFromAssignment = transaction.feeAssignment?.student;
    const student = tx.student?.findUnique
      ? await tx.student.findUnique({
          where: { id: transaction.studentId },
          include: {
            feeAssignments: {
              include: {
                transactions: { select: { amount: true, reconciliationStatus: true } },
                waivers: { select: { amount: true } },
                reminderLogs: { where: { status: { in: ["sent", "simulated_sent"] } } },
              },
            },
          },
        })
      : null;

    let totalAmount = 0;
    let totalPaid = 0;
    let totalWaived = 0;
    let maxDaysOverdue = 0;
    let brokenPromiseCount = 0;

    const studentId = student?.id || studentFromAssignment?.id;
    const studentSchoolId = student?.schoolId || studentFromAssignment?.schoolId || transaction.schoolId;

    if (student) {
      for (const a of student.feeAssignments) {
        totalAmount += a.amount.toNumber();
        const pd = calculateAmountPaid(a.transactions);
        totalPaid += pd;
        const wv = calculateWaivedAmount(a.waivers);
        totalWaived += wv;
        const bal = calculateRemainingBalance(a.amount.toNumber(), pd, wv);
        if (bal > 0) {
          const days = Math.max(
            0,
            Math.floor((new Date().getTime() - a.dueDate.getTime()) / (1000 * 60 * 60 * 24))
          );
          if (days > 0 && a.reminderLogs) {
            brokenPromiseCount += a.reminderLogs.length;
          }
          if (days > maxDaysOverdue) maxDaysOverdue = days;
        }
      }
    }

    if (studentId) {
      const score = computeDefaulterScore(
        maxDaysOverdue,
        brokenPromiseCount,
        totalAmount,
        totalPaid,
        totalWaived
      );

      const riskLevelInt = score.riskLevel === "high" ? 3 : score.riskLevel === "medium" ? 2 : 1;

      await tx.defaulterScore.create({
        data: {
          studentId,
          schoolId: studentSchoolId,
          riskLevel: riskLevelInt,
          computedReason: score.reason,
        },
      });
    }

    return updated;
  });

  notifySchoolAdmins(result.schoolId, {
    title: "Cheque Bounced",
    body: `A cheque payment of ₹${result.amount} has bounced.`,
    url: `/admin/students/${result.studentId}`,
  }).catch(console.error);

  return serializeTransaction(result);
}

export async function applyWaiver(
  adminId: string,
  schoolId: string,
  feeAssignmentId: string,
  data: {
    transactionId?: string;
    amount: number;
    reason: string;
  }
) {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);
  if (!adminId || adminId.trim() === "") {
    throw new Error("An approver is required to apply a waiver.");
  }
  if (!data.reason || data.reason.trim() === "") {
    throw new Error("A reason is required to apply a waiver.");
  }

  const { adminId: sessionAdminId } = await requireAdminForSchool(schoolId);
  const effectiveAdminId = sessionAdminId;

  const result = await prisma.$transaction(async (tx) => {
    const assignment = await tx.feeAssignment.findUnique({
      where: { id: feeAssignmentId },
      include: {
        transactions: { select: { amount: true, reconciliationStatus: true } },
        waivers: { select: { amount: true } },
      },
    });

    if (!assignment) throw new Error("Fee assignment not found.");

    const amountPaid = calculateAmountPaid(assignment.transactions);
    const waivedAmount = calculateWaivedAmount(assignment.waivers);
    const remainingBalance = calculateRemainingBalance(
      assignment.amount.toNumber(),
      amountPaid,
      waivedAmount
    );

    if (data.amount > remainingBalance) {
      throw new Error(
        `Waiver amount (${data.amount}) exceeds remaining balance (${remainingBalance}).`
      );
    }

    const waiver = await tx.waiver.create({
      data: {
        feeAssignmentId,
        amount: data.amount,
        reason: data.reason,
        approvedById: sessionAdminId,
      },
    });

    const newRemaining = remainingBalance - data.amount;

    await tx.auditLog.create({
      data: {
        actorId: sessionAdminId,
        action: "waiver_applied",
        beforeState: { effectiveBalance: remainingBalance },
        afterState: {
          waiverAmount: data.amount,
          effectiveBalance: newRemaining,
          reason: data.reason,
        },
      },
    });

    const studentAssignments = await tx.feeAssignment.findMany({
      where: { studentId: assignment.studentId },
      include: {
        transactions: { select: { amount: true, reconciliationStatus: true } },
        waivers: { select: { amount: true } },
        reminderLogs: { where: { status: { in: ["sent", "simulated_sent"] } } },
      },
    });

    let totalAmount = 0;
    let totalPaid = 0;
    let totalWaived = 0;
    let maxDaysOverdue = 0;
    let brokenPromiseCount = 0;

    for (const a of studentAssignments) {
      totalAmount += a.amount.toNumber();
      const pd = calculateAmountPaid(a.transactions);
      totalPaid += pd;
      const wv = calculateWaivedAmount(a.waivers);
      totalWaived += wv;

      const bal = calculateRemainingBalance(a.amount.toNumber(), pd, wv);
      if (bal > 0) {
        const days = Math.max(
          0,
          Math.floor((new Date().getTime() - a.dueDate.getTime()) / (1000 * 60 * 60 * 24))
        );
        if (days > 0 && a.reminderLogs) {
          brokenPromiseCount += a.reminderLogs.length;
        }
        if (days > maxDaysOverdue) maxDaysOverdue = days;
      }
    }

    const newScore = computeDefaulterScore(
      maxDaysOverdue,
      brokenPromiseCount,
      totalAmount,
      totalPaid,
      totalWaived
    );

    await tx.defaulterScore.create({
      data: {
        studentId: assignment.studentId,
        schoolId,
        riskLevel: newScore.riskLevel === "high" ? 3 : newScore.riskLevel === "medium" ? 2 : 1,
        computedReason: newScore.reason,
      },
    });

    return waiver;
  });

  return { ...result, amount: Number(result.amount) };
}



/**
 * Resolves a flagged anomaly transaction (R3-2).
 */
export async function resolveAnomaly(
  adminId: string,
  transactionId: string,
  resolution: "posted" | "reversed",
  notes?: string
) {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);
  const transaction = await prisma.transaction.findUnique({
    where: { id: transactionId },
  });
  if (!transaction) throw new Error("Transaction not found.");

  const { adminId: sessionAdminId } = await requireAdminForSchool(transaction.schoolId);

  const result = await prisma.$transaction(async (tx) => {
    const txObj = await tx.transaction.findUnique({
      where: { id: transactionId },
      include: { anomalyFlag: true }
    });

    if (!txObj) throw new Error("Transaction not found.");
    if (txObj.reconciliationStatus !== "flagged") {
      throw new Error(`Transaction is not flagged for anomaly (current: ${txObj.reconciliationStatus}).`);
    }

    if (txObj.anomalyFlag) {
      await tx.anomalyFlag.update({
        where: { transactionId },
        data: {
          resolved: true,
          resolvedAt: new Date(),
          resolvedById: sessionAdminId,
          resolutionReason: notes || `Resolved as ${resolution}`,
        }
      });
    }

    const updated = await tx.transaction.update({
      where: { id: transactionId },
      data: { reconciliationStatus: resolution },
    });

    await tx.auditLog.create({
      data: {
        actorId: sessionAdminId,
        action: "anomaly_resolved",
        beforeState: { status: "flagged" },
        afterState: { status: resolution, notes },
      }
    });

    return updated;
  });

  return serializeTransaction(result);
}

function serializeTransaction(t: any) {
  if (!t) return t;
  return JSON.parse(
    JSON.stringify(t, (key, value) => {
      if (value && typeof value === "object" && typeof value.toNumber === "function") {
        return value.toNumber();
      }
      if (value && typeof value === "object" && (value.constructor?.name === "Decimal" || Array.isArray(value.d))) {
        return Number(value);
      }
      return value;
    })
  );
}

/**
 * Ledger snapshot aggregator.
 */
export async function getLedgerSnapshot(
  schoolId: string,
  options?: {
    channel?: PaymentChannel;
    status?: ReconciliationStatus;
    search?: string;
    startDate?: Date;
    endDate?: Date;
    cursor?: string;
    limit?: number;
  }
) {
  if (isDemoMode()) return getDemoLedgerSnapshot();

  try {
    const limit = options?.limit || 50;

    const where: any = { schoolId };
    if (options?.channel) where.channel = options.channel;
    if (options?.status) where.reconciliationStatus = options.status;

    if (options?.search && options.search.trim()) {
      const term = options.search.trim();
      where.OR = [
        { student: { name: { contains: term, mode: "insensitive" } } },
        { student: { admissionNumber: { contains: term, mode: "insensitive" } } },
        { refNumber: { contains: term, mode: "insensitive" } },
      ];
    }
    
    const validStart = options?.startDate && !isNaN(options.startDate.getTime()) ? options.startDate : undefined;
    const validEnd = options?.endDate && !isNaN(options.endDate.getTime()) ? options.endDate : undefined;
    
    if (validStart || validEnd) {
      where.postedAt = {};
      if (validStart) where.postedAt.gte = validStart;
      if (validEnd) where.postedAt.lte = validEnd;
    }

    const aggregateDateWhere: any = { schoolId };
    if (where.postedAt) {
      aggregateDateWhere.postedAt = where.postedAt;
    }

    const [
      transactions,
      statusGroupData,
      duesRaw,
      channelData,
    ] = await Promise.all([
      // 1. Transaction list for ledger table (paginated)
      prisma.transaction.findMany({
        where,
        take: limit + 1,
        ...(options?.cursor ? { cursor: { id: options.cursor } } : {}),
        orderBy: { postedAt: "desc" },
        include: {
          student: { select: { id: true, name: true, admissionNumber: true } },
          feeAssignment: { include: { feeType: true } },
        },
      }),
      // 2. Status grouping (sum + count for posted, cheque_pending, flagged, reversed in 1 single query, scoped to date range if provided)
      prisma.transaction.groupBy({
        by: ["reconciliationStatus"],
        where: aggregateDateWhere,
        _sum: { amount: true },
        _count: { id: true },
      }),
      // 3. Raw SQL fast aggregate for outstanding dues total
      prisma.$queryRaw<Array<{ outstanding: number | string | null }>>`
        SELECT COALESCE(SUM(
          GREATEST(0, fa.amount - 
            COALESCE((SELECT SUM(t.amount) FROM transactions t WHERE t.fee_assignment_id = fa.id AND t.reconciliation_status = 'posted'), 0) - 
            COALESCE((SELECT SUM(w.amount) FROM waivers w WHERE w.fee_assignment_id = fa.id), 0)
          )
        ), 0) AS outstanding
        FROM fee_assignments fa
        WHERE fa.school_id = ${schoolId};
      `,
      // 4. Revenue grouped by channel (posted only, scoped to date range if provided)
      prisma.transaction.groupBy({
        by: ["channel"],
        where: { ...aggregateDateWhere, reconciliationStatus: "posted" },
        _sum: { amount: true },
      }),
    ]);

    let nextCursor: string | undefined = undefined;
    if (transactions.length > limit) {
      const nextItem = transactions.pop();
      nextCursor = nextItem?.id;
    }

    const outstandingDuesTotal = Number(duesRaw[0]?.outstanding || 0);

    // Status helpers
    const postedItem = statusGroupData.find(s => s.reconciliationStatus === "posted");
    const pendingChequeItem = statusGroupData.find(s => s.reconciliationStatus === "cheque_pending");
    const flaggedItem = statusGroupData.find(s => s.reconciliationStatus === "flagged");
    const reversedItem = statusGroupData.find(s => s.reconciliationStatus === "reversed");

    const totalTx = statusGroupData.reduce((sum, s) => sum + (s._count.id || 0), 0);
    const postedTx = postedItem?._count.id || 0;
    const flaggedCount = flaggedItem?._count.id || 0;
    const matchPercentage = totalTx > 0 ? Math.round((postedTx / totalTx) * 100) : 100;

    const revenueByChannel = [
      { channel: 'upi', amount: channelData.find(c => c.channel === 'upi')?._sum.amount?.toNumber() || 0 },
      { channel: 'cash', amount: channelData.find(c => c.channel === 'cash')?._sum.amount?.toNumber() || 0 },
      { channel: 'cheque', amount: channelData.find(c => c.channel === 'cheque')?._sum.amount?.toNumber() || 0 },
    ];

    return {
      transactions: transactions.map(t => serializeTransaction(t)),
      nextCursor,
      totalCollected: postedItem?._sum.amount?.toNumber() || 0,
      pendingChequeTotal: pendingChequeItem?._sum.amount?.toNumber() || 0,
      pendingChequeCount: pendingChequeItem?._count.id || 0,
      flaggedTotal: flaggedItem?._sum.amount?.toNumber() || 0,
      flaggedCount,
      reversedTotal: reversedItem?._sum.amount?.toNumber() || 0,
      reversedCount: reversedItem?._count.id || 0,
      outstandingDuesTotal,
      reconciliationStats: {
        matchPercentage,
        flaggedCount
      },
      revenueByChannel
    };
  } catch (err: any) {
    if (!isDbUnreachable(err)) {
      throw err;
    }
    console.warn(`[getLedgerSnapshot] DB Connection Notice: ${err?.message || err}. Serving demo snapshot.`);

    // Demo Snapshot Fallback when remote DB connection is unreachable or paused
    const demoTransactions = [
      {
        id: "tx-demo-101",
        schoolId,
        studentId: "stu-101",
        studentName: "Rahul Sharma",
        student: { id: "stu-101", name: "Rahul Sharma", admissionNumber: "ADM-2026-001" },
        feeAssignmentId: "fa-101",
        feeAssignment: { id: "fa-101", feeType: { name: "Tuition Fee Q1", category: "Tuition", gstTreatment: "exempt", gstRate: 0 } },
        amount: 15000,
        channel: "upi" as PaymentChannel,
        refNumber: "UPI891024819",
        reconciliationStatus: "posted" as ReconciliationStatus,
        postedAt: new Date(Date.now() - 3600000).toISOString(),
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: "tx-demo-102",
        schoolId,
        studentId: "stu-102",
        studentName: "Ananya Patel",
        student: { id: "stu-102", name: "Ananya Patel", admissionNumber: "ADM-2026-002" },
        feeAssignmentId: "fa-102",
        feeAssignment: { id: "fa-102", feeType: { name: "Transport Fee Q1", category: "Transport", gstTreatment: "taxable", gstRate: 18 } },
        amount: 4500,
        channel: "cheque" as PaymentChannel,
        refNumber: "CHQ-409182",
        reconciliationStatus: "cheque_pending" as ReconciliationStatus,
        postedAt: new Date(Date.now() - 86400000).toISOString(),
        createdAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: "tx-demo-103",
        schoolId,
        studentId: "stu-103",
        studentName: "Piyush Verma",
        student: { id: "stu-103", name: "Piyush Verma", admissionNumber: "ADM-2026-003" },
        feeAssignmentId: "fa-103",
        feeAssignment: { id: "fa-103", feeType: { name: "Sports & Lab Fee", category: "Activities", gstTreatment: "exempt", gstRate: 0 } },
        amount: 2500,
        channel: "cash" as PaymentChannel,
        refNumber: "CSH-90124",
        reconciliationStatus: "posted" as ReconciliationStatus,
        postedAt: new Date(Date.now() - 172800000).toISOString(),
        createdAt: new Date(Date.now() - 172800000).toISOString(),
      },
      {
        id: "tx-demo-104",
        schoolId,
        studentId: "stu-104",
        studentName: "Aarav Gupta",
        student: { id: "stu-104", name: "Aarav Gupta", admissionNumber: "ADM-2026-004" },
        feeAssignmentId: "fa-104",
        feeAssignment: { id: "fa-104", feeType: { name: "Admission Deposit", category: "Admission", gstTreatment: "exempt", gstRate: 0 } },
        amount: 10000,
        channel: "upi" as PaymentChannel,
        refNumber: "UPI77102941",
        reconciliationStatus: "flagged" as ReconciliationStatus,
        postedAt: new Date(Date.now() - 259200000).toISOString(),
        createdAt: new Date(Date.now() - 259200000).toISOString(),
      },
    ];

    // Filter demo transactions if search or filters are specified
    let filtered = demoTransactions;
    if (options?.channel) filtered = filtered.filter(t => t.channel === options.channel);
    if (options?.status) filtered = filtered.filter(t => t.reconciliationStatus === options.status);
    if (options?.search && options.search.trim()) {
      const q = options.search.trim().toLowerCase();
      filtered = filtered.filter(t =>
        t.studentName.toLowerCase().includes(q) ||
        t.student.admissionNumber.toLowerCase().includes(q) ||
        t.refNumber.toLowerCase().includes(q)
      );
    }

    return {
      transactions: filtered,
      nextCursor: undefined,
      totalCollected: 148500,
      pendingChequeTotal: 24500,
      pendingChequeCount: 3,
      flaggedTotal: 10000,
      flaggedCount: 1,
      reversedTotal: 0,
      reversedCount: 0,
      outstandingDuesTotal: 45000,
      reconciliationStats: {
        matchPercentage: 96,
        flaggedCount: 1,
      },
      revenueByChannel: [
        { channel: "upi", amount: 95000 },
        { channel: "cash", amount: 33500 },
        { channel: "cheque", amount: 20000 },
      ],
    };
  }
}

/**
 * Batch clears multiple pending cheques in a single atomic transaction.
 */
export async function batchClearChequesAction(
  schoolId: string,
  transactionIds: string[]
): Promise<{ clearedCount: number; totalAmount: number }> {
  if (isDemoMode()) throw new Error(DEMO_WRITE_ERROR);
  const { adminId: sessionAdminId } = await requireAdminForSchool(schoolId);

  if (!transactionIds || transactionIds.length === 0) {
    return { clearedCount: 0, totalAmount: 0 };
  }

  const result = await prisma.$transaction(async (tx) => {
    const transactions = await tx.transaction.findMany({
      where: {
        id: { in: transactionIds },
        schoolId,
        reconciliationStatus: "cheque_pending",
      },
    });

    let clearedCount = 0;
    let totalAmount = 0;

    for (const t of transactions) {
      await tx.transaction.update({
        where: { id: t.id },
        data: { reconciliationStatus: "posted" },
      });

      await tx.auditLog.create({
        data: {
          actorId: sessionAdminId,
          action: "cheque_cleared",
          beforeState: { transactionId: t.id, status: "cheque_pending" },
          afterState: { status: "posted", batch: true },
        },
      });

      clearedCount++;
      totalAmount += t.amount.toNumber();
    }

    return { clearedCount, totalAmount };
  });

  if (result.clearedCount > 0) {
    notifySchoolAdmins(schoolId, {
      title: "Batch Cheques Cleared",
      body: `Batch cleared ${result.clearedCount} cheques totaling ₹${result.totalAmount}.`,
      url: "/admin/ledger",
    }).catch(console.error);
  }

  return result;
}

/**
 * Generates a formatted CSV file payload for ledger export.
 */
export async function exportLedgerCsvAction(
  schoolId: string,
  options?: {
    channel?: PaymentChannel;
    status?: ReconciliationStatus;
    startDate?: Date;
    endDate?: Date;
  }
): Promise<{ csvData: string; count: number; filename: string }> {
  await requireAdminForSchool(schoolId);

  const snapshot = await getLedgerSnapshot(schoolId, {
    ...options,
    limit: 1000,
  });

  const headers = [
    "Transaction Date",
    "Transaction ID",
    "Reference / Cheque No",
    "Student Name",
    "Admission No",
    "Fee Type",
    "Category",
    "Payment Mode",
    "Amount (INR)",
    "GST Amount (INR)",
    "Reconciliation Status",
  ];

  const rows = snapshot.transactions.map((t: any) => {
    const dateStr = new Date(t.postedAt).toISOString().split("T")[0]!;
    const txId = t.id;
    const ref = t.refNumber || "N/A";
    const studentName = t.studentName || t.student?.name || "N/A";
    const admissionNo = t.student?.admissionNumber || "N/A";
    const feeType = t.feeAssignment?.feeType?.name || "Fee";
    const category = t.feeAssignment?.feeType?.category || "General";
    const channel = t.channel?.toUpperCase() || "N/A";
    const amount = Number(t.amount).toFixed(2);
    
    // Estimate GST from fee type if taxable
    let gstAmount = "0.00";
    if (t.feeAssignment?.feeType?.gstTreatment === "taxable" && t.feeAssignment?.feeType?.gstRate) {
      const rate = Number(t.feeAssignment.feeType.gstRate);
      const am = Number(t.amount);
      const gst = am * (rate / (100 + rate));
      gstAmount = gst.toFixed(2);
    }

    const status = t.reconciliationStatus;

    return [
      dateStr,
      txId,
      `"${ref}"`,
      `"${studentName}"`,
      `"${admissionNo}"`,
      `"${feeType}"`,
      `"${category}"`,
      channel,
      amount,
      gstAmount,
      status,
    ].join(",");
  });

  const csvContent = [headers.join(","), ...rows].join("\n");
  const filename = `Finora_Ledger_Export_${new Date().toISOString().split("T")[0]}.csv`;

  return {
    csvData: csvContent,
    count: snapshot.transactions.length,
    filename,
  };
}

/**
 * Returns full transaction audit logs and GST breakdown for the Inspector drawer.
 */
export async function getTransactionAuditHistory(transactionId: string) {
  const transaction = await prisma.transaction.findUnique({
    where: { id: transactionId },
    include: {
      student: { select: { id: true, name: true, admissionNumber: true, class: true } },
      feeAssignment: { include: { feeType: true, school: true } },
      penalties: true,
      anomalyFlag: true,
      receipt: true,
    },
  });

  if (!transaction) throw new Error("Transaction not found");

  await requireAdminForSchool(transaction.schoolId);

  // Fetch relevant audit logs
  const auditLogs = await prisma.auditLog.findMany({
    where: {
      OR: [
        { beforeState: { path: ["transactionId"], equals: transactionId } },
        { afterState: { path: ["transactionId"], equals: transactionId } },
      ],
    },
    orderBy: { createdAt: "asc" },
    include: { actor: { select: { email: true, role: true } } },
  });

  return {
    transaction: serializeTransaction(transaction),
    auditLogs: auditLogs.map((log) => ({
      id: log.id,
      action: log.action,
      actorEmail: log.actor.email || "System Admin",
      actorRole: log.actor.role,
      beforeState: log.beforeState,
      afterState: log.afterState,
      createdAt: log.createdAt.toISOString(),
    })),
  };
}

