import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { ShieldAlert, LogOut, HelpCircle, AlertOctagon } from "lucide-react";
import { motion } from "motion/react";

interface SuspensionScreenProps {
  reason: string;
  userEmail?: string;
  onLogout: () => void;
}

export default function SuspensionScreen({ reason, userEmail, onLogout }: SuspensionScreenProps) {
  const handleLogout = async () => {
    try {
      await signOut(auth);
      onLogout();
    } catch (e) {
      console.error("Sign out failed", e);
    }
  };

  const getFriendlyReason = (rawReason: string) => {
    switch (rawReason) {
      case "disposable_email_detected":
        return "টেম্প মেইল (Disposable/Temporary Email) ব্যবহার করা হয়েছে।";
      case "automation_tool_webdriver_detected":
        return "অননুমোদিত অটোমেশন টুল অথবা ব্রাউজার কন্ট্রোলার সনাক্ত করা হয়েছে।";
      case "high_entropy_bot_pattern":
        return "স্বয়ংক্রিয় বট-লাইক (Automated Bot Pattern) অ্যাকাউন্ট তৈরি সনাক্ত করা হয়েছে।";
      default:
        return "নিরাপত্তা নীতি অমান্য অথবা অননুমোদিত ব্যবহারের কারণে অ্যাকাউন্ট ব্লক করা হয়েছে।";
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex items-center justify-center p-4 antialiased">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black -z-10" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-lg bg-slate-800/80 border border-rose-500/30 rounded-2xl p-8 space-y-6 text-center shadow-2xl shadow-rose-950/20 backdrop-blur-md relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rose-500 via-amber-500 to-rose-600" />

        <div className="flex justify-center">
          <div className="w-16 h-16 bg-rose-500/10 rounded-full flex items-center justify-center border border-rose-500/20 text-rose-500 animate-pulse">
            <AlertOctagon className="w-10 h-10" />
          </div>
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-black text-rose-500 tracking-tight">আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত (Suspended) করা হয়েছে!</h1>
          {userEmail && (
            <p className="text-xs text-slate-400 font-mono tracking-wider bg-slate-900/50 py-1.5 px-3 rounded-md inline-block">
              Email: {userEmail}
            </p>
          )}
        </div>

        <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-700/50 text-left space-y-3">
          <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
            <ShieldAlert className="w-4 h-4" />
            স্থগিতকরণের কারণ (Suspension Reason)
          </div>
          <p className="text-sm font-medium text-slate-300 leading-relaxed">
            {getFriendlyReason(reason)}
          </p>
          <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800">
            আমাদের সিকিউরিটি সিস্টেমে অননুমোদিত ডোমেন, টেম্প-ইমেইল অথবা ব্রাউজার অটোমেশন টুলের উপস্থিতি সনাক্ত হওয়ার সাথে সাথেই অ্যাকাউন্টটি বাতিল এবং স্থগিত করা হয়।
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <button
            onClick={handleLogout}
            className="flex-1 py-3 px-4 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-sm font-semibold tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-rose-950/30"
          >
            <LogOut className="w-4 h-4" />
            লগআউট করে নতুন অ্যাকাউন্টে লগইন করুন
          </button>
        </div>

        <div className="text-[11px] text-slate-500 flex items-center justify-center gap-1">
          <HelpCircle className="w-3.5 h-3.5" />
          যদি মনে করেন এটি একটি ভুল, তবে অনুগ্রহ করে এডমিনের সাথে যোগাযোগ করুন।
        </div>
      </motion.div>
    </div>
  );
}
