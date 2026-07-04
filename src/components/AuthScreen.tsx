import React, { useState } from "react";
import { auth, db } from "../firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  FacebookAuthProvider,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { isSuspiciousSignup } from "../dbService";
import { Mail, Lock, User, LogIn, UserPlus, ShieldAlert, Sparkles, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";

interface AuthScreenProps {
  onAuthSuccess: () => void;
}

export default function AuthScreen({ onAuthSuccess }: AuthScreenProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleGoogleLogin = async () => {
    try {
      setError("");
      setLoading(true);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const loggedUser = result.user;

      if (loggedUser.email) {
        const suspensionCheck = isSuspiciousSignup(loggedUser.email);
        const userDocId = loggedUser.email.replace(/[^a-zA-Z0-9]/g, "_");

        await setDoc(
          doc(db, "users", userDocId),
          {
            email: loggedUser.email,
            displayName: loggedUser.displayName || "Google User",
            photoURL: loggedUser.photoURL || "",
            isSuspended: suspensionCheck.suspicious,
            suspensionReason: suspensionCheck.reason || "",
            lastSyncedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      }
      onAuthSuccess();
    } catch (err: any) {
      console.error("Google login failed", err);
      if (err.code === "auth/popup-closed-by-user") {
        setError("সাইন-আপ পপআপটি বন্ধ করা হয়েছে। পুনরায় চেষ্টা করুন।");
      } else {
        setError("গুগল সাইন-ইন ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleFacebookLogin = async () => {
    try {
      setError("");
      setLoading(true);
      const provider = new FacebookAuthProvider();
      const result = await signInWithPopup(auth, provider);
      const loggedUser = result.user;

      if (loggedUser.email) {
        const suspensionCheck = isSuspiciousSignup(loggedUser.email);
        const userDocId = loggedUser.email.replace(/[^a-zA-Z0-9]/g, "_");

        await setDoc(
          doc(db, "users", userDocId),
          {
            email: loggedUser.email,
            displayName: loggedUser.displayName || "Facebook User",
            photoURL: loggedUser.photoURL || "",
            isSuspended: suspensionCheck.suspicious,
            suspensionReason: suspensionCheck.reason || "",
            lastSyncedAt: new Date().toISOString(),
          },
          { merge: true }
        );
      }
      onAuthSuccess();
    } catch (err: any) {
      console.error("Facebook login failed", err);
      if (err.code === "auth/popup-closed-by-user") {
        setError("সাইন-আপ পপআপটি বন্ধ করা হয়েছে। পুনরায় চেষ্টা করুন।");
      } else {
        setError("ফেসবুক সাইন-ইন ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("সবগুলো ঘর সঠিকভাবে পূরণ করুন!");
      return;
    }

    if (isSignUp) {
      if (!name) {
        setError("আপনার নাম লিখুন!");
        return;
      }
      if (password !== confirmPassword) {
        setError("পাসওয়ার্ড দুটি মেলেনি!");
        return;
      }
      if (password.length < 6) {
        setError("নিরাপত্তার স্বার্থে পাসওয়ার্ড কমপক্ষে ৬ অক্ষরের হতে হবে!");
        return;
      }

      // Check disposable/temp email immediately before creation
      const suspensionCheck = isSuspiciousSignup(email);
      if (suspensionCheck.suspicious) {
        setError("সতর্কতা: আপনার প্রদানকৃত ইমেইলটি সাময়িকভাবে নিষিদ্ধ (Disposable/Temp Mail)। এই ইমেইল দিয়ে অ্যাকাউন্ট তৈরি করলে তা সরাসরি সাসপেন্ড করা হবে।");
      }

      try {
        setLoading(true);
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const newUser = userCredential.user;

        // Recheck with final registered user values
        const finalCheck = isSuspiciousSignup(newUser.email || email);
        const userDocId = (newUser.email || email).replace(/[^a-zA-Z0-9]/g, "_");

        // Save new user profile in Firestore with suspension flags if matching temp patterns
        await setDoc(doc(db, "users", userDocId), {
          email: newUser.email || email,
          displayName: name,
          subscriptionTier: "Free",
          favorites: [],
          customPrompts: [],
          accessedPromptIds: [],
          isSuspended: finalCheck.suspicious,
          suspensionReason: finalCheck.reason || "",
          lastSyncedAt: new Date().toISOString(),
        });

        onAuthSuccess();
      } catch (err: any) {
        console.error("Sign up error:", err);
        if (err.code === "auth/email-already-in-use") {
          setError("এই ইমেইলটি ইতিমধ্যে ব্যবহৃত হচ্ছে!");
        } else if (err.code === "auth/invalid-email") {
          setError("অনুগ্রহ করে একটি সঠিক ইমেইল ঠিকানা দিন!");
        } else {
          setError(err.message || "সাইন আপ করতে ব্যর্থ হয়েছে। পুনরায় চেষ্টা করুন।");
        }
      } finally {
        setLoading(false);
      }
    } else {
      // Sign In mode
      try {
        setLoading(true);
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const loggedUser = userCredential.user;

        // Check if user is trying to log in using a newly acquired temp mail domain
        const finalCheck = isSuspiciousSignup(loggedUser.email || email);
        if (finalCheck.suspicious) {
          const userDocId = (loggedUser.email || email).replace(/[^a-zA-Z0-9]/g, "_");
          await setDoc(
            doc(db, "users", userDocId),
            {
              isSuspended: true,
              suspensionReason: finalCheck.reason,
            },
            { merge: true }
          );
        }

        onAuthSuccess();
      } catch (err: any) {
        console.error("Sign in error:", err);
        if (err.code === "auth/user-not-found" || err.code === "auth/wrong-password" || err.code === "auth/invalid-credential") {
          setError("ভুল ইমেইল অথবা পাসওয়ার্ড দিয়েছেন!");
        } else {
          setError("লগইন ব্যর্থ হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।");
        }
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 antialiased">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100 via-slate-50 to-slate-100 -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200/80 p-8 space-y-6 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-indigo-500 to-indigo-600" />

        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex w-12 h-12 bg-indigo-600 rounded-xl items-center justify-center text-white font-extrabold text-2xl select-none shadow-md shadow-indigo-600/20">
            Σ
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">ক্রিটিক্যাল থিংকিং হাব</h2>
          <p className="text-xs text-slate-500 font-medium">
            {isSignUp ? "নতুন অ্যাকাউন্ট তৈরি করুন" : "আপনার অ্যাকাউন্টে লগইন করুন"}
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            className="p-3 bg-rose-50 border border-rose-100 rounded-lg text-xs text-rose-600 flex items-start gap-2"
          >
            <AlertTriangle className="w-4 h-4 shrink-0 text-rose-500 mt-0.5" />
            <span className="font-medium leading-relaxed">{error}</span>
          </motion.div>
        )}

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 block">আপনার নাম</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="যেমন: আবরার রহমান"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50/50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 block">ইমেইল এড্রেস</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-400">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                placeholder="example@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50/50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                required
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-600 block">পাসওয়ার্ড</label>
            <div className="relative">
              <span className="absolute left-3 top-2.5 text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                placeholder="••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50/50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                required
              />
            </div>
          </div>

          {isSignUp && (
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600 block">পাসওয়ার্ড নিশ্চিত করুন</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-slate-400">
                  <Lock className="w-4 h-4" />
                </span>
                <input
                  type="password"
                  placeholder="••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50/50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors"
                  required
                />
              </div>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-semibold tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm disabled:opacity-55 active:scale-[0.98]"
          >
            {loading ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : isSignUp ? (
              <>
                <UserPlus className="w-4 h-4" />
                সাইন আপ করুন
              </>
            ) : (
              <>
                <LogIn className="w-4 h-4" />
                লগইন করুন
              </>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-4">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-slate-200" />
          </div>
          <div className="relative flex justify-center text-xs text-slate-400 uppercase">
            <span className="bg-white px-2 font-semibold">অথবা সোশ্যাল সাইন-আপ</span>
          </div>
        </div>

        {/* Social Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="py-2.5 px-4 border border-slate-200 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <svg className="w-4 h-4 text-rose-500" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.24 10.285V13.4h6.887c-.275 1.565-1.88 4.604-6.887 4.604-4.33 0-7.866-3.577-7.866-8s3.536-8 7.866-8c2.46 0 4.105 1.025 5.047 1.926l2.427-2.334C17.955 2.192 15.34 1 12.24 1 6.033 1 1 6.033 1 12.24s5.033 11.24 11.24 11.24c6.478 0 10.793-4.537 10.793-10.986 0-.743-.08-1.3-.176-1.859H12.24z" />
            </svg>
            Google
          </button>
          <button
            onClick={handleFacebookLogin}
            disabled={loading}
            className="py-2.5 px-4 border border-slate-200 rounded-lg text-xs font-semibold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <svg className="w-4 h-4 text-blue-600" viewBox="0 0 24 24" fill="currentColor">
              <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.8c4.56-.93 8-4.96 8-9.8z" />
            </svg>
            Facebook
          </button>
        </div>

        {/* Toggle Mode */}
        <div className="text-center text-xs text-slate-500">
          {isSignUp ? (
            <p>
              ইতিমধ্যে অ্যাকাউন্ট আছে?{" "}
              <button
                onClick={() => {
                  setIsSignUp(false);
                  setError("");
                }}
                className="text-indigo-600 font-bold hover:underline cursor-pointer"
              >
                লগইন করুন
              </button>
            </p>
          ) : (
            <p>
              নতুন ব্যবহারকারী?{" "}
              <button
                onClick={() => {
                  setIsSignUp(true);
                  setError("");
                }}
                className="text-indigo-600 font-bold hover:underline cursor-pointer"
              >
                এখানে অ্যাকাউন্ট তৈরি করুন
              </button>
            </p>
          )}
        </div>

        {/* Security / Temp mail disclaimer */}
        <div className="pt-2 border-t border-slate-100 flex items-start gap-1.5 text-[10px] text-slate-400 leading-relaxed font-medium">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
          <p>
            টেম্প মেইল (Disposable email) অথবা অননুমোদিত থার্ড-পার্টি সাইন-আপ মেথড ব্যবহারের কারণে আপনার অ্যাকাউন্টটি যেকোনো সময় স্থায়ীভাবে স্থগিত করা হতে পারে।
          </p>
        </div>
      </motion.div>
    </div>
  );
}
