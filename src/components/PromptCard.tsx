/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { PromptItem } from "../types";
import { Copy, Check, Heart, ArrowRight, HelpCircle, Sparkles, Lock, Crown, Link as LinkIcon, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { CATEGORY_TYPES, extractUrlsAndLabels } from "../resourceUtils";

interface PromptCardProps {
  prompt: PromptItem;
  onSelect: (prompt: PromptItem) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
  isPremium?: boolean;
  isLocked?: boolean;
  onUnlockClick?: () => void;
  onAccess?: (id: number) => void;
  isAccessed?: boolean;
}

export default function PromptCard({
  prompt,
  onSelect,
  isFavorite,
  onToggleFavorite,
  isPremium = false,
  isLocked = false,
  onUnlockClick,
  onAccess,
  isAccessed = false,
}: PromptCardProps) {
  const [copied, setCopied] = useState(false);

  const getCategoryStyles = (category: string) => {
    switch (category) {
      case "fundamental-logic":
        return {
          bg: "bg-blue-50 text-blue-700 border-blue-100",
          dot: "bg-blue-500",
          label: "1. Logic & Analysis",
        };
      case "decision-risk":
        return {
          bg: "bg-rose-50 text-rose-700 border-rose-100",
          dot: "bg-rose-500",
          label: "2. Decision & Risk",
        };
      case "problem-innovation":
        return {
          bg: "bg-indigo-50 text-indigo-700 border-indigo-100",
          dot: "bg-indigo-500",
          label: "3. Problem & Innovation",
        };
      case "debate-perspectives":
        return {
          bg: "bg-amber-50 text-amber-700 border-amber-100",
          dot: "bg-amber-500",
          label: "4. Alternative Perspectives",
        };
      case "critical-life":
        return {
          bg: "bg-fuchsia-50 text-fuchsia-700 border-fuchsia-100",
          dot: "bg-fuchsia-500",
          label: "5. Life Prompts",
        };
      case "english-learning":
        return {
          bg: "bg-sky-50 text-sky-700 border-sky-100",
          dot: "bg-sky-500",
          label: "6. English Learning",
        };
      case "excel-mastery":
        return {
          bg: "bg-emerald-50 text-emerald-700 border-emerald-100",
          dot: "bg-emerald-500",
          label: "7. Excel Mastery",
        };
      case "home-income":
        return {
          bg: "bg-violet-50 text-violet-700 border-violet-100",
          dot: "bg-violet-500",
          label: "8. Work from Home",
        };
      case "marketing-seo":
        return {
          bg: "bg-pink-50 text-pink-700 border-pink-100",
          dot: "bg-pink-500",
          label: "9. Marketing & SEO",
        };
      case "ai-seo-tools":
        return {
          bg: "bg-teal-50 text-teal-700 border-teal-100",
          dot: "bg-teal-500",
          label: "10. Free AI-Driven SEO Tools",
        };
      case "tools-resume":
        return {
          bg: "bg-orange-50 text-orange-700 border-orange-100",
          dot: "bg-orange-500",
          label: "11. CV & Tools",
        };
      case "text-optimization":
        return {
          bg: "bg-teal-50 text-teal-700 border-teal-100",
          dot: "bg-teal-500",
          label: "12. Text Optimization",
        };
      case "canva-digital-products":
        return {
          bg: "bg-purple-50 text-purple-700 border-purple-100",
          dot: "bg-purple-500",
          label: "13. Canva & Digital Products",
        };
      case "image-generation":
        return {
          bg: "bg-amber-50 text-amber-700 border-amber-100",
          dot: "bg-amber-500",
          label: "14. Image Editing & Art",
        };
      case "social-media-growth":
        return {
          bg: "bg-rose-50 text-rose-700 border-rose-100",
          dot: "bg-rose-500",
          label: "15. Social Media Growth",
        };
      case "free-resources":
        return {
          bg: "bg-blue-50 text-blue-700 border-blue-100",
          dot: "bg-blue-500",
          label: "16. Free Drive Resources",
        };
      case "market-research":
        return {
          bg: "bg-indigo-50 text-indigo-700 border-indigo-100",
          dot: "bg-indigo-500",
          label: "17. McKinsey Market Research",
        };
      case "ai-alternatives":
        return {
          bg: "bg-emerald-50 text-emerald-700 border-emerald-100",
          dot: "bg-emerald-500",
          label: "18. Premium vs Free AI",
        };
      case "life-fitness":
        return {
          bg: "bg-sky-50 text-sky-700 border-sky-100",
          dot: "bg-sky-500",
          label: "19. Life & Fitness Coach",
        };
      case "grok-hustle":
        return {
          bg: "bg-amber-50 text-amber-700 border-amber-100",
          dot: "bg-amber-500",
          label: "20. Grok Side Hustle",
        };
      case "facebook-viral":
        return {
          bg: "bg-violet-50 text-violet-700 border-violet-100",
          dot: "bg-violet-500",
          label: "21. Facebook Viral Page",
        };
      case "alex-hormozi":
        return {
          bg: "bg-rose-50 text-rose-700 border-rose-100",
          dot: "bg-rose-500",
          label: "22. Alex Hormozi Offer",
        };
      case "ai-tools-list":
        return {
          bg: "bg-teal-50 text-teal-700 border-teal-100",
          dot: "bg-teal-500",
          label: "23. Useful AI Websites",
        };
      default:
        return {
          bg: "bg-slate-50 text-slate-700 border-slate-100",
          dot: "bg-slate-500",
          label: "Others",
        };
    }
  };

  const cat = getCategoryStyles(prompt.category);

  const handleCopyDefault = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isLocked) {
      if (onUnlockClick) onUnlockClick();
      return;
    }
    let text = prompt.englishPrompt;
    // Replace placeholders with their default values for a quick copy
    prompt.placeholders.forEach((p) => {
      text = text.replace(p.key, p.defaultValue);
    });

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);

    if (onAccess) {
      onAccess(prompt.id);
    }
  };

  const handleCardClick = () => {
    if (isLocked) {
      if (onUnlockClick) onUnlockClick();
    } else {
      if (onAccess) {
        onAccess(prompt.id);
      }
      onSelect(prompt);
    }
  };

  return (
    <motion.div
      layout
      id={`prompt-card-${prompt.id}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-2xl border p-6 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between group cursor-pointer ${
        isLocked 
          ? "border-amber-200 bg-gradient-to-b from-amber-50/10 to-transparent hover:border-amber-400" 
          : "border-slate-100 hover:border-slate-200"
      }`}
      onClick={handleCardClick}
    >
      <div>
        {/* Header (ID and Category) */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 text-xs font-mono font-bold text-slate-500">
              {prompt.id}
            </span>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-medium border flex items-center gap-1.5 ${cat.bg}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${cat.dot}`} />
              {cat.label}
            </span>
            {(() => {
              const catType = CATEGORY_TYPES[prompt.category] || "prompt";
              if (catType === "info") {
                return (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 border-slate-100 bg-amber-50 text-amber-700 border-amber-100">
                    📖 Info & Guide
                  </span>
                );
              } else if (catType === "links") {
                return (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 border-slate-100 bg-teal-50 text-teal-700 border-teal-100">
                    🔗 Useful Link
                  </span>
                );
              } else {
                return (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold border flex items-center gap-1 border-slate-100 bg-indigo-50 text-indigo-700 border-indigo-100">
                    💬 AI Prompt
                  </span>
                );
              }
            })()}
            {isPremium && (
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold flex items-center gap-1 border ${
                isLocked 
                  ? "bg-amber-100 text-amber-700 border-amber-200" 
                  : isAccessed
                    ? "bg-emerald-100 text-emerald-700 border-emerald-200"
                    : "bg-indigo-100 text-indigo-700 border-indigo-200"
              }`}>
                {isLocked ? (
                  <>
                    <Lock className="w-2.5 h-2.5" />
                    Locked (Limit Reached)
                  </>
                ) : isAccessed ? (
                  <>
                    <Sparkles className="w-2.5 h-2.5 text-emerald-600 animate-pulse" />
                    Trial Accessed
                  </>
                ) : (
                  <>
                    <Sparkles className="w-2.5 h-2.5 text-indigo-600 animate-pulse" />
                    Free Trial (Unlock)
                  </>
                )}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleCopyDefault}
              className={`p-2 rounded-lg transition-all duration-200 border transition-opacity duration-200 ${
                copied
                  ? "bg-emerald-50 text-emerald-500 border-emerald-100 opacity-100"
                  : "bg-slate-50 text-slate-400 border-slate-100 hover:bg-slate-100 hover:text-slate-600 hover:border-slate-200 opacity-0 group-hover/wrapper:opacity-100 group-hover:opacity-100"
              }`}
              title={isLocked ? "Click to unlock" : "Copy"}
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (isLocked) {
                  if (onUnlockClick) onUnlockClick();
                } else {
                  onToggleFavorite(prompt.id);
                }
              }}
              className={`p-2 rounded-lg transition-colors duration-200 ${
                isFavorite
                  ? "bg-rose-50 text-rose-500 hover:bg-rose-100"
                  : "bg-slate-50 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              }`}
              title={isFavorite ? "Remove from Favorites" : "Save as Favorite"}
            >
              <Heart className={`w-4 h-4 ${isFavorite ? "fill-rose-500" : ""}`} />
            </button>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-800 leading-snug group-hover:text-indigo-600 transition-colors mb-2">
          {prompt.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-slate-500 leading-relaxed mb-4 line-clamp-3">
          {prompt.description}
        </p>
      </div>

      <div>
        {/* Premium lock info block */}
        {isPremium && isLocked && (
          <div className="mb-4 text-xs font-semibold text-amber-800 bg-amber-50/50 border border-amber-200/50 rounded-xl p-3 flex items-start gap-2">
            <Crown className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <span>You have already accessed 5 free items. Upgrade to paid membership to view more.</span>
          </div>
        )}

        {/* Quick Tips Badge */}
        {(!isLocked || !isPremium) && prompt.quickTipsBangla && prompt.quickTipsBangla.length > 0 && (
          <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100/50 mb-4 text-xs text-slate-500 flex items-start gap-2">
            <HelpCircle className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            <span className="line-clamp-2 italic">{prompt.quickTipsBangla[0]}</span>
          </div>
        )}

        {/* Extracted Links in Card */}
        {(!isLocked || !isPremium) && (CATEGORY_TYPES[prompt.category] || "prompt") !== "prompt" && (() => {
          const extracted = extractUrlsAndLabels(prompt.englishPrompt);
          if (extracted.length === 0) return null;
          return (
            <div className="mb-4 space-y-1.5" onClick={(e) => e.stopPropagation()}>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Direct Links:</span>
              <div className="flex flex-wrap gap-1.5">
                {extracted.slice(0, 3).map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 rounded-lg transition-colors cursor-pointer"
                  >
                    <LinkIcon className="w-2.5 h-2.5" />
                    <span className="max-w-[120px] truncate">{link.label}</span>
                    <ExternalLink className="w-2 h-2 text-emerald-500" />
                  </a>
                ))}
                {extracted.length > 3 && (
                  <span className="text-[10px] text-slate-400 font-semibold self-center">+{extracted.length - 3} more</span>
                )}
              </div>
            </div>
          );
        })()}

        {/* Action Buttons footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-50 mt-auto">
          <button
            onClick={handleCopyDefault}
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
              copied
                ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                : "bg-slate-50 text-slate-600 border border-slate-100 hover:bg-slate-100"
            }`}
            title={isLocked ? "Click to unlock" : "Copy prompt with default values"}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied!
              </>
            ) : isLocked ? (
              <>
                <Lock className="w-3.5 h-3.5 text-amber-500" />
                Locked Prompt
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Quick Copy
              </>
            )}
          </button>

          <span className="flex items-center gap-1 text-xs font-semibold text-indigo-600 group-hover:translate-x-1 transition-transform">
            {isLocked 
              ? "Unlock" 
              : (CATEGORY_TYPES[prompt.category] || "prompt") !== "prompt"
                ? "Resource & Links" 
                : "Customize & Copy"}
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </motion.div>
  );
}
