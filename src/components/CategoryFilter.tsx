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
  Link2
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
      case "BrainCircuit":
        return <Brain className={className} />;
      case "ShieldAlert":
        return <ShieldAlert className={className} />;
      case "Lightbulb":
        return <Lightbulb className={className} />;
      case "MessageSquareDiff":
        return <MessageSquareCode className={className} />;
      case "FileText":
        return <FileText className={className} />;
      case "Palette":
        return <Palette className={className} />;
      case "Image":
        return <ImageIcon className={className} />;
      case "TrendingUp":
        return <TrendingUp className={className} />;
      case "Link2":
        return <Link2 className={className} />;
      default:
        return <Layers className={className} />;
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider pl-1">
        <span>ক্যাটাগরি ফিল্টার</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
        {/* 'All' category button */}
        <button
          onClick={() => onSelectCategory(null)}
          className={`flex items-center gap-2 px-4 py-3 rounded-2xl border text-sm font-semibold transition-all duration-200 text-left cursor-pointer ${
            selectedCategory === null
              ? "bg-slate-900 border-slate-900 text-white shadow-md shadow-slate-900/10"
              : "bg-white border-slate-100 text-slate-600 hover:bg-slate-50 hover:border-slate-200"
          }`}
        >
          <Layers className={`w-4 h-4 ${selectedCategory === null ? "text-white" : "text-slate-400"}`} />
          <div className="leading-tight">
            <p className="font-bold">সব প্রম্পট</p>
            <p className="text-[10px] opacity-80 font-normal">{(promptsCount || 135)}টি কগনিটিভ হাব</p>
          </div>
        </button>

        {/* Dynamic Category Buttons */}
        {categories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-3 rounded-2xl border text-sm font-semibold transition-all duration-200 text-left cursor-pointer ${
                isSelected
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/10"
                  : "bg-white border-slate-100 text-slate-600 hover:bg-slate-50 hover:border-slate-200"
              }`}
            >
              {renderIcon(cat.iconName, `w-4 h-4 shrink-0 ${isSelected ? "text-white" : "text-slate-400"}`)}
              <div className="leading-tight">
                <p className="font-bold line-clamp-1">{cat.titleBangla.split(". ")[1] || cat.titleBangla}</p>
                <p className="text-[10px] opacity-80 font-normal line-clamp-1 truncate font-mono">
                  {cat.titleEnglish}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
