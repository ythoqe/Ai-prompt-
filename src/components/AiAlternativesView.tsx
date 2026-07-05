/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Copy, 
  Check, 
  ExternalLink, 
  Search, 
  Sparkles, 
  AlertTriangle, 
  ArrowRight, 
  CheckCircle2, 
  ListFilter, 
  Cpu, 
  DollarSign,
  TrendingUp,
  FileSpreadsheet,
  Globe,
  Youtube,
  BookOpen,
  HelpCircle,
  Clock,
  Briefcase,
  Layers,
  Flame
} from "lucide-react";
import { motion } from "motion/react";

interface AiAlternativesViewProps {
  promptId: number;
}

// Data for Tool Finder (ID 106)
const alternativeTools = [
  {
    id: "chat",
    category: "💬 AI Chat & Writing",
    premium: "ChatGPT Plus / Claude Pro",
    premiumCost: 20, // USD/month
    premiumCostText: "$20/month (Approx. 2400 BDT)",
    free: "DeepSeek-V3 / Gemini Free",
    freeUrl: "https://chat.deepseek.com",
    savings: "Approx. 28,800 BDT/year",
    pros: "Highly skilled in English, Bengali, and Coding. Unlimited Deep Thinking Mode is completely free.",
    tip: "Use DeepSeek-V3's Deep Thinking mode for research & coding, and Gemini for general discussions."
  },
  {
    id: "design",
    category: "🎨 Graphic Design & Art",
    premium: "Canva Pro / Photoshop",
    premiumCost: 15,
    premiumCostText: "$15/month (Approx. 1800 BDT)",
    free: "Microsoft Designer / Photopea",
    freeUrl: "https://designer.microsoft.com",
    savings: "Approx. 21,600 BDT/year",
    pros: "Microsoft Designer provides unlimited free AI image generation and social media templates.",
    tip: "Use Microsoft Designer for templates and social posts, and Photopea.com for layer-based advanced photo editing."
  },
  {
    id: "auto",
    category: "⚡ Workflow Automation",
    premium: "Zapier Pro",
    premiumCost: 30,
    premiumCostText: "$30/month (Approx. 3600 BDT)",
    free: "Make.com (Free Tier) / Activepieces",
    freeUrl: "https://www.make.com",
    savings: "Approx. 43,200 BDT/year",
    pros: "Includes 1,000 completely free actions per month and an intuitive visual drag-and-drop workflow builder.",
    tip: "Make.com offers far more free steps and complex multi-step automated routing compared to Zapier's free tier."
  },
  {
    id: "productivity",
    category: "📂 Productivity & Tasks",
    premium: "Notion Premium AI",
    premiumCost: 10,
    premiumCostText: "$10/month (Approx. 1200 BDT)",
    free: "Taskade (Free Tier) / Obsidian",
    freeUrl: "https://www.taskade.com",
    savings: "Approx. 14,400 BDT/year",
    pros: "Taskade offers excellent AI mind maps, task lists, and team collaboration tools on its free tier.",
    tip: "For local, fully offline and 100% private markdown notes, Obsidian is free forever."
  },
  {
    id: "meeting",
    category: "📅 Meeting Scheduling",
    premium: "Calendly Premium",
    premiumCost: 12,
    premiumCostText: "$12/month (Approx. 1440 BDT)",
    free: "Cal.com (100% Free for Individuals)",
    freeUrl: "https://cal.com",
    savings: "Approx. 17,280 BDT/year",
    pros: "All premium features (multiple event types, payment gateways) are completely free for individuals.",
    tip: "Cal.com has zero trial limitations and is 100% free and open-source."
  },
  {
    id: "photo",
    category: "📸 Photo Grading & RAW",
    premium: "Adobe Lightroom",
    premiumCost: 10,
    premiumCostText: "$10/month (Approx. 1200 BDT)",
    free: "Darktable / RawTherapee",
    freeUrl: "https://www.darktable.org",
    savings: "Approx. 14,400 BDT/year",
    pros: "Highly advanced open-source software for professional RAW image color grading and editing.",
    tip: "Darktable's UI is highly comparable to Lightroom with no watermark full resolution exports."
  }
];

// Data for Routine (ID 107)
const routineRoles = [
  {
    key: "creator",
    label: "🎥 Content Creator",
    description: "Automated methods for video scriptwriting, thumbnail generation, video editing, and social media scheduling.",
    schedule: [
      { time: "09:00 AM - 10:00 AM (Scripting)", tool: "Claude.ai", task: "Generate human-like scripts, hooks, and full multi-platform distribution outlines.", savings: "Saves 2 hours of writing time" },
      { time: "10:30 AM - 11:30 AM (Thumbnail)", tool: "Gemini", task: "Generate catchy and high-fidelity thumbnail art and backgrounds.", savings: "Saves 100% design cost" },
      { time: "12:00 PM - 02:00 PM (Shorts Video)", tool: "OpusClip", task: "Upload a long-form video to automatically extract 10 highly engaging viral shorts with captions.", savings: "Saves 5 hours of editing" },
      { time: "04:00 PM - 05:00 PM (Research)", tool: "Grok", task: "Scan real-time X (Twitter) trends and search live data for next video ideas.", savings: "Cuts research time by half" }
    ]
  },
  {
    key: "freelancer",
    label: "💼 Freelancer / Coder",
    description: "Client communication, project proposals, and fast bug-fixing solutions.",
    schedule: [
      { time: "09:00 AM - 09:30 AM (Comms)", tool: "Wispr", task: "Instantly dictate client updates and emails with high-accuracy voice typing.", savings: "Speeds up typing by 5x" },
      { time: "10:00 AM - 12:00 PM (Proposal)", tool: "Gamma.app", task: "Input a brief prompt to generate gorgeous presentation decks and visual portfolios.", savings: "Saves 3 hours of design work" },
      { time: "02:00 PM - 05:00 PM (Meeting Track)", tool: "Granola.ai", task: "Keep in background during client meetings to auto-summarize and generate action items.", savings: "Saves hours of manual follow-up logs" },
      { time: "08:00 PM - 10:00 PM (Dev)", tool: "Claude.ai", task: "Solve complex debugging issues, architecture optimization, and directory layouts.", savings: "Saves hours of troubleshooting" }
    ]
  },
  {
    key: "student",
    label: "🎓 Student & Researcher",
    description: "Simplifying academic topics, automatic study guides, and visual slide preparation.",
    schedule: [
      { time: "08:00 AM - 09:30 AM (Analysis)", tool: "NotebookLM", task: "Upload assignment PDFs or textbooks to generate deep study guides or audio podcasts.", savings: "Cuts reading time by 80%" },
      { time: "10:00 AM - 11:30 AM (Tough Topics)", tool: "Claude.ai", task: "Explain complex scientific equations or code blocks using simple analogies.", savings: "Your own 24/7 personalized tutor" },
      { time: "02:00 PM - 03:30 PM (Slides)", tool: "Gamma.app", task: "Generate sleek presentation slides for classroom assignments in seconds.", savings: "Saves 3 hours of manual formatting" },
      { time: "05:00 PM - 06:00 PM (Visuals)", tool: "Gemini", task: "Create conceptual diagrams, charts, and historical maps to visually understand complex concepts.", savings: "Boosts memory retention" }
    ]
  },
  {
    key: "founder",
    label: "🚀 Employee & Founder",
    description: "Drafting sales pitches, executive summaries, data analytics, and team sync notes.",
    schedule: [
      { time: "09:00 AM - 10:00 AM (Mails)", tool: "Wispr", task: "Hands-free voice typing to write corporate announcements and replies instantly.", savings: "Reduces daily typing fatigue" },
      { time: "10:30 AM - 12:30 PM (Reports)", tool: "NotebookLM", task: "Analyze annual reports, data sheets, and market spreadsheets for key business insights.", savings: "Reduces reading overhead by 90%" },
      { time: "02:00 PM - 04:00 PM (Sync Notes)", tool: "Granola.ai", task: "Automatically generate board meeting minutes, decisions, and follow-up emails.", savings: "Zero manual note-taking" },
      { time: "04:30 PM - 05:30 PM (Pitch Deck)", tool: "Gamma.app", task: "Generate professional investor pitch decks or business cases on the fly.", savings: "Saves high external designer costs" }
    ]
  }
];

// Data for Direct Match Grid (ID 108)
const matchCategories = [
  {
    id: "all",
    label: "All Categories"
  },
  {
    id: "automation",
    label: "⚡ Automation"
  },
  {
    id: "chatbot",
    label: "💬 Chatbots"
  },
  {
    id: "coding",
    label: "💻 Coding"
  },
  {
    id: "design",
    label: "🎨 Design & Image"
  },
  {
    id: "presentation",
    label: "📊 Presentations"
  },
  {
    id: "video",
    label: "🎥 Video Editing"
  }
];

const matchesData = [
  {
    category: "automation",
    title: "Zapier vs Make.com",
    paidTool: "Zapier Premium",
    paidCost: "$30/mo",
    freeTool: "Make.com (Free Tier)",
    verdict: "Make.com wins!",
    reason: "Make's free tier provides 1000 free operations per month and allows complex multi-step automated routing, whereas Zapier only gives 100 tasks and single-step free trial rules. Make's visual drag-and-drop map is also outstanding.",
    limitations: "API rate limits on free plans, and some premium connections may run on a 5-minute interval delay.",
    freeUrl: "https://www.make.com"
  },
  {
    category: "chatbot",
    title: "ChatGPT Plus vs Gemini / Claude Free",
    paidTool: "ChatGPT Plus ($20/mo)",
    paidCost: "$20/mo",
    freeTool: "DeepSeek-V3 / Gemini Free",
    verdict: "DeepSeek-V3 wins!",
    reason: "DeepSeek thinking mode handles advanced coding and logical inquiries with extreme precision completely for free, rivaling ChatGPT Plus. Gemini Free also includes real-time web search for free, matching paid subscription capabilities.",
    limitations: "Free chat models might face latency during peak hours and have lower contextual input lengths.",
    freeUrl: "https://chat.deepseek.com"
  },
  {
    category: "coding",
    title: "GitHub Copilot vs Codeium",
    paidTool: "GitHub Copilot ($10/mo)",
    paidCost: "$10/mo",
    freeTool: "Codeium (Individual: Free forever)",
    freeUrl: "https://codeium.com",
    verdict: "Codeium wins!",
    reason: "Codeium is 100% free for individual developers. It supports autocomplete and interactive chats directly within popular editors like VS Code and JetBrains, performing just as fast as Copilot.",
    limitations: "Slightly limited enterprise Git repository management and team workspace features compared to Copilot."
  },
  {
    category: "design",
    title: "Midjourney AI vs Microsoft Designer & Leonardo",
    paidTool: "Midjourney Premium",
    paidCost: "$10 - $30/mo",
    freeTool: "Leonardo.ai (Free credits daily) / MS Designer",
    freeUrl: "https://designer.microsoft.com",
    verdict: "Leonardo & MS Designer Tie!",
    reason: "Microsoft Designer utilizes the DALL-E 3 engine to generate high-definition artwork completely free. Leonardo.ai provides 150 daily free credits, which are capable of creating stunning, photorealistic render styles.",
    limitations: "Leonardo daily credits require 24 hours to refresh, and image queue processing can occasionally be delayed."
  },
  {
    category: "presentation",
    title: "Decktopus vs Gamma App",
    paidTool: "Decktopus Pro",
    paidCost: "$15/mo",
    freeTool: "Gamma.app (Free credits on signup)",
    freeUrl: "https://gamma.app",
    verdict: "Gamma.app wins!",
    reason: "Gamma provides 400 free credits upon signing up, which is enough to generate high-quality slides, PDF documents, and microsites in a single click. It automatically positions images, layout grids, and interactive graphics beautifully.",
    limitations: "Free version includes a 'Made with Gamma' watermark banner and requires premium credits for subsequent runs."
  },
  {
    category: "video",
    title: "RunwayML vs CapCut Desktop & DaVinci",
    paidTool: "RunwayML ($15/mo)",
    paidCost: "$15/mo",
    freeTool: "CapCut (Desktop) / DaVinci Resolve (Free)",
    freeUrl: "https://www.capcut.com",
    verdict: "CapCut & DaVinci Win!",
    reason: "CapCut Desktop provides professional-grade timeline video editing, AI auto-captions, voice changers, and tracking completely free. DaVinci Resolve is an industry-standard, world-class video coloring and production program available for free.",
    limitations: "CapCut may hide certain specialized transition filters under a paid subscription banner."
  }
];

export default function AiAlternativesView({ promptId }: AiAlternativesViewProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  
  // Interactive State for ID 106: Savings Calculator
  const [selectedTools, setSelectedTools] = useState<string[]>(["chat", "design"]);
  const [searchQuery, setSearchQuery] = useState("");

  // Interactive State for ID 107: Role Selector
  const [selectedRole, setSelectedRole] = useState("creator");

  // Interactive State for ID 108: Category Filter
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleCopyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  // Render ID 106: Premium vs Free AI Tool Finder
  const renderToolFinder = () => {
    const totalSavedMonthly = alternativeTools
      .filter(t => selectedTools.includes(t.id))
      .reduce((sum, t) => sum + t.premiumCost, 0);

    const totalSavedYearlyTaka = totalSavedMonthly * 12 * 120; // 120 BDT per USD

    const filteredTools = alternativeTools.filter(tool => {
      const matchesSearch = tool.premium.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            tool.free.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            tool.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });

    const toggleToolSelection = (id: string) => {
      setSelectedTools(prev => 
        prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
      );
    };

    return (
      <div className="space-y-6">
        {/* Interactive Savings Calculator Panel */}
        <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 rounded-3xl shadow-xl relative overflow-hidden border border-indigo-500/20">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <DollarSign className="w-40 h-40" />
          </div>
          
          <div className="relative z-10 space-y-4">
            <div className="flex items-center gap-2 text-indigo-400">
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider">Smart AI Savings Calculator</span>
            </div>
            
            <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
              How much money can you save from AI subscriptions?
            </h3>
            
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              Select the tools below that you want to replace with free alternatives instead of paying for premium plans. Let's see the magic!
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
              {alternativeTools.map(tool => {
                const isSelected = selectedTools.includes(tool.id);
                return (
                  <button
                    key={tool.id}
                    onClick={() => toggleToolSelection(tool.id)}
                    className={`p-3 rounded-2xl border text-left transition-all relative ${
                      isSelected 
                        ? "bg-indigo-600/30 border-indigo-400 text-white shadow-md shadow-indigo-500/10" 
                        : "bg-slate-800/40 border-slate-700/60 text-slate-400 hover:bg-slate-800/80"
                    }`}
                  >
                    <div className="text-[10px] font-bold truncate opacity-85 mb-1">{tool.category}</div>
                    <div className="text-xs font-bold truncate">{tool.premium.split(" ")[0]}</div>
                    <div className="text-[10px] text-emerald-400 font-bold mt-1.5">+${tool.premiumCost}/mo saved</div>
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-indigo-500 text-white rounded-full p-0.5">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Total Savings Display */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-slate-800 pt-5 mt-4 gap-4">
              <div>
                <div className="text-xs text-slate-400 font-semibold mb-1">Estimated Monthly Savings:</div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 flex items-baseline gap-1">
                  <span>${totalSavedMonthly}</span>
                  <span className="text-sm font-semibold text-slate-300">/month</span>
                </div>
              </div>
              
              <div className="bg-emerald-500/15 border border-emerald-500/25 px-5 py-3 rounded-2xl flex items-center gap-3 w-full sm:w-auto">
                <Flame className="w-8 h-8 text-emerald-400 shrink-0 animate-bounce" />
                <div>
                  <div className="text-[10px] text-emerald-300 font-extrabold uppercase tracking-wider">Annual Estimated Savings</div>
                  <div className="text-lg sm:text-xl font-black text-white">
                    ৳ {totalSavedYearlyTaka.toLocaleString("en-US")} BDT!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Directory Header with Search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
          <div>
            <h4 className="text-sm font-bold text-slate-800">Best Free Alternatives Directory</h4>
            <p className="text-xs text-slate-400">Easily find excellent free & open-source options for paid tools</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search tools or categories..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-200 bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all"
            />
          </div>
        </div>

        {/* Alternatives Cards List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredTools.map((tool, index) => (
            <div key={tool.id} className="border border-slate-100 bg-white rounded-3xl p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-2.5 py-1 rounded-full">
                    {tool.category}
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md">
                    Saves {tool.savings}
                  </span>
                </div>

                <div className="grid grid-cols-11 items-center gap-1 mb-4">
                  <div className="col-span-5 bg-slate-50 border border-slate-100 rounded-xl p-2.5 text-center">
                    <span className="text-[10px] text-slate-400 font-bold block mb-1">Paid Subscription</span>
                    <h5 className="text-xs font-black text-rose-600 line-clamp-1">{tool.premium}</h5>
                    <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{tool.premiumCostText}</span>
                  </div>
                  
                  <div className="col-span-1 text-center font-bold text-slate-350 text-xs">VS</div>
                  
                  <div className="col-span-5 bg-emerald-50/50 border border-emerald-100/60 rounded-xl p-2.5 text-center">
                    <span className="text-[10px] text-emerald-600 font-bold block mb-1">Best Free Alternative</span>
                    <h5 className="text-xs font-black text-emerald-700 line-clamp-1">{tool.free}</h5>
                    <span className="text-[10px] text-emerald-500 font-extrabold mt-0.5 block">100% Free / Open-Source</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100 text-xs leading-relaxed text-slate-700">
                    <span className="font-bold text-slate-800 block text-[10px] uppercase mb-0.5">Why it wins:</span>
                    {tool.pros}
                  </div>
                  <div className="bg-amber-50/40 rounded-xl p-3 border border-amber-100/40 text-xs leading-relaxed text-amber-900">
                    <span className="font-bold text-amber-800 block text-[10px] uppercase mb-0.5">Master Pro-Tip:</span>
                    {tool.tip}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-slate-100 mt-auto">
                <a
                  href={tool.freeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-bold py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs transition-all cursor-pointer"
                >
                  <span>Visit Tool Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => handleCopyText(`Premium: ${tool.premium} -> Free Alternative: ${tool.free} (${tool.freeUrl}). Pro-Tip: ${tool.tip}`, index)}
                  className={`p-2.5 border rounded-xl transition-all cursor-pointer ${
                    copiedIndex === index 
                      ? "bg-emerald-50 border-emerald-200 text-emerald-600" 
                      : "bg-slate-50 border-slate-150 hover:bg-slate-100 text-slate-500"
                  }`}
                  title="Copy Guide"
                >
                  {copiedIndex === index ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Render ID 107: Daily Routine 8 Specialized AI Tools
  const renderRoutinePlanner = () => {
    const roleData = routineRoles.find(r => r.key === selectedRole) || routineRoles[0];

    return (
      <div className="space-y-6">
        {/* Role Selector Header */}
        <div className="bg-slate-50 border border-slate-100 p-5 rounded-3xl space-y-4">
          <div>
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-1.5">Select your profession/role:</h4>
            <p className="text-xs text-slate-500">Discover how to slot these key AI tools perfectly into your daily routine</p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {routineRoles.map(role => {
              const isSelected = selectedRole === role.key;
              return (
                <button
                  key={role.key}
                  onClick={() => setSelectedRole(role.key)}
                  className={`py-3 px-4 text-xs font-bold rounded-2xl border transition-all flex flex-col items-center justify-center gap-1 cursor-pointer ${
                    isSelected 
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-md" 
                      : "bg-white text-slate-600 border-slate-150 hover:bg-slate-50 hover:text-slate-800"
                  }`}
                >
                  <span className="font-bold">{role.label}</span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-slate-200/50 pt-3 text-xs leading-relaxed text-slate-600">
            <span className="font-bold text-slate-800">Profession Profile:</span> {roleData.description}
          </div>
        </div>

        {/* Timeline Header */}
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-indigo-500" />
            Daily AI-Powered Pipeline (Save 20+ hours weekly)
          </h4>
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
            100% Actionable Schedule
          </span>
        </div>

        {/* Timeline Component */}
        <div className="relative border-l-2 border-indigo-100 pl-6 ml-3 space-y-8 py-2">
          {roleData.schedule.map((item, idx) => {
            // Determine direct link for specific tools
            let toolUrl = "https://www.google.com";
            if (item.tool.includes("Claude")) toolUrl = "https://claude.ai";
            else if (item.tool.includes("Gamma")) toolUrl = "https://gamma.app";
            else if (item.tool.includes("Notebook")) toolUrl = "https://notebooklm.google.com";
            else if (item.tool.includes("Grok")) toolUrl = "https://x.com/i/grok";
            else if (item.tool.includes("Gemini")) toolUrl = "https://gemini.google.com";
            else if (item.tool.includes("OpusClip")) toolUrl = "https://www.opus.pro";
            else if (item.tool.includes("Granola")) toolUrl = "https://granola.ai";
            else if (item.tool.includes("Wispr")) toolUrl = "https://www.flowy.com"; // Wispr flow

            return (
              <div key={idx} className="relative">
                {/* Timeline Dot Icon */}
                <span className="absolute -left-[37px] top-1 bg-white border-2 border-indigo-500 rounded-full w-5 h-5 flex items-center justify-center shadow-xs">
                  <span className="bg-indigo-500 rounded-full w-2 h-2" />
                </span>

                <div className="bg-white border border-slate-100 rounded-2xl p-5 hover:border-indigo-100 hover:shadow-xs transition-all">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-100/50 px-2.5 py-1 rounded-lg">
                      {item.time}
                    </span>

                    <div className="flex items-center gap-1.5 self-start sm:self-center">
                      <span className="text-[10px] font-bold text-slate-400">AI Tool Used:</span>
                      <a 
                        href={toolUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-xs font-black text-slate-800 hover:text-indigo-600 flex items-center gap-1 underline decoration-indigo-400"
                      >
                        {item.tool}
                        <ExternalLink className="w-3 h-3 text-slate-400" />
                      </a>
                    </div>
                  </div>

                  <h5 className="text-sm font-bold text-slate-800 mb-2">Specific Workflow & Steps:</h5>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {item.task}
                  </p>

                  <div className="bg-emerald-50/50 border border-emerald-100/50 rounded-xl p-3 text-xs text-emerald-800 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      Time Saved / Output:
                    </div>
                    <span className="font-extrabold">{item.savings}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 8 Tools Reference Directory List */}
        <div className="bg-slate-900 text-white rounded-3xl p-6 space-y-4">
          <h4 className="text-sm font-extrabold flex items-center gap-2 text-indigo-400 border-b border-slate-800 pb-3">
            <Layers className="w-4.5 h-4.5 text-indigo-400" />
            Direct Links & Overviews for these 8 Essential AI Tools
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: "Claude.ai", desc: "Best human-like writing and code generation companion", url: "https://claude.ai" },
              { name: "Gamma.app", desc: "1-click interactive presentation decks and landing pages", url: "https://gamma.app" },
              { name: "NotebookLM", desc: "Google's revolutionary PDF study guide and voice podcast creator", url: "https://notebooklm.google.com" },
              { name: "Grok AI", desc: "X's exclusive real-time live data and search chatbot", url: "https://x.com/i/grok" },
              { name: "Gemini Image", desc: "Google's ultra-realistic precise image generator", url: "https://gemini.google.com" },
              { name: "OpusClip", desc: "1-click short video clip converter with auto captions", url: "https://www.opus.pro" },
              { name: "Granola.ai", desc: "Automatic background meeting companion and notepad tracker", url: "https://granola.ai" },
              { name: "Wispr Flow", desc: "Whisper-powered 5x faster voice dictation and typing tool", url: "https://www.flowy.com" }
            ].map((tool, idx) => (
              <a
                key={idx}
                href={tool.url}
                target="_blank"
                rel="noreferrer"
                className="p-3 bg-slate-800/40 border border-slate-800 rounded-2xl flex items-center justify-between hover:bg-slate-800 hover:border-slate-700 transition-all group"
              >
                <div>
                  <h5 className="text-xs font-bold text-indigo-300 group-hover:underline">{tool.name}</h5>
                  <p className="text-[10px] text-slate-400 mt-0.5">{tool.desc}</p>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 transition-colors" />
              </a>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Render ID 108: Most Used AI Tools Direct Match
  const renderDirectMatch = () => {
    const filteredMatches = selectedCategory === "all" 
      ? matchesData 
      : matchesData.filter(m => m.category === selectedCategory);

    return (
      <div className="space-y-6">
        {/* Category Filters Tab */}
        <div className="flex border-b border-slate-100 gap-2 overflow-x-auto pb-2 scrollbar-none">
          {matchCategories.map(cat => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`py-1.5 px-3 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isSelected 
                    ? "bg-indigo-600 text-white shadow-xs" 
                    : "bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-700"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Match Grid cards */}
        <div className="space-y-6">
          {filteredMatches.map((match, idx) => (
            <div key={idx} className="bg-white border border-slate-100 rounded-3xl p-6 hover:shadow-md transition-all space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-50 pb-3">
                <h4 className="text-sm sm:text-md font-black text-slate-800 flex items-center gap-2">
                  <span className="p-1.5 bg-slate-50 text-indigo-600 rounded-lg">
                    {match.category === "automation" && "⚡"}
                    {match.category === "chatbot" && "💬"}
                    {match.category === "coding" && "💻"}
                    {match.category === "design" && "🎨"}
                    {match.category === "presentation" && "📊"}
                    {match.category === "video" && "🎥"}
                  </span>
                  {match.title}
                </h4>

                <span className="text-[10px] font-extrabold uppercase bg-emerald-50 border border-emerald-100 text-emerald-700 px-3 py-1 rounded-full self-start sm:self-center">
                  {match.verdict}
                </span>
              </div>

              {/* Side-by-Side breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-rose-50/10 border border-rose-100/40 rounded-2xl p-4">
                  <div className="text-[10px] font-extrabold text-rose-500 uppercase tracking-wider mb-1.5">Paid Standard</div>
                  <h5 className="text-sm font-bold text-slate-800">{match.paidTool}</h5>
                  <p className="text-xs text-slate-500 mt-1">Cost: {match.paidCost}</p>
                </div>

                <div className="bg-emerald-50/15 border border-emerald-100/40 rounded-2xl p-4">
                  <div className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-wider mb-1.5">Best Free Alternative</div>
                  <h5 className="text-sm font-bold text-slate-800">{match.freeTool}</h5>
                  <p className="text-xs text-slate-500 mt-1">100% Free / Free Tier</p>
                </div>
              </div>

              {/* Detailed reason & Verdict comparison */}
              <div className="space-y-3">
                <div className="bg-indigo-50/35 border border-indigo-100/40 rounded-2xl p-4 text-xs leading-relaxed text-slate-700">
                  <span className="font-bold text-indigo-900 block text-[10px] uppercase mb-1">Why Free Alternative Wins:</span>
                  {match.reason}
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 text-xs leading-relaxed text-slate-600 border border-slate-100 flex gap-2">
                  <AlertTriangle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-700 block text-[10px] uppercase mb-0.5">Free Version Key Limitations:</span>
                    {match.limitations}
                  </div>
                </div>
              </div>

              {/* Visit Link & copy block */}
              {match.freeUrl && (
                <div className="flex justify-end gap-2 pt-2">
                  <a
                    href={match.freeUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-xs cursor-pointer"
                  >
                    <span>Start Free Alternative</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  switch (promptId) {
    case 106:
      return renderToolFinder();
    case 107:
      return renderRoutinePlanner();
    case 108:
      return renderDirectMatch();
    default:
      return (
        <div className="p-8 text-center text-slate-400 text-xs">
          No custom information module found for this prompt.
        </div>
      );
  }
}
