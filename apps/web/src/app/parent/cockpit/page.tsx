"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CreditCard,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  FileText,
  Bot,
  DollarSign,
} from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { getParentInitData, simulateSandboxPayment } from "@/app/actions/parents";
import { playPaymentSoundbox } from "@/lib/soundbox";
import toast from "react-hot-toast";

export default function HouseholdCockpitPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [payingAll, setPayingAll] = useState(false);
  const [childrenList, setChildrenList] = useState<any[]>([]);
  const [dues, setDues] = useState<any[]>([]);

  const loadData = async () => {
    try {
      const data = await getParentInitData();
      setChildrenList(data.children || []);
      setDues(data.dues || []);
    } catch (err: any) {
      toast.error(err?.message || "Failed to load household dues.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const childSummaries = useMemo(() => {
    return childrenList.map((child) => {
      const childDues = dues.filter((d) => d.studentId === child.id && d.remainingBalance > 0);
      const totalDue = childDues.reduce((s, d) => s + Number(d.remainingBalance || 0), 0);
      const sortedByDue = [...childDues].sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)));
      const earliestDue = sortedByDue[0];
      return {
        ...child,
        totalDue,
        earliestDue,
        openCount: childDues.length,
      };
    });
  }, [childrenList, dues]);

  const totalFamilyDues = useMemo(
    () => childSummaries.reduce((acc, c) => acc + c.totalDue, 0),
    [childSummaries]
  );

  const earliestOverallDue = useMemo(() => {
    const open = dues.filter((d) => d.remainingBalance > 0);
    open.sort((a, b) => String(a.dueDate).localeCompare(String(b.dueDate)));
    return open[0] || null;
  }, [dues]);

  const totalTuitionPaid80C = useMemo(() => {
    return dues
      .filter((d) => String(d.feeType || "").toLowerCase().includes("tuition"))
      .reduce((acc, d) => acc + Number(d.amountPaid || 0), 0);
  }, [dues]);

  const handlePayAllFamilyDues = async () => {
    const unpaidDues = dues.filter((d) => d.remainingBalance > 0);
    if (unpaidDues.length === 0) return;

    if (process.env.NODE_ENV === "production") {
      router.push("/parent/dues");
      return;
    }

    setPayingAll(true);
    try {
      for (const item of unpaidDues) {
        await simulateSandboxPayment(item.id, item.remainingBalance);
      }
      playPaymentSoundbox(totalFamilyDues, "Family Dues");
      toast.success(`Cleared ₹${totalFamilyDues.toLocaleString("en-IN")} across ${unpaidDues.length} assignments!`);
      await loadData();
    } catch (err: any) {
      toast.error(err?.message || "Combined sandbox payment failed.");
    } finally {
      setPayingAll(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="w-9 h-9 rounded-full border-2 border-[#0F5A47] border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 font-sans">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0F5A47]/10 text-[#0F5A47] text-xs font-extrabold mb-1">
            <Sparkles className="w-3.5 h-3.5 text-[#059669]" />
            Household Financial Cockpit
          </div>
          <h1 className="text-2xl font-bold text-text-primary tracking-tight">Family Payment Hub</h1>
          <p className="text-text-secondary text-xs">
            Live fee balances, direct UPI payment options, and Section 80C tuition totals for all linked children.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/parent/dues"
            className="px-4 py-2.5 rounded-xl bg-white border border-[#0F5A47]/20 text-[#0F172A] text-xs font-bold hover:bg-[#0F5A47]/5 transition-all shadow-xs flex items-center gap-1.5"
          >
            <CreditCard className="w-4 h-4 text-[#0F5A47]" />
            Detailed Dues Breakdown
          </Link>
          {totalFamilyDues > 0 && (
            <button
              onClick={handlePayAllFamilyDues}
              disabled={payingAll}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0F5A47] to-[#0D7A5F] text-white text-xs font-extrabold hover:opacity-95 transition-all shadow-md shadow-[#0F5A47]/20 flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <span>{payingAll ? "Processing..." : `Pay All Dues (₹${totalFamilyDues.toLocaleString("en-IN")})`}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <GlassCard className="p-5 border-[#0F5A47]/20 relative overflow-hidden bg-gradient-to-br from-white to-[#0F5A47]/5">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-[#475569] tracking-wider">Total Outstanding</span>
              <h3 className="text-2xl font-extrabold text-[#0F172A] mt-1">₹{totalFamilyDues.toLocaleString("en-IN")}</h3>
            </div>
            <div className="w-9 h-9 rounded-xl bg-[#0F5A47]/10 flex items-center justify-center text-[#0F5A47]">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <p className="text-[11px] text-[#059669] font-bold mt-3 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {childrenList.length} {childrenList.length === 1 ? "Child" : "Children"} Linked
          </p>
        </GlassCard>

        <GlassCard className="p-5 border-blue-500/20 bg-gradient-to-br from-white to-blue-50">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-[#475569] tracking-wider">Next Due Date</span>
              <h3 className="text-2xl font-extrabold text-[#1E40AF] mt-1">
                {earliestOverallDue ? earliestOverallDue.dueDate : "All Cleared"}
              </h3>
            </div>
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-600">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <p className="text-[11px] text-[#475569] font-semibold mt-3">
            {earliestOverallDue ? `${earliestOverallDue.studentName} — ${earliestOverallDue.feeType}` : "Zero pending assignments"}
          </p>
        </GlassCard>

        <GlassCard className="p-5 border-emerald-500/20 bg-gradient-to-br from-white to-emerald-50">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-[10px] font-extrabold uppercase text-[#475569] tracking-wider">Sec 80C Paid Tuition</span>
              <h3 className="text-2xl font-extrabold text-[#059669] mt-1">₹{totalTuitionPaid80C.toLocaleString("en-IN")}</h3>
            </div>
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <p className="text-[11px] text-emerald-700 font-bold mt-3">Derived from verified posted tuition receipts</p>
        </GlassCard>
      </div>

      <div className="space-y-3">
        <h2 className="text-sm font-extrabold text-text-primary uppercase tracking-wider">Linked Children & Dues</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {childSummaries.map((child) => (
            <GlassCard key={child.id} className="p-5 border-[#0F5A47]/15 space-y-4 hover:border-[#0F5A47]/30 transition-all">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#0F5A47] to-[#059669] text-white flex items-center justify-center font-extrabold text-sm shadow-sm">
                    {child.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-extrabold text-text-primary text-sm">{child.name}</h3>
                    <p className="text-xs text-text-secondary">
                      {child.class} {child.admissionNumber ? `• ${child.admissionNumber}` : ""}
                    </p>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase border ${
                  child.totalDue > 0
                    ? "bg-amber-500/10 text-amber-800 border-amber-500/20"
                    : "bg-emerald-500/10 text-emerald-700 border-emerald-500/20"
                }`}>
                  {child.totalDue > 0 ? `Due ₹${child.totalDue.toLocaleString("en-IN")}` : "Paid in Full"}
                </span>
              </div>

              <div className="p-3 bg-[#F4F1EA] rounded-xl border border-border-glass space-y-1 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-text-secondary">Next Due:</span>
                  <span className="font-bold text-text-primary">{child.earliestDue?.dueDate || "—"}</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-text-secondary">Open Items:</span>
                  <span className="font-bold text-[#0F5A47]">{child.openCount} assignment(s)</span>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                {child.earliestDue ? (
                  <Link
                    href={`/parent/pay?dueId=${child.earliestDue.id}&amount=${child.earliestDue.remainingBalance}`}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#0F5A47] text-white text-xs font-bold text-center hover:bg-[#0D7A5F] transition-all shadow-xs flex items-center justify-center gap-1"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Pay Earliest Due (₹{Number(child.earliestDue.remainingBalance).toLocaleString("en-IN")})</span>
                  </Link>
                ) : (
                  <Link
                    href="/parent/history"
                    className="flex-1 py-2 px-3 rounded-xl bg-white border border-[#0F5A47]/20 text-[#0F5A47] text-xs font-bold text-center hover:bg-[#0F5A47]/5 transition-all"
                  >
                    View Receipts
                  </Link>
                )}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      <GlassCard className="p-5 border-[#0F5A47]/15 space-y-4">
        <h3 className="text-sm font-extrabold text-text-primary uppercase tracking-wider">Parent Services & Downloads</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <Link href="/parent/dues" className="p-4 rounded-2xl bg-white border border-border-glass hover:border-[#0F5A47]/30 transition-all space-y-2 group">
            <div className="w-8 h-8 rounded-xl bg-[#0F5A47]/10 flex items-center justify-center text-[#0F5A47]"><FileText className="w-4 h-4" /></div>
            <p className="text-xs font-bold text-text-primary group-hover:text-[#0F5A47] transition-colors">Sec 80C Tax Cert</p>
            <span className="text-[10px] text-text-secondary block">Deductible Tuition Receipt</span>
          </Link>
          <Link href="/parent/history" className="p-4 rounded-2xl bg-white border border-border-glass hover:border-[#0F5A47]/30 transition-all space-y-2 group">
            <div className="w-8 h-8 rounded-xl bg-[#0F5A47]/10 flex items-center justify-center text-[#0F5A47]"><Clock className="w-4 h-4" /></div>
            <p className="text-xs font-bold text-text-primary group-hover:text-[#0F5A47] transition-colors">Payment History</p>
            <span className="text-[10px] text-text-secondary block">Download Past Receipts</span>
          </Link>
          <Link href="/parent/copilot" className="p-4 rounded-2xl bg-white border border-border-glass hover:border-[#0F5A47]/30 transition-all space-y-2 group">
            <div className="w-8 h-8 rounded-xl bg-[#0F5A47]/10 flex items-center justify-center text-[#0F5A47]"><Bot className="w-4 h-4 text-[#059669]" /></div>
            <p className="text-xs font-bold text-text-primary group-hover:text-[#0F5A47] transition-colors">Parent AI Copilot</p>
            <span className="text-[10px] text-text-secondary block">Ask Fee & Policy Questions</span>
          </Link>
          <Link href="/parent/settings" className="p-4 rounded-2xl bg-white border border-border-glass hover:border-[#0F5A47]/30 transition-all space-y-2 group">
            <div className="w-8 h-8 rounded-xl bg-[#0F5A47]/10 flex items-center justify-center text-[#0F5A47]"><ShieldCheck className="w-4 h-4" /></div>
            <p className="text-xs font-bold text-text-primary group-hover:text-[#0F5A47] transition-colors">Account Settings</p>
            <span className="text-[10px] text-text-secondary block">Phone, Language & Alerts</span>
          </Link>
        </div>
      </GlassCard>
    </div>
  );
}
