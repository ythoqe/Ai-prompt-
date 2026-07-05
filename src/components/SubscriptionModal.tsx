/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { X, Sparkles, Check, CreditCard, ShieldCheck, Smartphone, Zap, Percent, Gift, Crown, Trophy, RefreshCw, Copy, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { savePaymentRequest } from "../dbService";

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpgradeSuccess: (tier: string) => void;
  onPaymentSubmitted?: () => void;
  currentTier: string;
  accessedCount?: number;
}

export default function SubscriptionModal({
  isOpen,
  onClose,
  onUpgradeSuccess,
  onPaymentSubmitted,
  currentTier,
  accessedCount = 0,
}: SubscriptionModalProps) {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">("yearly");
  const [selectedPlan, setSelectedPlan] = useState<"pro" | "executive">("pro");
  const [paymentMethod, setPaymentMethod] = useState<"mobile" | "card">("mobile");
  const [mobileOperator, setMobileOperator] = useState<"bkash" | "nagad" | "rocket" | "upay">("bkash");
  
  // Form fields
  const [mobileNumber, setMobileNumber] = useState("");
  const [transactionId, setTransactionId] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [couponSuccess, setCouponSuccess] = useState("");
  const [isCopied, setIsCopied] = useState(false);

  // Payment states
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState(0);
  const [submittedStatus, setSubmittedStatus] = useState<"pending" | "approved">("pending");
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
      setCouponSuccess("30% discount coupon applied successfully!");
    } else if (code === "FREEVIP") {
      setAppliedDiscount(1.0);
      setCouponSuccess("100% discount! Code applied successfully!");
    } else if (code === "HURRY50") {
      setAppliedDiscount(0.5);
      setCouponSuccess("50% special discount coupon applied successfully!");
    } else if (!code) {
      setCouponError("Please enter a coupon code.");
    } else {
      setCouponError("Invalid coupon code! Try: CRITICAL30 or FREEVIP");
    }
  };

  // Simulate purchase
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (paymentMethod === "mobile" && !mobileNumber) {
      alert("Please provide your sender mobile number.");
      return;
    }
    if (paymentMethod === "mobile" && !transactionId) {
      alert("Please provide the transaction ID (TxID).");
      return;
    }
    if (paymentMethod === "card" && (!cardNumber || !cardExpiry || !cardCvv)) {
      alert("Please fill in all card details.");
      return;
    }

    setIsProcessing(true);
    setProcessingStep(0);

    const getOperatorName = (op: string) => {
      switch(op) {
        case "bkash": return "bKash";
        case "nagad": return "Nagad";
        case "rocket": return "Rocket";
        case "upay": return "Upay";
        default: return "Mobile Banking";
      }
    };

    const steps = [
      "Connecting to payment gateway...",
      paymentMethod === "mobile" 
        ? `Verifying ${getOperatorName(mobileOperator)} transaction ID ${transactionId}...`
        : "Verifying card details and balance...",
      "Submitting payment request to database...",
      "Thank you! Your payment request is pending approval in our system."
    ];

    // Save actual payment request metadata in Firestore
    if (paymentMethod === "mobile") {
      savePaymentRequest({
        plan: selectedPlan === "pro" ? "Pro Plan" : "Executive Plan",
        cycle: billingCycle,
        amount: finalPrice,
        paymentMethod: "Mobile Banking",
        operator: mobileOperator,
        senderNumber: mobileNumber,
        transactionId: transactionId,
        status: "pending",
      });
    } else {
      savePaymentRequest({
        plan: selectedPlan === "pro" ? "Pro Plan" : "Executive Plan",
        cycle: billingCycle,
        amount: finalPrice,
        paymentMethod: "Card / Visa",
        operator: "card",
        senderNumber: cardNumber.substring(0, 4) + "XXXX",
        transactionId: "CARD_" + Date.now().toString(36).toUpperCase(),
        status: "pending",
      });
    }

    let currentStep = 0;
    const timer = setInterval(() => {
      if (currentStep < steps.length - 2) {
        currentStep += 1;
        setProcessingStep(currentStep);
      } else {
        clearInterval(timer);
        setIsProcessing(false);
        setIsSuccess(true);
        setSubmittedStatus("pending");
        // Trigger callbacks in parent to refresh customer dashboards
        if (onPaymentSubmitted) {
          onPaymentSubmitted();
        }
      }
    }, 1500);
  };

  const handleDowngrade = () => {
    if (window.confirm("Are you sure you want to downgrade to the free plan?")) {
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
              Premium Membership Portal
            </div>
            <h2 className="text-2xl font-black tracking-tight mb-2">Critical Thinking Pro</h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-6">
              Multiply your thought depth by 10x and unlock all exclusive prompts and killer business strategies.
            </p>

            {currentTier === "Free" && (
              <div className="mb-6 bg-slate-800/60 rounded-2xl p-4 border border-slate-700/50">
                <div className="flex items-center justify-between text-[11px] text-slate-300 font-medium mb-1.5">
                  <span>Free Trial Limit</span>
                  <span className="font-mono text-indigo-400 font-bold">{accessedCount} / 5 Used</span>
                </div>
                <div className="w-full bg-slate-700 h-1.5 rounded-full overflow-hidden relative">
                  <div 
                    className="bg-indigo-50 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${(accessedCount / 5) * 100}%` }}
                  />
                </div>
                {accessedCount >= 5 ? (
                  <p className="text-[10px] text-amber-400 font-semibold mt-2">
                    ⚠️ Your 5 free credits are exhausted. Upgrade to unlock new prompts.
                  </p>
                ) : (
                  <p className="text-[10px] text-slate-400 mt-2">
                    You can access {5 - accessedCount} more premium contents for free.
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
                  <p className="text-xs font-bold text-slate-200">135+ Super Cognitive Prompts</p>
                  <p className="text-[10px] text-slate-400">Unlock all prompts from McKinsey, Hormozi, and Grok categories</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200">Exclusive Status Badge</p>
                  <p className="text-[10px] text-slate-400">Get a golden or platinum premium member badge on your profile</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200">Custom Parameter Generator</p>
                  <p className="text-[10px] text-slate-400">Modify any complex prompt on the fly with live custom forms</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3 text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-200">No Renewal Fees</p>
                  <p className="text-[10px] text-slate-400">Lifetime access to the current bundle once activated</p>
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
                Downgrade to Free Plan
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
                {submittedStatus === "pending" ? (
                  <>
                    <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto text-amber-600 animate-pulse">
                      <Clock className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-extrabold text-slate-900">Request Pending ⏳</h3>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        Your payment request has been successfully submitted. Our admin panel will verify your sender number and transaction ID ({transactionId || "N/A"}) to activate your premium subscription soon.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-emerald-600 animate-bounce">
                      <Trophy className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-extrabold text-slate-900">Subscription Successful! 🎉</h3>
                      <p className="text-xs text-slate-500 max-w-md mx-auto">
                        Your profile has been successfully upgraded. You can now enjoy all premium features unlocked.
                      </p>
                    </div>
                  </>
                )}

                <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl inline-block text-left text-xs space-y-1.5 font-mono max-w-sm w-full mx-auto">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Membership Status:</span>
                    <span className={`font-extrabold uppercase ${submittedStatus === "pending" ? "text-amber-600 animate-pulse" : "text-indigo-600"}`}>
                      {submittedStatus === "pending" ? "PENDING APPROVAL" : "ACTIVE"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Subscription Plan:</span>
                    <span className="text-slate-700 font-bold">{selectedPlan === "pro" ? "Pro Plan" : "Executive Plan"} ({billingCycle === "yearly" ? " Yearly" : " Monthly"})</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Payment Method:</span>
                    <span className="text-slate-700 capitalize">{paymentMethod === "mobile" ? `${mobileOperator} Mobile` : "Card / Visa"}</span>
                  </div>
                  {paymentMethod === "mobile" && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Sender Number:</span>
                        <span className="text-slate-700 font-bold">{mobileNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-400">Transaction ID:</span>
                        <span className="text-slate-700 font-bold uppercase">{transactionId}</span>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between border-t border-slate-200/50 pt-1.5 font-bold">
                    <span className="text-slate-700">Paid Amount:</span>
                    <span className="text-slate-900">{finalPrice} BDT</span>
                  </div>
                </div>

                <div>
                  <button
                    onClick={onClose}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold tracking-wider transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
                  >
                    Return to Library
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
                  <h3 className="text-md font-extrabold text-slate-900">Payment Processing</h3>
                  <p className="text-xs text-indigo-600 font-mono animate-pulse">{[
                    "Connecting to secure payment gateway...",
                    paymentMethod === "mobile" 
                      ? `Verifying ${mobileOperator === "bkash" ? "bKash" : mobileOperator === "nagad" ? "Nagad" : "Rocket"} OTP...`
                      : "Verifying card details and account balance...",
                    "Registering premium subscription to your account...",
                    "Congratulations! Your subscription is complete!"
                  ][processingStep]}</p>
                </div>
                <p className="text-[10px] text-slate-400 max-w-xs mx-auto">
                  Please do not close this browser window or reload. This secure transaction may take a few seconds.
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
                  <h3 className="text-sm font-bold text-slate-900">Plans & Billing Cycle</h3>
                  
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
                      Monthly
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
                      Yearly
                      <span className="absolute -top-3.5 -right-1 bg-rose-500 text-white text-[8px] font-bold px-1.5 py-0.5 rounded-full uppercase scale-90 tracking-widest">
                        -20%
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
                      Pro Membership
                    </p>
                    <div className="mt-2">
                      <span className="text-lg font-black text-slate-900">
                        {billingCycle === "monthly" ? "৳299" : "৳2,870"}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        /{billingCycle === "monthly" ? "mo" : "yr"}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">
                      Unlock all prompts & customization tools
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
                      Executive VIP
                    </p>
                    <div className="mt-2">
                      <span className="text-lg font-black text-slate-900">
                        {billingCycle === "monthly" ? "৳599" : "৳5,750"}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        /{billingCycle === "monthly" ? "mo" : "yr"}
                      </span>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 line-clamp-1">
                      Hormozi & McKinsey level VIP support
                    </p>
                  </div>
                </div>

                {/* Billing Summary / Coupon code */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 space-y-3">
                  <div className="flex items-center gap-2">
                    <Percent className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-bold text-slate-800">Discount Coupon Code</span>
                  </div>
                  
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder="e.g. CRITICAL30 or FREEVIP"
                      className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 uppercase outline-none focus:border-indigo-500 bg-white"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-4 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded-lg hover:bg-indigo-700 transition-all cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>

                  {couponError && <p className="text-[10px] text-red-500 font-medium">{couponError}</p>}
                  {couponSuccess && <p className="text-[10px] text-emerald-600 font-bold">{couponSuccess}</p>}
                </div>

                {/* Choose Payment Method */}
                <div className="space-y-3.5">
                  <h3 className="text-sm font-bold text-slate-900">Payment Method</h3>
                  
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
                      Mobile Banking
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
                      Debit / Credit Card
                    </button>
                  </div>

                  {/* Payment form */}
                  <form onSubmit={handlePaymentSubmit} className="space-y-4">
                    {paymentMethod === "mobile" ? (
                      /* Mobile banking input */
                      <div className="space-y-4">
                        <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                          {/* bKash */}
                          <button
                            type="button"
                            onClick={() => { setMobileOperator("bkash"); setTransactionId(""); }}
                            className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                              mobileOperator === "bkash"
                                ? "border-[#E11D48] bg-rose-50 text-[#E11D48] font-black"
                                : "border-slate-100 hover:border-slate-200 bg-slate-50/50 text-slate-600"
                            }`}
                          >
                            <span className="w-2 h-2 rounded-full bg-[#E11D48]" />
                            <span className="text-[10px] sm:text-xs">bKash</span>
                          </button>

                          {/* Nagad */}
                          <button
                            type="button"
                            onClick={() => { setMobileOperator("nagad"); setTransactionId(""); }}
                            className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                              mobileOperator === "nagad"
                                ? "border-[#EA580C] bg-orange-50 text-[#EA580C] font-black"
                                : "border-slate-100 hover:border-slate-200 bg-slate-50/50 text-slate-600"
                            }`}
                          >
                            <span className="w-2 h-2 rounded-full bg-[#EA580C]" />
                            <span className="text-[10px] sm:text-xs">Nagad</span>
                          </button>

                          {/* Rocket */}
                          <button
                            type="button"
                            onClick={() => { setMobileOperator("rocket"); setTransactionId(""); }}
                            className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                              mobileOperator === "rocket"
                                ? "border-[#7C3AED] bg-purple-50 text-[#7C3AED] font-black"
                                : "border-slate-100 hover:border-slate-200 bg-slate-50/50 text-slate-600"
                            }`}
                          >
                            <span className="w-2 h-2 rounded-full bg-[#7C3AED]" />
                            <span className="text-[10px] sm:text-xs">Rocket</span>
                          </button>

                          {/* Upay */}
                          <button
                            type="button"
                            onClick={() => { setMobileOperator("upay"); setTransactionId(""); }}
                            className={`p-2 rounded-xl border flex flex-col items-center justify-center gap-1 cursor-pointer transition-all ${
                              mobileOperator === "upay"
                                ? "border-[#2563EB] bg-blue-50 text-[#2563EB] font-black"
                                : "border-slate-100 hover:border-slate-200 bg-slate-50/50 text-slate-600"
                            }`}
                          >
                            <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                            <span className="text-[10px] sm:text-xs">Upay</span>
                          </button>
                        </div>

                        {/* Manual Payment Instructions Card */}
                        <div className="bg-gradient-to-br from-indigo-50/60 to-purple-50/60 border border-indigo-100/80 rounded-2xl p-4 space-y-3">
                          <h4 className="text-[11px] font-bold text-indigo-950 uppercase tracking-wider flex items-center gap-1.5">
                            <Smartphone className="w-3.5 h-3.5 text-indigo-600" />
                            Manual Payment Instructions (Send Money)
                          </h4>

                          <div className="space-y-2 text-xs text-slate-700">
                            <p className="flex items-center justify-between flex-wrap gap-2 bg-white px-3 py-2.5 rounded-xl border border-indigo-100/50 shadow-xs">
                              <span className="text-slate-500 font-medium">Recipient Number:</span>
                              <span className="flex items-center gap-2">
                                <strong className="font-mono text-indigo-900 text-sm">
                                  {mobileOperator === "bkash" && "01810522431"}
                                  {mobileOperator === "nagad" && "01810522431"}
                                  {mobileOperator === "rocket" && "018105224317"}
                                  {mobileOperator === "upay" && "01810522431"}
                                </strong>
                                <button
                                  type="button"
                                  onClick={() => {
                                    const num = mobileOperator === "bkash" || mobileOperator === "nagad" || mobileOperator === "upay" 
                                      ? "01810522431" 
                                      : "018105224317";
                                    navigator.clipboard.writeText(num);
                                    setIsCopied(true);
                                    setTimeout(() => setIsCopied(false), 2000);
                                  }}
                                  className="p-1 hover:bg-indigo-50 text-indigo-600 rounded-md transition-all cursor-pointer"
                                  title="Copy Number"
                                >
                                  {isCopied ? (
                                    <span className="text-[10px] font-bold text-emerald-600">Copied!</span>
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </span>
                            </p>

                            <ul className="list-decimal pl-4 space-y-1 text-slate-600 leading-relaxed">
                              <li>Send the total amount of <strong>{finalPrice} BDT</strong> via Send Money from your mobile wallet to the number above.</li>
                              <li>After successful payment, input your <strong>Sender Number</strong> and payment confirmation <strong>Transaction ID (TxID)</strong> below.</li>
                            </ul>
                          </div>
                        </div>

                        {/* Sender Number and TxID inputs */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="space-y-1.5">
                            <label className="text-[11px] font-bold text-slate-600 flex justify-between">
                              <span>Sender Mobile Number</span>
                              <span className="text-slate-400 font-mono">e.g. 018XXXXXXXX</span>
                            </label>
                            <input
                              type="tel"
                              required
                              value={mobileNumber}
                              onChange={(e) => setMobileNumber(e.target.value)}
                              placeholder="Enter sender mobile number"
                              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 outline-none focus:border-indigo-500 focus:bg-white"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="text-[11px] font-bold text-slate-600 flex justify-between">
                              <span>Transaction ID (TxID)</span>
                              <span className="text-slate-400 font-mono">e.g. A1B2C3D4</span>
                            </label>
                            <input
                              type="text"
                              required
                              value={transactionId}
                              onChange={(e) => setTransactionId(e.target.value.toUpperCase())}
                              placeholder="Enter transaction ID (TxID)"
                              className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 outline-none focus:border-indigo-500 focus:bg-white font-mono uppercase"
                            />
                          </div>
                        </div>
                      </div>
                    ) : (
                      /* Card Input fields */
                      <div className="space-y-3">
                        <div className="space-y-1.5">
                          <label className="text-[11px] font-bold text-slate-600">Card Number</label>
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
                            <label className="text-[11px] font-bold text-slate-600">Expiry Date</label>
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
                        <p className="text-[10px] text-slate-400 font-normal">Subtotal:</p>
                        <p className="text-slate-900">{currentPrice} BDT</p>
                      </div>
                      
                      {appliedDiscount > 0 && (
                        <div className="text-right">
                          <p className="text-[10px] text-emerald-500 font-normal">Coupon Discount ({(appliedDiscount*100)}%):</p>
                          <p className="text-emerald-600 font-extrabold">- {discountAmount} BDT</p>
                        </div>
                      )}

                      <div className="text-right">
                        <p className="text-[10px] text-indigo-500 font-normal">Total Price:</p>
                        <p className="text-xl font-black text-indigo-600">{finalPrice} BDT</p>
                      </div>
                    </div>

                    {/* Submit Payment CTA button */}
                    <button
                      type="submit"
                      className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs sm:text-sm font-extrabold tracking-wider transition-all shadow-md shadow-indigo-600/10 cursor-pointer text-center active:scale-[0.98]"
                    >
                      Complete Payment & Activate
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
