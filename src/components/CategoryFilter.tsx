/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CategoryInfo } from "../types";
import { categories } from "../data";
import {
  Brain,
  ShieldAlert,
  Lightbulb,
  MessageSquareCode,
  Layers,
  FileText,
  Palette,
  Image as ImageIcon,
  TrendingUp,
  Link2,
  Languages,
  FileSpreadsheet,
  Zap,
  Briefcase
} from "lucide-react";

interface CategoryFilterProps {
  selectedCategory: string | null;
  onSelectCategory: (id: string | null) => void;
  promptsCount?: number;
}

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  promptsCount,
}: CategoryFilterProps) {
  // Render corresponding lucide icon
  const renderIcon = (name: string, className: string) => {
    switch (name) {
      case "Brain":
        return <Brain className={className} />;
      case "ShieldAlert":
        return <ShieldAlert className={className} />;
      case "Lightbulb":
        return <Lightbulb className={className} />;
      case "MessageSquareDiff":
        return <MessageSquareCode className={className} />;
      case "Zap":
        return <Zap className={className} />;
      case "Languages":
        return <Languages className={className} />;
      case "FileSpreadsheet":
        return <FileSpreadsheet className={className} />;
      case "FileText":
        return <FileText className={className} />;
      case "Palette":
        return <Palette className={className} />;
      case "Image":
        return <ImageIcon className={className} />;
      case "TrendingUp":
        return <TrendingUp className={className} />;
      case "Briefcase":
        return <Briefcase className={className} />;
      case "Link2":
        return <Link2 className={className} />;
      default:
        return <Layers className={className} />;
    }
  };

  const getIconColor = (id: string) => {
    switch (id) {
      case "fundamental-logic": return "text-blue-500";
      case "decision-risk": return "text-rose-500";
      case "problem-innovation": return "text-indigo-500";
      case "debate-perspectives": return "text-amber-500";
      case "elite-mindset": return "text-violet-500";
      case "critical-life": return "text-fuchsia-500";
      case "english-learning": return "text-sky-500";
      case "excel-mastery": return "text-emerald-500";
      case "home-income": return "text-violet-500";
      case "marketing-seo": return "text-pink-500";
      case "ai-seo-tools": return "text-teal-500";
      case "tools-resume": return "text-orange-500";
      case "text-optimization": return "text-teal-500";
      case "canva-digital-products": return "text-purple-500";
      case "image-generation": return "text-amber-500";
      case "social-media-growth": return "text-rose-500";
      case "free-resources": return "text-blue-500";
      case "market-research": return "text-indigo-500";
      case "ai-alternatives": return "text-emerald-500";
      case "life-fitness": return "text-sky-500";
      case "grok-hustle": return "text-amber-500";
      case "facebook-viral": return "text-violet-500";
      case "alex-hormozi": return "text-rose-500";
      case "ai-tools-list": return "text-teal-500";
      default: return "text-slate-400";
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider pl-1">
        <span>ক্যাটাগরি ফিল্টার</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {/* 'All' category button */}
        <button
          onClick={() => onSelectCategory(null)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all duration-150 cursor-pointer ${
            selectedCategory === null
              ? "bg-slate-900 border-slate-900 text-white shadow-sm"
              : "bg-white border-slate-200/60 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
          }`}
        >
          <Layers className={`w-3.5 h-3.5 shrink-0 ${selectedCategory === null ? "text-white" : "text-slate-500"}`} />
          <span>সব প্রম্পট ({promptsCount || 126})</span>
        </button>

        {/* Dynamic Category Buttons */}
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold transition-all duration-150 cursor-pointer ${
                isSelected
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                  : "bg-white border-slate-200/60 text-slate-600 hover:bg-slate-50 hover:border-slate-300"
              }`}
            >
              {renderIcon(cat.iconName, `w-3.5 h-3.5 shrink-0 ${isSelected ? "text-white" : getIconColor(cat.id)}`)}
              <span>{cat.titleBangla.split(". ")[1] || cat.titleBangla}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
