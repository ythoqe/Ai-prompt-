/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, Sparkles, Check, CreditCard, ShieldCheck, Smartphone, Zap, Percent, Gift, Crown, Trophy, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgradeSuccess: (tier: string) => void;
  currentTier: string;
  accessedCount?: number;
}

export default function SubscriptionModal({
  isOpen,
  onClose,
  onUpgradeSuccess,
  currentTier,
  accessedCount = 0,
}: SubscriptionModalProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");
  const [selectedPlan, setSelectedPlan] = useState<"pro" | "executive">("pro");
  const [paymentMethod, setPaymentMethod] = useState<"mobile" | "card">("mobile");
  const [mobileOperator, setMobileOperator] = useState<"bkash" | "nagad" | "rocket">("bkash");
  
  // Form fields
  const [mobileNumber, setMobileNumber] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");

  // Payment states
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isOpen) return null;

  // Prices in BDT (Taka)
  const basePrices = {
    pro: { monthly: 299, yearly: 2870 }, // 2870 is ~240/mo (20% off)
    executive: { monthly: 599, yearly: 5750 }, // 5750 is ~480/mo (20% off)
  };

  const getPrice = (plan: "pro" | "executive") => {
    return basePrices[plan][billingCycle];
  };

  const currentPrice = getPrice(selectedPlan);
  const discountAmount = Math.round(currentPrice * appliedDiscount);
  const finalPrice = Math.max(0, currentPrice - discountAmount);

  // Validate coupon
  const handleApplyCoupon = () => {
    setCouponError("");
    setCouponSuccess("");
    const code = couponCode.trim().toUpperCase();
    
    if (code === "CRITICAL30") {
      setAppliedDiscount(0.3);
      setCouponSuccess("৩০% ডিসকাউন্ট কোড সফলভাবে যুক্ত হয়েছে!");
    } else if (code === "FREEVIP") {
      setAppliedDiscount(1.0);
      setCouponSuccess("১০০% ডিসকাউন্ট! কোড সফলভাবে যুক্ত হয়েছে!");
    } else if (code === "HURRY50") {
      setAppliedDiscount(0.5);
      setCouponSuccess("৫০% বিশেষ ডিসকাউন্ট কোড সফলভাবে যুক্ত হয়েছে!");
    } else if (!code) {
      setCouponError("দয়া করে একটি কুপন কোড লিখুন।");
    } else {
      setCouponError("অকার্যকর কুপন কোড! চেষ্টা করুন: CRITICAL30 বা FREEVIP");
    }
  };

  // Simulate purchase
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (paymentMethod === "mobile" && !mobileNumber) {
      alert("দয়া করে আপনার বিকাশ/নগদ মোবাইল নাম্বারটি প্রদান করুন।");
      return;
    }
    if (paymentMethod === "card" && (!cardNumber || !cardExpiry || !cardCvv)) {
      alert("দয়া করে কার্ডের সকল তথ্য প্রদান করুন।");
      return;
    }

    setIsProcessing(true);
    setProcessingStep(0);

    const steps = [
      "পেমেন্ট গেটওয়ের সাথে সংযোগ স্থাপন করা হচ্ছে...",
      paymentMethod === "mobile" 
        ? `${mobileOperator === "bkash" ? "বিকাশ" : mobileOperator === "nagad" ? "নগদ" : "রকেট"} OTP ও সিকিউরিটি ভেরিফিকেশন করা হচ্ছে...`
        : "কার্ডের বিবরণ ও ব্যালেন্স যাচাই করা হচ্ছে...",
      "অ্যাকাউন্টে প্রিমিয়াম সাবস্ক্রিপশন রেজিস্টার করা হচ্ছে...",
      "অভিনন্দন! আপনার সাবস্ক্রিপশন সম্পন্ন হয়েছে!"
    ];

    const timer = setInterval(() => {
      setProcessingStep((prev) => {
        if (prev < steps.length - 2) {
          return prev + 1;
        } else {
          clearInterval(timer);
          setIsProcessing(false);
          setIsSuccess(true);
          // Trigger callbacks in parent
          onUpgradeSuccess(selectedPlan === "pro" ? "Pro Plan" : "Executive Plan");
          return prev + 1;
        }
      });
    }, 1500);
  };

  const handleDowngrade = () => {
    if (window.confirm("আপনি কি নিশ্চিতভাবে ফ্রি প্ল্যানে ফিরে যেতে চান?")) {
      onUpgradeSuccess("Free");
      setIsSuccess(false);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 15 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 15 }}
        className="relative bg-white rounded-3xl w-full max-w-4xl shadow-2xl border border-slate-100 overflow-hidden z-10 flex flex-col md:flex-row max-h-[90vh]"
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-20 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Plans benefits */}
        <div className="w-full md:w-5/12 bg-slate-900 text-white p-6 sm:p-8 flex flex-col justify-between border-r border-slate-800">
          <div>
            <div className="inline-flex items-center gap-1 px-3 py-1 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-full text-xs font-semibold mb-4">
              <Crown className="w-3.5 h-3.5 text-indigo-400" />
              প্রিমিয়াম মেম্বারশিপ পোর্টাল
            </div>
            <h2 className="text-2xl font-black tracking-tight mb-2">ক্রিটিক্যাল থিংকিং প্রো</h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              আপনার চিন্তার গভীরতা ১০ গুণ বৃদ্ধি করুন এবং সব এক্সক্লুসিভ প্রম্পট ও কিলার বিজনেস স্ট্র্যাটেজি আনলক করুন।
            </p>

            {currentTier === "Free" && (
              <div className="mb-6 bg-slate-800/60 rounded-2xl p-4 border border-slate-700/50">
                <div className="flex items-center justify-between text-[11px] text-slate-300 font-medium mb-1.5">
                  <span>ফ্রি ট্রায়াল ব্যবহারের লিমিট</span>
                  <span className="font-mono text-indigo-400 font-bold">{accessedCount} / ৫ ব্যবহৃত</span>
                </div>
                <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden relative">
                  <div 
                    className="bg-indigo-50 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${(accessedCount / 5) * 100}%` }}
                  />
                </div>
                {accessedCount >= 5 ? (
                  <p className="text-[10px] text-amber-400 font-semibold mt-2">
                    ⚠️ আপনার ৫টি ফ্রি ক্রেডিট শেষ হয়েছে। নতুন প্রম্পট ও ফিচার দেখতে আপগ্রেড করুন।
                  </p>
                ) : (
                  <p className="text-[10px] text-slate-400 mt-2">
                    আপনি আরও {5 - accessedCount}টি কিলার কনটেন্ট ফ্রিতে এক্সেস করতে পারবেন।
                  </p>
                )}
              </div>
            )}

            {/* List of features */}
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200">১৩৫টি সুপার কগনিティブ প্রম্পট</p>
                  <p className="text-[10px] text-slate-400">ম্যাককিনসে, হরমোজি ও গ্রোক ক্যাটাগরির সবগুলো প্রম্পট ওপেন</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200">এক্সক্লুসিভ স্ট্যাটাস ব্যাজ</p>
                  <p className="text-[10px] text-slate-400">আপনার ইউজার প্রোফাইলে গোল্ডেন বা প্ল্যাটিনাম মেম্বার ব্যাজ</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200">কাস্টম প্যারামিটার জেনারেটর</p>
                  <p className="text-[10px] text-slate-400">যেকোনো জটিল প্রম্পটকে মুহূর্তের মধ্যে মডিফাই করে কপি করার সুবিধা</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200">কোনো রিনিউয়াল ফি নেই</p>
                  <p className="text-[10px] text-slate-400">একবার অ্যাক্টিভেট করলেই সম্পূর্ণ প্যাকেজ আনলক</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-slate-800 mt-6 flex flex-col gap-2">
            <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>SSL SECURE & ENCRYPTED PAYMENTS</span>
            </div>
            {currentTier !== "Free" && (
              <button
                onClick={handleDowngrade}
                className="text-[10px] text-left text-red-400 hover:text-red-300 underline cursor-pointer hover:no-underline font-semibold mt-2"
              >
                ফ্রি প্ল্যানে ডাউনগ্রেড করুন
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Checkout Form and Plans */}
        <div className="w-full md:w-7/12 p-6 sm:p-8 overflow-y-auto max-h-[85vh] md:max-h-[90vh] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {isSuccess ? (
              /* Success Screen */
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-8 space-y-5"
              >
                <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 animate-bounce">
                  <Trophy className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-slate-900">সাবস্ক্রিপশন সফল হয়েছে! 🎉</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto">
                    আপনার প্রোফাইল সফলভাবে আপগ্রেড করা হয়েছে। এখন আপনি প্রিমিয়াম মেম্বার হিসেবে সমস্ত ফিচার আনলক অবস্থায় উপভোগ করতে পারবেন।
                  </p>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl inline-block text-left text-xs space-y-1.5 font-mono max-w-sm w-full mx-auto">
                  <div className="flex justify-between">
                    <span className="text-slate-400">মেম্বারশিপ স্ট্যাটাস:</span>
                    <span className="text-indigo-600 font-extrabold uppercase">{selectedPlan === "pro" ? "PRO MEMBER" : "EXECUTIVE VIP"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">পেমেন্ট মেথড:</span>
                    <span className="text-slate-700 capitalize">{paymentMethod === "mobile" ? `${mobileOperator} Mobile` : "Card / Visa"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">ভ্যালিডিটি:</span>
                    <span className="text-emerald-600 font-bold">{billingCycle === "yearly" ? "১ বছর (রিয়েল-টাইম)" : "১ মাস"}</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200/50 pt-1.5 font-bold">
                    <span className="text-slate-700">পরিশোধিত মূল্য:</span>
                    <span className="text-slate-900">{finalPrice} BDT</span>
                  </div>
                </div>

                <div>
                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold tracking-wider transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
                  >
                    লাইব্রেরিতে ফিরে যান
                  </button>
                </div>
              </motion.div>
            ) : isProcessing ? (
              /* Loading Process Screen */
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-16 space-y-6"
              >
                <div className="relative w-14 h-14 mx-auto">
                  <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                  <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                </div>
                <div className="space-y-2">
                  <h3 className="text-md font-extrabold text-slate-900">পেমেন্ট প্রসেসিং হচ্ছে</h3>
                  <p className="text-xs text-indigo-600 font-mono animate-pulse">{[
                    "পেমেন্ট গেটওয়ের সাথে সংযোগ স্থাপন করা হচ্ছে...",
                    paymentMethod === "mobile" 
                      ? `${mobileOperator === "bkash" ? "বিকাশ" : mobileOperator === "nagad" ? "নগদ" : "রকেট"} OTP ভেরিফিকেশন করা হচ্ছে...`
                      : "কার্ডের বিবরণ ও ব্যালেন্স যাচাই করা হচ্ছে...",
                    "অ্যাকাউন্টে প্রিমিয়াম সাবস্ক্রিপশন রেজিস্টার করা হচ্ছে...",
                    "অভিনন্দন! আপনার সাবস্ক্রিপশন সম্পন্ন হয়েছে!"
                  ][processingStep]}</p>
                </div>
                <p className="text-[10px] text-slate-400 max-w-xs mx-auto">
                  দয়া করে ব্রাউজার উইন্ডো বন্ধ করবেন না বা রিলোড করবেন না। এই সিকিউর পেমেন্ট কয়েক সেকেন্ড সময় নিতে পারে।
                </p>
              </motion.div>
            ) : (
              /* Regular Purchase Form Screen */
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* Billing cycle & Toggle */}
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-900">প্ল্যান ও বিলিং সাইকেল</h3>
                  
                  {/* Toggle */}
                  <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-xl">
                    <button
                      type="button"
                      onClick={() => setBillingCycle("monthly")}
                      className={`px-3 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer ${
                        billingCycle === "monthly"
                          ? "bg-white text-slate-900 shadow-xs"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      মাসিক
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingCycle("yearly")}
                      className={`relative px-3 py-1 text-[11px] font-bold rounded-lg transition-all cursor-pointer flex items-center gap-1 ${
                        billingCycle === "yearly"
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "text-slate-500 hover:text-slate-800"
                      }`}
                    >
                      বার্ষিক
                      <span className="absolute -top-3.5 -right-1 bg-rose-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase scale-90 tracking-widest">
                        -২০%
                      </span>
                    </button>
                  </div>
                </div>

                {/* Plans Selection Cards */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Pro Plan Selector Card */}
                  <div
                    onClick={() => setSelectedPlan("pro")}
                    className={`p-4 rounded-2xl border-2 text-left cursor-pointer transition-all relative ${
                      selectedPlan === "pro"
                        ? "border-indigo-600 bg-indigo-50/20"
                        : "border-slate-100 hover:border-slate-200 hover:bg-slate-50/50"
                    }`}
                  >
                    {selectedPlan === "pro" && (
                      <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">
                        ✓
                      </span>
                    )}
                    <p className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 text-indigo-600" />
                      প্রো মেম্বারশিপ
                    </p>
                    <div className="mt-2">
                      <span className="text-lg font-black text-slate-900">
                        {billingCycle === "monthly" ? "৳২৯৯" : "৳২,৮৭০"}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        /{billingCycle === "monthly" ? "মাস" : "বছর"}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">
                      সব প্রম্পট ও কাস্টমাইজেশন টুলস আনলক করুন
                    </p>
                  </div>

                  {/* Executive Plan Selector Card */}
                  <div
                    onClick={() => setSelectedPlan("executive")}
                    className={`p-4 rounded-2xl border-2 text-left cursor-pointer transition-all relative ${
                      selectedPlan === "executive"
                        ? "border-indigo-600 bg-indigo-50/20"
                        : "border-slate-100 hover:border-slate-200 hover:bg-slate-50/50"
                    }`}
                  >
                    {selectedPlan === "executive" && (
                      <span className="absolute top-2 right-2 w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[10px]">
                        ✓
                      </span>
                    )}
                    <p className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      <Crown className="w-3.5 h-3.5 text-amber-500" />
                      এক্সিকিউটিভ VIP
                    </p>
                    <div className="mt-2">
                      <span className="text-lg font-black text-slate-900">
                        {billingCycle === "monthly" ? "৳৫৯৯" : "৳৫,৭৫০"}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        /{billingCycle === "monthly" ? "মাস" : "বছর"}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">
                      হরমোজি ও ম্যাককিনসে লেভেলের ভিআইপি সাপোর্ট
                    </p>
                  </div>
                </div>

                {/* Billing Summary / Coupon code */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-3">
                  <div className="flex items-center gap-2">
                    <Percent className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-bold text-slate-800">ডিসকাউন্ট কুপন কোড</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="যেমন: CRITICAL30 বা FREEVIP"
                      className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 uppercase outline-none focus:border-indigo-500 bg-white"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-4 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-all cursor-pointer"
                    >
                      প্রয়োগ করুন
                    </button>
                  </div>

                  {couponError && <p className="text-[10px] text-red-500 font-medium">{couponError}</p>}
                  {couponSuccess && <p className="text-[10px] text-emerald-600 font-bold">{couponSuccess}</p>}
                </div>

                {/* Choose Payment Method */}
                <div className="space-y-3.5">
                  <h3 className="text-sm font-bold text-slate-900">পরিশোধের মাধ্যম</h3>
                  
                  {/* Tab Selector */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("mobile")}
                      className={`p-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all border ${
                        paymentMethod === "mobile"
                          ? "bg-slate-900 text-white border-slate-950"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <Smartphone className="w-4 h-4" />
                      মোবাইল ব্যাংকিং
                    </button>
                    <button
                      type="button"
                      onClick={() => setPaymentMethod("card")}
                      className={`p-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all border ${
                        paymentMethod === "card"
                          ? "bg-slate-900 text-white border-slate-950"
                          : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <CreditCard className="w-4 h-4" />
                      ডেবিট / ক্রেডিট কার্ড
                    </button>
                  </div>

                  {/* Payment form */}
                  <form onSubmit={handlePaymentSubmit} className="space-y-4">
                    {paymentMethod === "mobile" ? (
                      /* Mobile banking input */
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          {/* bKash */}
                          <button
                            type="button"
                            onClick={() => setMobileOperator("bkash")}
                            className={`flex-1 p-2 rounded-xl border flex items-center justify-center gap-1 cursor-pointer transition-all ${
                              mobileOperator === "bkash"
                                ? "border-[#E11D48] bg-rose-50 text-[#E11D48] font-black"
                                : "border-slate-100 hover:border-slate-200 bg-slate-50/50"
                            }`}
                          >
                            <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48]" />
                            বিকাশ
                          </button>

                          {/* Nagad */}
                          <button
                            type="button"
                            onClick={() => setMobileOperator("nagad")}
                            className={`flex-1 p-2 rounded-xl border flex items-center justify-center gap-1 cursor-pointer transition-all ${
                              mobileOperator === "nagad"
                                ? "border-[#EA580C] bg-orange-50 text-[#EA580C] font-black"
                                : "border-slate-100 hover:border-slate-200 bg-slate-50/50"
                            }`}
                          >
                            <span className="w-2.5 h-2.5 rounded-full bg-[#EA580C]" />
                            নগদ
                          </button>

                          {/* Rocket */}
                          <button
                            type="button"
                            onClick={() => setMobileOperator("rocket")}
                            className={`flex-1 p-2 rounded-xl border flex items-center justify-center gap-1 cursor-pointer transition-all ${
                              mobileOperator === "rocket"
                                ? "border-[#7C3AED] bg-purple-50 text-[#7C3AED] font-black"
                                : "border-slate-100 hover:border-slate-200 bg-slate-50/50"
                            }`}
                          >
                            <span className="w-2.5 h-2.5 rounded-full bg-[#7C3AED]" />
                            রকেট
                          </button>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-slate-600 flex justify-between">
                            <span>{mobileOperator === "bkash" ? "বিকাশ" : mobileOperator === "nagad" ? "নগদ" : "রকেট"} অ্যাকাউন্ট নাম্বার</span>
                            <span className="text-slate-400 font-mono">e.g. 017XXXXXXXX</span>
                          </label>
                          <input
                            type="tel"
                            required
                            value={mobileNumber}
                            onChange={(e) => setMobileNumber(e.target.value)}
                            placeholder="মোবাইল নাম্বার দিন"
                            className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 outline-none focus:border-indigo-500 focus:bg-white"
                          />
                        </div>
                      </div>
                    ) : (
                      /* Card Input fields */
                      <div className="space-y-3">
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-slate-600">কার্ড নাম্বার</label>
                          <input
                            type="text"
                            required
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="XXXX XXXX XXXX XXXX"
                            className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 outline-none focus:border-indigo-500 focus:bg-white"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-[11px] font-bold text-slate-600">মেয়াদ উত্তীর্ণের তারিখ</label>
                            <input
                              type="text"
                              required
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              placeholder="MM/YY"
                              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 outline-none focus:border-indigo-500 focus:bg-white"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label className="text-[11px] font-bold text-slate-600">CVV / CVC</label>
                            <input
                              type="password"
                              required
                              maxLength={3}
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              placeholder="***"
                              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 outline-none focus:border-indigo-500 focus:bg-white"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Order summary & Total BDT */}
                    <div className="pt-4 border-t border-slate-100/80 flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800">
                      <div>
                        <p className="text-[10px] text-slate-400 font-normal">মোট সাব-টোটাল:</p>
                        <p className="text-slate-900">{currentPrice} BDT</p>
                      </div>
                      
                      {appliedDiscount > 0 && (
                        <div className="text-right">
                          <p className="text-[10px] text-emerald-500 font-normal">কুপন ছাড় ({(appliedDiscount*100)}%):</p>
                          <p className="text-emerald-600 font-extrabold">- {discountAmount} BDT</p>
                        </div>
                      )}

                      <div className="text-right">
                        <p className="text-[10px] text-indigo-500 font-normal">সর্বমোট মূল্য:</p>
                        <p className="text-xl font-black text-indigo-600">{finalPrice} BDT</p>
                      </div>
                    </div>

                    {/* Submit Payment CTA button */}
                    <button
                      type="submit"
                      className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs sm:text-sm font-extrabold tracking-wider transition-all shadow-md shadow-indigo-600/10 cursor-pointer text-center active:scale-[0.98]"
                    >
                      পেমেন্ট সম্পন্ন করুন ও অ্যাক্টিভেট করুন
                    </button>
                  </form>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
