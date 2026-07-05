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
      setRefineError("Please enter your prompt idea or a draft prompt first.");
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
      setRefineError(err.message || "Failed to get response from AI service. Please try again.");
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
      alert("Please fill in all required fields.");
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
        labelBangla: `Enter your ${cleanName}`,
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
          labelBangla: `Enter your ${cleanName}`,
          labelEnglish: cleanName,
          placeholderText: `custom value`,
          defaultValue: `custom value`,
        });
      });
    }

    const newPrompt: PromptItem = {
      id: Date.now(), // Unique ID
      title: `${title} (Custom)`,
      shortTitleBangla: title,
      shortTitleEnglish: "Custom Prompt",
      description,
      category,
      englishPrompt,
      placeholders: parsedPlaceholders.length > 0 ? parsedPlaceholders : [
        {
          key: "[Your Goal]",
          labelBangla: "Enter your Goal",
          labelEnglish: "Your Goal",
          placeholderText: "e.g., learning React",
          defaultValue: "learning React"
        }
      ],
      quickTipsBangla: ["Custom user-created prompt."],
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
              Do you have your own prompt?
            </h4>
            <p className="text-xs text-slate-500 leading-normal mt-1">
              Build your own personalized prompt library by adding custom prompts here.
            </p>
          </div>
          <button
            onClick={() => setIsOpen(true)}
            className="px-4 py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-600 rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add New Prompt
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
              New Custom Prompt Form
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
                <span className="text-xs font-bold text-indigo-950">AI Prompt Maker & Refiner</span>
              </div>
              <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full font-bold">Powered by Gemini</span>
            </div>
            
            <p className="text-[11px] text-indigo-900 leading-normal">
              Enter your prompt idea briefly or write a rough draft below to refine it using AI. The AI will automatically build a high-quality prompt, English title, and description!
            </p>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={aiIdea}
                onChange={(e) => setAiIdea(e.target.value)}
                placeholder="e.g., 'A coding helper prompt that reviews React code for bugs'"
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
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5" />
                    Generate with AI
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
                    <Check className="w-3.5 h-3.5" /> AI Draft Ready!
                  </span>
                  <button
                    type="button"
                    onClick={applyRefinedPrompt}
                    className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold transition-all cursor-pointer shadow-xs flex items-center gap-1"
                  >
                    <span>Apply to Form</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                <div className="space-y-2 text-[11px] leading-relaxed">
                  <div>
                    <span className="font-bold text-slate-700 block">Title:</span>
                    <span className="text-slate-600 bg-slate-50 px-2 py-0.5 rounded block mt-0.5 font-medium">{refinedResult.title}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block">Short Description:</span>
                    <span className="text-slate-600 bg-slate-50 px-2 py-0.5 rounded block mt-0.5">{refinedResult.description}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700 block">English Prompt Body:</span>
                    <pre className="text-[10px] font-mono bg-slate-50 p-2 rounded-lg text-slate-600 whitespace-pre-wrap mt-0.5 max-h-36 overflow-y-auto border border-slate-100">
                      {refinedResult.englishPrompt}
                    </pre>
                  </div>
                  {refinedResult.placeholders && (
                    <div>
                      <span className="font-bold text-slate-700 block">Parameters:</span>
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
              <label className="block text-xs font-bold text-slate-600">Prompt Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Objective Review & Judgment"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all"
              />
            </div>

            {/* Category selection */}
            <div className="space-y-1">
              <label className="block text-xs font-bold text-slate-600">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all"
              >
                <option value="fundamental-logic">1. Fundamental & Logical Analysis</option>
                <option value="decision-risk">2. Decision Making & Risk Assessment</option>
                <option value="problem-innovation">3. Problem Solving & Innovation</option>
                <option value="debate-perspectives">4. Debate & Alternative Perspectives</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-600">Short Description / Introduction</label>
            <textarea
              required
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe briefly what this prompt helps you analyze or accomplish..."
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all resize-none"
            />
          </div>

          {/* English Prompt */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-600">English Prompt Body</label>
            <textarea
              required
              rows={3}
              value={englishPrompt}
              onChange={(e) => setEnglishPrompt(e.target.value)}
              placeholder="e.g., Act as a critique. Evaluate my plan for [Your Goal]..."
              className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 font-mono outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-100 transition-all resize-y"
            />
            <p className="text-[10px] text-slate-400 leading-normal">
              💡 Tip: Wrap dynamic input variables in brackets like <b>[Your Goal]</b>. This will automatically generate dynamic inputs for them!
            </p>
          </div>

          {/* Placeholders helper */}
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-600">
              Parameters (separated with commas, optional)
            </label>
            <input
              type="text"
              value={placeholdersInput}
              onChange={(e) => setPlaceholdersInput(e.target.value)}
              placeholder="e.g., [Your Goal], [Your Problem]"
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
              Cancel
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
                  Successfully Added!
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  Save Prompt
                </>
              )}
            </button>
          </div>
        </motion.form>
      )}
    </div>
  );
}
