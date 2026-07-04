/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { PromptItem, Placeholder } from "../types";
import { X, Copy, Check, Info, AlertTriangle, ArrowRight, BookOpen, Lightbulb, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PromptModalProps {
  prompt: PromptItem | null;
  onClose: () => void;
  onToggleFavorite: (id: number) => void;
  isFavorite: boolean;
}

export default function PromptModal({
  prompt,
  onClose,
  onToggleFavorite,
  isFavorite,
}: PromptModalProps) {
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  // Initialize form values with defaults when prompt changes
  useEffect(() => {
    if (prompt) {
      const initialValues: Record<string, string> = {};
      prompt.placeholders.forEach((p) => {
        initialValues[p.key] = p.defaultValue;
      });
      setFormValues(initialValues);
      setCopied(false);
    }
  }, [prompt]);

  if (!prompt) return null;

  // Generate final prompt text
  const getFinalPromptText = () => {
    let text = prompt.englishPrompt;
    prompt.placeholders.forEach((p) => {
      const val = formValues[p.key] || p.defaultValue;
      text = text.replace(p.key, val);
    });
    return text;
  };

  // Render prompt with highlighted variable spots
  const renderHighlightedPromptText = () => {
    let elements: React.ReactNode[] = [];
    let text = prompt.englishPrompt;

    // A simple regex approach to find placeholders and replace with styled spans
    let parts = [text];
    prompt.placeholders.forEach((p) => {
      const newParts: string[] = [];
      parts.forEach((part) => {
        if (typeof part === "string") {
          const subparts = part.split(p.key);
          for (let i = 0; i < subparts.length; i++) {
            newParts.push(subparts[i]);
            if (i < subparts.length - 1) {
              // Push placeholder key as marker
              newParts.push(p.key as any);
            }
          }
        } else {
          newParts.push(part);
        }
      });
      parts = newParts;
    });

    parts.forEach((part, index) => {
      if (typeof part === "string" && part.startsWith("[") && part.endsWith("]")) {
        const key = part;
        const val = formValues[key] || "_________";
        elements.push(
          <span
            key={index}
            className="px-2 py-0.5 mx-1 font-mono text-xs font-bold bg-amber-50 text-amber-700 rounded border border-amber-200 inline-block animate-pulse"
          >
            {val}
          </span>
        );
      } else {
        elements.push(<span key={index}>{part}</span>);
      }
    });

    return <div className="leading-relaxed whitespace-pre-wrap">{elements}</div>;
  };

  const handleCopy = () => {
    const text = getFinalPromptText();
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleInputChange = (key: string, value: string) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs overflow-y-auto">
        {/* Backdrop clickable */}
        <div className="absolute inset-0" onClick={onClose} />

        {/* Modal content panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: "spring", duration: 0.4 }}
          className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-100 flex flex-col max-h-[90vh] z-10 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
            <div className="flex items-center gap-3">
              <span className="flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-100 text-sm font-mono font-bold text-indigo-600">
                {prompt.id}
              </span>
              <div>
                <h2 id={`modal-title-${prompt.id}`} className="text-lg font-bold text-slate-800 leading-tight">
                  {prompt.shortTitleBangla}
                </h2>
                <p className="text-xs text-slate-400 font-mono">{prompt.shortTitleEnglish}</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => onToggleFavorite(prompt.id)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                  isFavorite
                    ? "bg-rose-50 text-rose-600 border-rose-100"
                    : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
                }`}
              >
                <svg
                  className={`w-3.5 h-3.5 ${isFavorite ? "fill-rose-500 text-rose-500" : "text-slate-400"}`}
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                {isFavorite ? "ফেভারিট করা আছে" : "ফেভারিট করুন"}
              </button>

              <button
                onClick={onClose}
                className="p-2 rounded-xl text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
                aria-label="বন্ধ করুন"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Modal Body (Scrollable) */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Overview / Banner Card */}
            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5">
              <h3 className="text-md font-bold text-slate-800 mb-2 flex items-center gap-2">
                <Info className="w-4.5 h-4.5 text-indigo-500 shrink-0" />
                কগনিটিভ টুলের পরিচয় ও উদ্দেশ্য
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {prompt.description}
              </p>
            </div>

            {/* Main Grid: Form Inputs and Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Form Customization */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-2 mb-1">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    প্যারামিটার পরিবর্তন করুন
                  </span>
                </div>

                {prompt.placeholders.map((placeholder) => (
                  <div key={placeholder.key} className="space-y-1.5">
                    <label className="block text-sm font-semibold text-slate-700">
                      {placeholder.labelBangla}
                    </label>
                    <input
                      type="text"
                      id={`input-${placeholder.key}`}
                      value={formValues[placeholder.key] || ""}
                      onChange={(e) => handleInputChange(placeholder.key, e.target.value)}
                      placeholder={placeholder.defaultValue}
                      className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white shadow-xs focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
                    />
                    <div className="flex items-center gap-1 text-slate-400 text-xs pl-1">
                      <span className="font-medium text-[10px] bg-slate-100 text-slate-500 px-1 rounded">
                        Default
                      </span>
                      <span className="italic truncate max-w-[200px]" title={placeholder.defaultValue}>
                        {placeholder.defaultValue}
                      </span>
                    </div>
                  </div>
                ))}

                {/* Quick tips list */}
                {prompt.quickTipsBangla && prompt.quickTipsBangla.length > 0 && (
                  <div className="bg-amber-50/50 border border-amber-100/50 rounded-2xl p-4 text-xs text-amber-900 space-y-2">
                    <div className="flex items-center gap-1.5 font-bold text-amber-800">
                      <HelpCircle className="w-4 h-4 text-amber-600 shrink-0" />
                      কার্যকর ব্যবহারের টিপস:
                    </div>
                    <ul className="list-disc list-inside space-y-1 pl-1 text-amber-900/80 leading-relaxed">
                      {prompt.quickTipsBangla.map((tip, idx) => (
                        <li key={idx} className="marker:text-amber-500">{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Right Column: English Prompt Preview */}
              <div className="lg:col-span-7 flex flex-col space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-indigo-500" />
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                      প্রম্পটের লাইভ ইংলিশ ভিউ (AI-তে ব্যবহারের জন্য)
                    </span>
                  </div>

                  <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-100">
                    ইংরেজি প্রম্পট রেডি
                  </span>
                </div>

                {/* Live Prompt Box */}
                <div className="flex-1 bg-slate-900 text-slate-100 rounded-2xl p-5 border border-slate-800 font-mono text-sm leading-relaxed relative flex flex-col justify-between shadow-inner min-h-[220px]">
                  {renderHighlightedPromptText()}

                  <div className="flex items-center justify-between mt-6 pt-3 border-t border-slate-800">
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-slate-500" />
                      উপরে আপনার পরিবর্তন লাইভ দেখা যাচ্ছে
                    </span>

                    <button
                      onClick={handleCopy}
                      className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl shadow-md transition-all ${
                        copied
                          ? "bg-emerald-600 text-white hover:bg-emerald-700"
                          : "bg-indigo-600 text-white hover:bg-indigo-700"
                      }`}
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 animate-bounce" />
                          কপি করা হয়েছে!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4" />
                          প্রম্পট কপি করুন
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* How to paste instructions */}
                <div className="bg-indigo-50/50 border border-indigo-100/50 rounded-2xl p-4 text-xs text-indigo-950 flex gap-2.5 items-start">
                  <span className="flex items-center justify-center w-5 h-5 rounded-full bg-indigo-100 font-bold text-indigo-700 shrink-0 text-[10px]">
                    💡
                  </span>
                  <div>
                    <h4 className="font-bold text-indigo-900 mb-0.5">পরবর্তী ধাপ কী?</h4>
                    <p className="leading-relaxed text-indigo-900/80">
                      উপরের <b>"প্রম্পট কপি করুন"</b> বাটনে ক্লিক করুন। তারপর এটি <b>ChatGPT</b>, <b>Gemini</b>, অথবা আপনার পছন্দের যেকোনো এআই চ্যাটবক্সে পেস্ট করে রান করুন। এটি এআই-কে একজন দক্ষ ক্রিটিক্যাল পার্টনারে রূপান্তরিত করবে!
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
