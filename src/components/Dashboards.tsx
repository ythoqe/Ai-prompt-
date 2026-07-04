/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { 
  fetchUserPaymentRequests, 
  fetchAllPaymentRequests, 
  updatePaymentRequestStatus, 
  PaymentRequest,
  saveUserData,
  fetchUserData
} from "../dbService";
import { 
  Shield, 
  User, 
  History, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Crown, 
  TrendingUp, 
  RefreshCw, 
  ArrowLeft,
  Smartphone,
  CreditCard,
  Check,
  AlertTriangle,
  BadgePercent
} from "lucide-react";
import { motion } from "motion/react";

interface DashboardsProps {
  currentTier: string;
  onTierChanged: (newTier: string) => void;
  accessedPromptIdsCount: number;
  onNavigateToLibrary: () => void;
  // Triggered when a request has been submitted, to reload data
  refreshTrigger: number;
}

export default function Dashboards({
  currentTier,
  onTierChanged,
  accessedPromptIdsCount,
  onNavigateToLibrary,
  refreshTrigger
}: DashboardsProps) {
  const [activeTab, setActiveTab] = useState<"customer" | "admin">("customer");
  
  // States for Customer Dashboard
  const [customerRequests, setCustomerRequests] = useState<PaymentRequest[]>([]);
  const [isCustomerLoading, setIsCustomerLoading] = useState(false);

  // States for Admin Panel
  const [adminRequests, setAdminRequests] = useState<PaymentRequest[]>([]);
  const [isAdminLoading, setIsAdminLoading] = useState(false);
  const [adminActionMessage, setAdminActionMessage] = useState<string | null>(null);

  // Load customer data
  const loadCustomerData = async () => {
    setIsCustomerLoading(true);
    try {
      const data = await fetchUserPaymentRequests();
      setCustomerRequests(data);
      
      // Also fetch and update subscription tier from Cloud Firestore
      const cloudUser = await fetchUserData();
      if (cloudUser && cloudUser.subscriptionTier) {
        onTierChanged(cloudUser.subscriptionTier);
        localStorage.setItem("prompt_subscription_tier", cloudUser.subscriptionTier);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsCustomerLoading(false);
    }
  };

  // Load admin data
  const loadAdminData = async () => {
    setIsAdminLoading(true);
    try {
      const data = await fetchAllPaymentRequests();
      setAdminRequests(data);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAdminLoading(false);
    }
  };

  // Run on tab switch and on trigger change
  useEffect(() => {
    if (activeTab === "customer") {
      loadCustomerData();
    } else {
      loadAdminData();
    }
  }, [activeTab, refreshTrigger]);

  // Handle Admin Approvals
  const handleApprove = async (req: PaymentRequest) => {
    if (!req.id || !req.email) return;
    setIsAdminLoading(true);
    setAdminActionMessage(null);
    
    const success = await updatePaymentRequestStatus(req.id, "approved", req.email, req.plan);
    if (success) {
      setAdminActionMessage(`সাফল্য! ${req.email}-এর জন্য ${req.plan} সফলভাবে সচল করা হয়েছে।`);
      // If the approved request is for the current user, instantly update their local tier
      if (req.email === "ythoqe@gmail.com") {
        onTierChanged(req.plan);
        localStorage.setItem("prompt_subscription_tier", req.plan);
      }
      await loadAdminData();
    } else {
      setAdminActionMessage("দুঃখিত, স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে।");
    }
  };

  // Handle Admin Rejections
  const handleReject = async (req: PaymentRequest) => {
    if (!req.id || !req.email) return;
    setIsAdminLoading(true);
    setAdminActionMessage(null);
    
    const success = await updatePaymentRequestStatus(req.id, "rejected", req.email, req.plan);
    if (success) {
      setAdminActionMessage(`অনুরোধটি বাতিল করা হয়েছে (${req.email})।`);
      // If the rejected request is for the current user and they are currently upgraded, downgrade them to Free as Admin manually rejected
      if (req.email === "ythoqe@gmail.com" && currentTier === req.plan) {
        onTierChanged("Free");
        localStorage.setItem("prompt_subscription_tier", "Free");
      }
      await loadAdminData();
    } else {
      setAdminActionMessage("দুঃখিত, স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে।");
    }
  };

  // Handle Downgrade / Cancel Subscription (Customer)
  const handleCancelSubscription = async () => {
    if (window.confirm("আপনি কি নিশ্চিতভাবে আপনার প্রিমিয়াম সাবস্ক্রিপশন বাতিল করে ফ্রি প্ল্যানে ফিরে যেতে চান?")) {
      onTierChanged("Free");
      localStorage.setItem("prompt_subscription_tier", "Free");
      await saveUserData({ subscriptionTier: "Free" });
      alert("আপনার মেম্বারশিপ বাতিল করা হয়েছে এবং আপনি ফ্রি প্ল্যানে স্থানান্তরিত হয়েছেন।");
    }
  };

  const getOperatorBadge = (op: string) => {
    switch (op) {
      case "bkash":
        return <span className="bg-pink-100 text-pink-700 px-2 py-0.5 rounded text-[10px] font-bold">বিকাশ</span>;
      case "nagad":
        return <span className="bg-orange-100 text-orange-700 px-2 py-0.5 rounded text-[10px] font-bold">নগদ</span>;
      case "rocket":
        return <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded text-[10px] font-bold">রকেট</span>;
      case "upay":
        return <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-[10px] font-bold">উপায়</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px] font-bold capitalize">{op}</span>;
    }
  };

  // Calculate Admin Stats
  const totalVolume = adminRequests
    .filter(r => r.status === "approved")
    .reduce((sum, r) => sum + r.amount, 0);

  const pendingCount = adminRequests.filter(r => r.status === "pending").length;
  const approvedCount = adminRequests.filter(r => r.status === "approved").length;

  return (
    <div className="bg-slate-50 min-h-[calc(100vh-8rem)] p-4 sm:p-8 space-y-8">
      {/* Navigation and Top Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <button
            onClick={onNavigateToLibrary}
            className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-800 text-xs font-bold transition-all cursor-pointer mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            লাইব্রেরিতে ফিরে যান
          </button>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            📊 ড্যাশবোর্ড ও কন্ট্রোল প্যানেল
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm">
            আপনার সাবস্ক্রিপশন, অর্ডার ট্র্যাকিং এবং এডমিন ভেরিফিকেশন সিস্টেম।
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex bg-white p-1 rounded-xl border border-slate-200 shadow-xs self-start sm:self-center">
          <button
            onClick={() => setActiveTab("customer")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "customer"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <User className="w-3.5 h-3.5" />
            কাস্টমার ড্যাশবোর্ড
          </button>
          <button
            onClick={() => setActiveTab("admin")}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === "admin"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            এডমিন প্যানেল (যাচাইকরণ)
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-6 sm:p-8">
        
        {/* CUSTOMER DASHBOARD TAB */}
        {activeTab === "customer" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Active Subscription */}
              <div className="bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 rounded-xl relative overflow-hidden shadow-md">
                <div className="absolute right-3 top-3 opacity-10">
                  <Crown className="w-24 h-24 text-white" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 text-indigo-200 font-mono text-[10px] uppercase tracking-widest font-bold">
                    <Crown className="w-3.5 h-3.5 text-amber-400" />
                    মেম্বারশিপ প্ল্যান
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-2xl font-black uppercase text-amber-300 tracking-tight">
                      {currentTier === "Free" ? "ফ্রি ট্রায়াল" : currentTier}
                    </h3>
                    <p className="text-slate-300 text-xs">
                      {currentTier === "Free" 
                        ? "আপনার এন্ট্রি লিমিটেড। McKinsey ও Hormozi কন্টেন্ট লকড।" 
                        : "অভিনন্দন! আপনার প্রোফাইল সম্পূর্ণ আনলকড!"}
                    </p>
                  </div>
                  {currentTier !== "Free" && (
                    <button
                      onClick={handleCancelSubscription}
                      className="px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/30 hover:border-red-500/40 rounded-lg text-[10px] font-semibold transition-all cursor-pointer"
                    >
                      সাবস্ক্রিপশন বাতিল করুন
                    </button>
                  )}
                </div>
              </div>

              {/* Card 2: Free Trial Stats */}
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200/60 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-slate-400 text-[10px] uppercase tracking-wider font-bold">ব্যবহারের লিমিট</span>
                  <h4 className="text-xl font-bold text-slate-800">ফ্রি সিক্রেট আনলক ট্রায়াল</h4>
                  <p className="text-slate-500 text-xs">
                    ফ্রি প্ল্যানে ৫টি পর্যন্ত সিক্রেট এআই প্রম্পট বা রিসোর্স সম্পূর্ণ আনলক করতে পারবেন।
                  </p>
                </div>
                <div className="space-y-2 pt-4">
                  <div className="flex justify-between items-center text-xs text-slate-700 font-semibold font-mono">
                    <span>লিমিট প্রোগ্রেস:</span>
                    <span>{accessedPromptIdsCount} / 5 ব্যবহৃত</span>
                  </div>
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden relative">
                    <div 
                      className="bg-indigo-600 h-full rounded-full transition-all duration-300" 
                      style={{ width: `${Math.min((accessedPromptIdsCount / 5) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Card 3: Support & Information */}
              <div className="bg-slate-50 p-6 rounded-xl border border-slate-200/60 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-slate-400 text-[10px] uppercase tracking-wider font-bold">সহায়তা সেন্টার</span>
                  <h4 className="text-xl font-bold text-slate-800">পেমেন্ট সম্পর্কিত তথ্য</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">
                    ম্যানুয়াল উপায়ে বিকাশ, নগদ বা রকেট দিয়ে পেমেন্ট করার পর ট্রানজেকশন আইডি দিয়ে সাবমিট করার সাথে সাথে তা এডমিন প্যানেলে অনুমোদনের জন্য জমা হয়ে যায়। সাধারণ সময়ে ২-৫ মিনিটের মধ্যে অনুমোদন করা হয়ে থাকে।
                  </p>
                </div>
                <div className="text-[10px] text-indigo-600 font-bold bg-indigo-50 border border-indigo-100 rounded-lg px-2.5 py-1.5 self-start mt-2">
                  সাপোর্ট ইমেইল: info@thinkhub.com
                </div>
              </div>
            </div>

            {/* Order / Payment History */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-md font-bold text-slate-900 flex items-center gap-2">
                  <History className="w-4 h-4 text-indigo-600" />
                  আমার পেমেন্ট রিকোয়েস্ট ও অর্ডার হিস্টোরি
                </h3>
                <button
                  onClick={loadCustomerData}
                  disabled={isCustomerLoading}
                  className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 rounded-lg transition-all cursor-pointer disabled:opacity-50"
                  title="রিলোড করুন"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isCustomerLoading ? "animate-spin" : ""}`} />
                </button>
              </div>

              {isCustomerLoading ? (
                <div className="text-center py-12 text-slate-400 text-xs space-y-2">
                  <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <p>লোড করা হচ্ছে...</p>
                </div>
              ) : customerRequests.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-xl border border-dashed border-slate-200 max-w-md mx-auto space-y-4">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mx-auto text-slate-400">
                    <History className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-slate-700">কোনো পেমেন্ট বা অর্ডার নেই</h5>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1 leading-normal">
                      আপনি এখনও কোনো সাবস্ক্রিপশন বা পেমেন্ট সাবমিট করেননি। আপগ্রেড করুন বাটন থেকে আপনার প্রথম পেমেন্ট সাবমিট করুন।
                    </p>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 uppercase font-mono border-b border-slate-200 font-bold">
                        <th className="p-3">প্ল্যান</th>
                        <th className="p-3">মূল্য</th>
                        <th className="p-3">মেথড</th>
                        <th className="p-3">প্রেরক মোবাইল</th>
                        <th className="p-3">TxID (ট্রানজেকশন আইডি)</th>
                        <th className="p-3">তারিখ</th>
                        <th className="p-3 text-right">স্ট্যাটাস</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {customerRequests.map((req) => (
                        <tr key={req.id} className="hover:bg-slate-50/50 transition-colors">
                          <td className="p-3 font-bold text-slate-800">
                            {req.plan} <span className="text-[10px] text-slate-400">({req.cycle === "yearly" ? "Yearly" : "Monthly"})</span>
                          </td>
                          <td className="p-3 font-mono font-semibold text-indigo-600">{req.amount} BDT</td>
                          <td className="p-3 flex items-center gap-1.5 pt-4">
                            {req.paymentMethod === "Mobile Banking" ? <Smartphone className="w-3.5 h-3.5 text-pink-500" /> : <CreditCard className="w-3.5 h-3.5 text-blue-500" />}
                            <span>{req.paymentMethod}</span>
                          </td>
                          <td className="p-3 font-mono">{req.senderNumber}</td>
                          <td className="p-3 font-mono text-slate-600 uppercase">{req.transactionId}</td>
                          <td className="p-3 text-slate-400 font-mono">
                            {new Date(req.timestamp).toLocaleString("bn-BD", { hour12: true })}
                          </td>
                          <td className="p-3 text-right">
                            {req.status === "pending" && (
                              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded-full text-[10px] font-bold animate-pulse">
                                <Clock className="w-3 h-3" />
                                পেন্ডিং
                              </span>
                            )}
                            {req.status === "approved" && (
                              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full text-[10px] font-bold">
                                <CheckCircle2 className="w-3 h-3" />
                                অনুমোদিত
                              </span>
                            )}
                            {req.status === "rejected" && (
                              <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-700 border border-rose-100 px-2 py-0.5 rounded-full text-[10px] font-bold">
                                <XCircle className="w-3 h-3" />
                                বাতিলকৃত
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ADMIN PANEL TAB */}
        {activeTab === "admin" && (
          <div className="space-y-8">
            
            {/* Live simulation notice banner */}
            <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shrink-0">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-indigo-600" />
                <span className="font-semibold text-slate-800">
                  সুপার এডমিন প্যানেল সিমুলেটর (লগইন: সুপার এডমিন হিসেবে)
                </span>
              </div>
              <p className="text-slate-500 text-[11px] leading-relaxed max-w-xl text-center sm:text-right">
                এখানে আপনি সব গ্রাহকের সাবমিট করা বিকাশ/নগদ পেমেন্ট রিকোয়েস্ট লাইভ দেখতে পাবেন। যাচাই করে <strong>অনুমোদন করুন</strong> বাটনে ক্লিক করলেই ওই গ্রাহকের সাবস্ক্রিপশনটি সাথে সাথে সচল হয়ে যাবে।
              </p>
            </div>

            {/* Admin Metrics Bento Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-50 border border-slate-200/60 rounded-xl p-4">
                <span className="text-slate-400 text-[10px] font-bold uppercase block">মোট পেমেন্ট রিকোয়েস্ট</span>
                <span className="text-2xl font-extrabold text-slate-800 font-mono">{adminRequests.length}টি</span>
              </div>
              <div className="bg-amber-50/50 border border-amber-200/60 rounded-xl p-4">
                <span className="text-amber-500 text-[10px] font-bold uppercase block">⏳ যাচাই পেন্ডিং</span>
                <span className="text-2xl font-extrabold text-amber-700 font-mono">{pendingCount}টি</span>
              </div>
              <div className="bg-emerald-50/50 border border-emerald-200/60 rounded-xl p-4">
                <span className="text-emerald-500 text-[10px] font-bold uppercase block">✓ অনুমোদিত সাবস্ক্রিপশন</span>
                <span className="text-2xl font-extrabold text-emerald-700 font-mono">{approvedCount}টি</span>
              </div>
              <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
                <span className="text-indigo-600 text-[10px] font-bold uppercase block">📈 অর্জিত রেভিনিউ ভলিউম</span>
                <span className="text-2xl font-extrabold text-indigo-700 font-mono">{totalVolume} BDT</span>
              </div>
            </div>

            {/* Action Feedback Messages */}
            {adminActionMessage && (
              <motion.div 
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-emerald-50 text-emerald-700 font-medium px-4 py-3 rounded-lg border border-emerald-100 text-xs flex items-center justify-between"
              >
                <div className="flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>{adminActionMessage}</span>
                </div>
                <button 
                  onClick={() => setAdminActionMessage(null)}
                  className="text-emerald-500 hover:text-emerald-700 cursor-pointer font-bold"
                >
                  ✕
                </button>
              </motion.div>
            )}

            {/* Request Queue Table */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 className="text-md font-bold text-slate-900 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-indigo-600" />
                  গ্রাহক পেমেন্ট অনুমোদন কিউ (Queue)
                </h3>
                <button
                  onClick={loadAdminData}
                  disabled={isAdminLoading}
                  className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 rounded-lg transition-all cursor-pointer disabled:opacity-50"
                  title="রিফ্রেশ করুন"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAdminLoading ? "animate-spin" : ""}`} />
                </button>
              </div>

              {isAdminLoading ? (
                <div className="text-center py-12 text-slate-400 text-xs space-y-2">
                  <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
                  <p>ডাটাবেজ কিউ লোড করা হচ্ছে...</p>
                </div>
              ) : adminRequests.length === 0 ? (
                <div className="text-center py-16 bg-slate-50 rounded-xl border border-dashed border-slate-200 max-w-md mx-auto space-y-2">
                  <AlertTriangle className="w-8 h-8 text-slate-400 mx-auto" />
                  <h5 className="text-sm font-bold text-slate-700">অনুমোদন কিউ সম্পূর্ণ খালি</h5>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto leading-normal">
                    সিস্টেমে কোনো পেমেন্ট রিকোয়েস্ট পাওয়া যায়নি। অনুগ্রহ করে ড্যাশবোর্ডে ফিরে যান এবং একটি ম্যানুয়াল পেমেন্ট রিকোয়েস্ট সাবমিট করে সিমুলেশনটি টেস্ট করুন।
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 uppercase font-mono border-b border-slate-200 font-bold">
                        <th className="p-3">গ্রাহক ইমেইল</th>
                        <th className="p-3">অনুরোধকৃত প্ল্যান</th>
                        <th className="p-3">মূল্য</th>
                        <th className="p-3">মেথড / অপারেটর</th>
                        <th className="p-3">প্রেরক মোবাইল</th>
                        <th className="p-3">TxID</th>
                        <th className="p-3 text-center">স্ট্যাটাস</th>
                        <th className="p-3 text-right">অ্যাকশন (সিদ্ধান্ত)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {adminRequests.map((req) => (
                        <tr key={req.id} className={`hover:bg-slate-50/50 transition-colors ${req.status === "pending" ? "bg-amber-50/10 font-medium" : ""}`}>
                          <td className="p-3">
                            <span className="font-semibold text-slate-800">{req.email}</span>
                            <span className="block text-[9px] text-slate-400 font-mono mt-0.5">ID: {req.id}</span>
                          </td>
                          <td className="p-3">
                            <span className="font-bold text-slate-800 block">{req.plan}</span>
                            <span className="text-[9px] text-slate-400 uppercase font-mono">{req.cycle === "yearly" ? "Yearly" : "Monthly"} Billing</span>
                          </td>
                          <td className="p-3 font-mono font-extrabold text-indigo-600">{req.amount} BDT</td>
                          <td className="p-3">
                            <div className="flex flex-col gap-1 items-start">
                              <span className="text-[10px] text-slate-500">{req.paymentMethod}</span>
                              {getOperatorBadge(req.operator)}
                            </div>
                          </td>
                          <td className="p-3 font-mono text-slate-700">{req.senderNumber}</td>
                          <td className="p-3 font-mono text-slate-800 font-bold uppercase">{req.transactionId}</td>
                          <td className="p-3 text-center">
                            {req.status === "pending" && (
                              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded-full text-[10px] font-bold">
                                <Clock className="w-3 h-3 animate-spin" style={{ animationDuration: "3s" }} />
                                পেন্ডিং
                              </span>
                            )}
                            {req.status === "approved" && (
                              <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded-full text-[10px] font-bold">
                                <CheckCircle2 className="w-3 h-3" />
                                অনুমোদিত
                              </span>
                            )}
                            {req.status === "rejected" && (
                              <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-700 border border-rose-100 px-2 py-0.5 rounded-full text-[10px] font-bold">
                                <XCircle className="w-3 h-3" />
                                বাতিল
                              </span>
                            )}
                          </td>
                          <td className="p-3 text-right">
                            {req.status === "pending" ? (
                              <div className="flex gap-1.5 justify-end">
                                <button
                                  onClick={() => handleReject(req)}
                                  className="px-2 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100 rounded-md font-bold transition-all hover:scale-95 cursor-pointer text-[10px]"
                                >
                                  বাতিল (Reject)
                                </button>
                                <button
                                  onClick={() => handleApprove(req)}
                                  className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md font-bold transition-all hover:scale-95 shadow-sm cursor-pointer text-[10px]"
                                >
                                  অনুমোদন (Approve)
                                </button>
                              </div>
                            ) : (
                              <span className="text-slate-400 italic text-[10px]">সম্পন্ন হয়েছে</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
