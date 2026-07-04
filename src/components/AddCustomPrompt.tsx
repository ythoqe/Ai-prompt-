/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { PromptItem, Placeholder } from "../types";
import { Plus, X, Sparkles, Check, Info, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AddCustomPromptProps {
  onAdd: (prompt: PromptItem) => void;
}

export default function AddCustomPrompt({ onAdd }: AddCustomPromptProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [englishPrompt, setEnglishPrompt] = useState("");
  const [category, setCategory] = useState("fundamental-logic");
  const [placeholdersInput, setPlaceholdersInput] = useState("");
  const [success, setSuccess] = useState(false);

  // AI Prompt Refiner States
  const [aiIdea, setAiIdea] = useState("");
  const [isRefining, setIsRefining] = useState(false);
  const [refineError, setRefineError] = useState("");
  const [refinedResult, setRefinedResult] = useState<{
    title: string;
    description: string;
    englishPrompt: string;
    placeholders: string;
  } | null>(null);

  const handleRefine = async () => {
    if (!aiIdea.trim() && !englishPrompt.trim()) {
      setRefineError("দয়া করে আপনার প্রম্পটের আইডিয়া অথবা একটি খসড়া প্রম্পট লিখুন।");
      return;
    }

    setIsRefining(true);
    setRefineError("");
    setRefinedResult(null);

    try {
      const res = await fetch("/api/refine-prompt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idea: aiIdea,
          currentPrompt: englishPrompt,
        }),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.error || "Gemini processing failed.");
      }

      const data = await res.json();
      setRefinedResult(data);
    } catch (err: any) {
      console.error(err);
      setRefineError(err.message || "এআই সার্ভিস থেকে রেসপন্স পেতে সমস্যা হয়েছে। দয়া করে আবার চেষ্টা করুন।");
    } finally {
      setIsRefining(false);
    }
  };

  const applyRefinedPrompt = () => {
    if (!refinedResult) return;
    setTitle(refinedResult.title);
    setDescription(refinedResult.description);
    setEnglishPrompt(refinedResult.englishPrompt);
    setPlaceholdersInput(refinedResult.placeholders);
    setRefinedResult(null);
    setAiIdea("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !englishPrompt) {
      alert("দয়া করে প্রয়োজনীয় ফিল্ডগুলো পূরণ করুন।");
      return;
    }

    // Parse placeholders. Example format: "[Your Goal], [Your Problem]"
    const placeholderKeys = placeholdersInput
      .split(",")
      .map((p) => p.trim())
      .filter((p) => p.length > 0 && p.startsWith("[") && p.endsWith("]"));

    const parsedPlaceholders: Placeholder[] = placeholderKeys.map((key) => {
      // Clean brackets for label
      const cleanName = key.replace("[", "").replace("]", "");
      return {
        key,
        labelBangla: `আপনার ${cleanName} লিখুন`,
        labelEnglish: cleanName,
        placeholderText: `e.g., custom value`,
        defaultValue: `custom value`,
      };
    });

    // If no placeholders parsed but we see bracketed terms in the prompt, let's extract them!
    const regex = /\[[a-zA-Z0-9\s_,-]+\]/g;
    const matches = englishPrompt.match(regex);
    if (parsedPlaceholders.length === 0 && matches) {
      const uniqueMatches = Array.from(new Set(matches)) as string[];
      uniqueMatches.forEach((match) => {
        const cleanName = match.replace("[", "").replace("]", "");
        parsedPlaceholders.push({
          key: match,
          labelBangla: `আপনার ${cleanName} লিখুন`,
          labelEnglish: cleanName,
          placeholderText: `custom value`,
          defaultValue: `custom value`,
        });
      });
    }

    const newPrompt: PromptItem = {
      id: Date.now(), // Unique ID
      title: `${title} (কাস্টম)`,
      shortTitleBangla: title,
      shortTitleEnglish: "Custom Prompt",
      description,
      category,
      englishPrompt,
      placeholders: parsedPlaceholders.length > 0 ? parsedPlaceholders : [
        {
          key: "[Your Goal]",
          labelBangla: "আপনার লক্ষ্যটি লিখুন",
          labelEnglish: "Your Goal",
          placeholderText: "যেমন: learning React",
          defaultValue: "learning React"
        }
      ],
      quickTipsBangla: ["ব্যবহারকারীর তৈরি করা নিজস্ব কাস্টম প্রম্পট।"],
    };

    onAdd(newPrompt);
    setSuccess(true);

    // Reset Form
    setTitle("");
    setDescription("");
    setEnglishPrompt("");
    setCategory("fundamental-logic");
    setPlaceholdersInput("");

    setTimeout(() => {
      setSuccess(false);
      setIsOpen(false);
    }, 1500);
  };

  return (
    <div className="bg-white rounded-2xl border border-dashed border-slate-200 p-5 shadow-xs hover:border-slate-300 transition-all">
      {!isOpen ? (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5 justify-center sm:justify-start">
              <Sparkles className="w-4 h-4 text-amber-500" />
              আপনার কোনো নিজস্ব প্রম্পট আছে?
            </h4>
            <p className="text-xs text-slate-500 leading-normal mt-1">
              ইউজার থেকে নতুন প্রম্পট ও কন্টেন্ট এখানে যুক্ত করে আপনার নিজস্ব লাইব্রেরি গড়ে তুলুন।
            </p>
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            নতুন প্রম্পট যোগ করুন
          </button>
        </div>
      ) : (
        <motion.form
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          onSubmit={handleSubmit}
          className="space-y-4"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h4 className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-indigo-500 animate-spin" />
              নতুন কাস্টম প্রম্পট ফর্ম
            </h4>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-all"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* AI Drafting Assistant Widget */}
          <div className="bg-gradient-to-r from-indigo-50/50 to-violet-50/50 rounded-2xl p-4 border border-indigo-100/50 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600 animate-pulse" />
                <span className="text-xs font-bold text-indigo-950">এআই প্রম্পট মেকার ও রিফাইনার</span>
              </div>
              <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-bold">Powered by Gemini 3.5</span>
            </div>
            
            <p className="text-[11px] text-indigo-900 leading-normal">
              আপনার প্রম্পটের আইডিয়াটি সংক্ষেপে লিখুন বা নিচে খসড়া লিখে এআই দিয়ে রিফাইন করে নিন। এআই স্বয়ংক্রিয়ভাবে একটি চমৎকার প্রফেশনাল প্রম্পট, বাংলা শিরোনাম ও বিবরণ তৈরি করে দেবে!
            </p>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={aiIdea}
                onChange={(e) => setAiIdea(e.target.value)}
                placeholder="যেমন: 'একটি কোডিং হেল্পার প্রম্পট যা রিঅ্যাক্ট কোড রিভিউ করবে'"
                className="flex-1 px-3 py-2 text-xs rounded-xl border border-indigo-100 bg-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all placeholder:text-slate-400"
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleRefine();
                  }
                }}
              />
              <button
                type="button"
                disabled={isRefining}
                onClick={handleRefine}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shrink-0 transition-colors cursor-pointer flex items-center justify-center gap-1.5 disabled:opacity-70"
              >
                {isRefining ? (
                  <>
                    <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    তৈরি হচ্ছে...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    জেনারেট করুন
                  </>
                )}
              </button>
            </div>

            {refineError && (
              <p className="text-[10px] text-rose-600 font-medium flex items-center gap-1">
                <Info className="w-3.5 h-3.5 shrink-0" /> {refineError}
              </p>
            )}

            {/* AI Result Preview Card */}
            {refinedResult && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl border border-indigo-100 p-3.5 space-y-2.5 shadow-xs"
              >
                <div className="flex items-center justify-between border-b border-indigo-50 pb-2">
                  <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                    <Check className="w-3.5 h-3.5" /> এআই এর প্রস্তাবিত ড্রাফট তৈরি!
                  </span>
                  <button
                    type="button"
                    onClick={applyRefinedPrompt}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold transition-all cursor-pointer shadow-xs flex items-center gap-1"
                  >
                    <span>ফর্মে বসান (Apply to Form)</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="space-y-2 text-[11px] leading-relaxed">
                  <div>
                    <span className="font-bold text-slate-700 block">শিরোনাম:</span>
                    <span className="text-slate-600 bg-slate-50 px-2 py-0.5 rounded block mt-0.5 font-medium">{refinedResult.title}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block">ছোট বিবরণ:</span>
                    <span className="text-slate-600 bg-slate-50 px-2 py-0.5 rounded block mt-0.5">{refinedResult.description}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block">ইংলিশ প্রম্পট বডি:</span>
                    <pre className="text-[10px] font-mono bg-slate-50 p-2 rounded-lg text-slate-600 whitespace-pre-wrap mt-0.5 max-h-36 overflow-y-auto border border-slate-100">
                      {refinedResult.englishPrompt}
                    </pre>
                  </div>
                  {refinedResult.placeholders && (
                    <div>
                      <span className="font-bold text-slate-700 block">প্যারামিটারসমূহ:</span>
                      <span className="text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded font-mono inline-block mt-0.5">{refinedResult.placeholders}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Title */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-600">প্রম্পট শিরোনাম (বাংলা)</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="যেমন: অবজেক্টিভ রিভিউ ও জাজমেন্ট"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all"
              />
            </div>

            {/* Category selection */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-600">ক্যাটাগরি</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all"
              >
                <option value="fundamental-logic">১. মৌলিক ও যৌক্তিক বিশ্লেষণ</option>
                <option value="decision-risk">২. সিদ্ধান্ত গ্রহণ ও ঝুঁকি মূল্যায়ন</option>
                <option value="problem-innovation">৩. সমস্যা সমাধান ও উদ্ভাবন</option>
                <option value="debate-perspectives">৪. বিতর্ক ও বিকল্প দৃষ্টিকোণ</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-600">ছোট পরিচিতি/বর্ণনা (বাংলা)</label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="এই প্রম্পটটি কী বিষয়ে বিশ্লেষণ করতে এআই-কে সাহায্য করে তা সংক্ষেপে লিখুন..."
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all resize-none"
            />
          </div>

          {/* English Prompt */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-600">ইংলিশ প্রম্পট বডি</label>
            <textarea
              required
              rows={3}
              value={englishPrompt}
              onChange={(e) => setEnglishPrompt(e.target.value)}
              placeholder="যেমন: Act as a critique. Evaluate my plan for [Your Goal]..."
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 font-mono outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all resize-y"
            />
            <p className="text-[10px] text-slate-400 leading-normal">
              💡 টিপস: প্রম্পটের মধ্যে পরিবর্তনশীল শব্দগুলো থার্ড ব্র্যাকেট <b>[Your Goal]</b> এভাবে রাখুন। এটি স্বয়ংক্রিয়ভাবে ইনপুট বক্স তৈরি করবে!
            </p>
          </div>

          {/* Placeholders helper */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-600">
              প্যারামিটারসমূহ (কমা দিয়ে আলাদা করে লিখুন, অপশনাল)
            </label>
            <input
              type="text"
              value={placeholdersInput}
              onChange={(e) => setPlaceholdersInput(e.target.value)}
              placeholder="যেমন: [Your Goal], [Your Problem]"
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all"
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-50">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="px-3.5 py-2 text-xs font-bold text-slate-500 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer"
            >
              বাতিল
            </button>
            <button
              type="submit"
              disabled={success}
              className={`px-4 py-2 text-xs font-bold text-white rounded-xl transition-all flex items-center gap-1.5 cursor-pointer ${
                success ? "bg-emerald-600" : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {success ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  সফলভাবে যুক্ত হয়েছে!
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  সংরক্ষণ করুন
                </>
              )}
            </button>
          </div>
        </motion.form>
      )}
    </div>
  );
}
