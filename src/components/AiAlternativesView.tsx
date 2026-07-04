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
    premiumCostText: "$20/মাস (আনুমানিক ২৪০০ টাকা)",
    free: "DeepSeek-V3 / Gemini Free",
    freeUrl: "https://chat.deepseek.com",
    savings: "বছরে প্রায় ২৮,৮০০ টাকা",
    pros: "বাংলা ও কোডিংয়ে অত্যন্ত পারদর্শী, নো-লিমিট ডিপ থিংকিং মোড সম্পূর্ণ ফ্রী।",
    tip: "রিসার্চ ও কোডিংয়ের জন্য DeepSeek-V3 এর ডিপ থিংকিং এবং সাধারণ আলোচনার জন্য Gemini সেরা।"
  },
  {
    id: "design",
    category: "🎨 Graphic Design & Art",
    premium: "Canva Pro / Photoshop",
    premiumCost: 15,
    premiumCostText: "$15/মাস (আনুমানিক ১৮০০ টাকা)",
    free: "Microsoft Designer / Photopea",
    freeUrl: "https://designer.microsoft.com",
    savings: "বছরে প্রায় ২১,৬০০ টাকা",
    pros: "মাইক্রোসফট ডিজাইনারে আনলিমিটেড ফ্রী এআই ইমেজ জেনারেশন ও সোশ্যাল মিডিয়া টেমপ্লেট রয়েছে।",
    tip: "রেডিমেড ডিজাইনের জন্য Microsoft Designer এবং লেয়ার-বেইজড প্রফেশনাল কাজের জন্য Photopea.com ব্যবহার করুন।"
  },
  {
    id: "auto",
    category: "⚡ Workflow Automation",
    premium: "Zapier Pro",
    premiumCost: 30,
    premiumCostText: "$30/মাস (আনুমানিক ৩৬০০ টাকা)",
    free: "Make.com (Free Tier) / Activepieces",
    freeUrl: "https://www.make.com",
    savings: "বছরে প্রায় ৪৩,২০০ টাকা",
    pros: "প্রতি মাসে ১০০০টি সম্পূর্ণ ফ্রী অ্যাকশন রান করার সুবিধা এবং ভিজ্যুয়াল ড্র্যাগ-অ্যান্ড-ড্রপ ফ্লো বিল্ডার।",
    tip: "জ্যাপিয়ারের ফ্রী টায়ারের তুলনায় মেক ডট কম-এ অনেক বেশি ফ্রী কানেকশন ও মাল্টি-স্টেপ অটোমেশন করা সম্ভব।"
  },
  {
    id: "productivity",
    category: "📂 Productivity & Tasks",
    premium: "Notion Premium AI",
    premiumCost: 10,
    premiumCostText: "$10/মাস (আনুমানিক ১২০০ টাকা)",
    free: "Taskade (Free Tier) / Obsidian",
    freeUrl: "https://www.taskade.com",
    savings: "বছরে প্রায় ১৪,৪০০ টাকা",
    pros: "টাস্কএডে চমৎকার এআই মাইন্ড ম্যাপ, টাস্ক লিস্ট ও টিম কোলাবোরেশন সুবিধা ফ্রী টায়ারে উপলব্ধ।",
    tip: "অফলাইন এবং শতভাগ প্রাইভেট ডাটা ব্যাকআপের জন্য Obsidian ব্যবহার করতে পারেন যা চিরকাল ফ্রী।"
  },
  {
    id: "meeting",
    category: "📅 Meeting Scheduling",
    premium: "Calendly Premium",
    premiumCost: 12,
    premiumCostText: "$12/মাস (আনুমানিক ১৪৪০ টাকা)",
    free: "Cal.com (100% Free for Individuals)",
    freeUrl: "https://cal.com",
    savings: "বছরে প্রায় ১৭,২৮০ টাকা",
    pros: "সব প্রিমিয়াম ফিচার (মাল্টিপল ইভেন্ট টাইপ, পেমেন্ট গেটওয়ে) ফ্রীতেই আনলিমিটেড ব্যবহার করা যায়।",
    tip: "Cal.com-এ কোনো ফ্রী ট্রায়াল লিমিটেশন নেই, এটি শতভাগ ফ্রী ও ওপেন সোর্স।"
  },
  {
    id: "photo",
    category: "📸 Photo Grading & RAW",
    premium: "Adobe Lightroom",
    premiumCost: 10,
    premiumCostText: "$10/মাস (আনুমানিক ১২০০ টাকা)",
    free: "Darktable / RawTherapee",
    freeUrl: "https://www.darktable.org",
    savings: "বছরে প্রায় ১৪,৪০০ টাকা",
    pros: "র-ইমেজ (RAW files) প্রফেশনাল কালার গ্রেডিং ও এডিটিংয়ের জন্য অত্যন্ত অ্যাডভান্সড ওপেন সোর্স সফটওয়্যার।",
    tip: "ডার্কটেবিল ইন্টারফেস লাইটরুমের মতোই এবং এতে কোনো ওয়াটারমার্ক ছাড়াই ফুল রেজোলিউশনে এক্সপোর্ট করা যায়।"
  }
];

// Data for Routine (ID 107)
const routineRoles = [
  {
    key: "creator",
    label: "🎥 কনটেন্ট ক্রিয়েটর",
    description: "ভিডিও স্ক্রিপ্ট রাইটিং, এডিটিং, থাম্বনেইল ডিজাইন ও সোশ্যাল মিডিয়া পাবলিশিংয়ের স্বয়ংক্রিয় পদ্ধতি।",
    schedule: [
      { time: "সকাল ০৯:০০ - ১০:০০ (স্ক্রিপ্টিং)", tool: "Claude.ai", task: "ডিপ হিউম্যান টোনে ভিডিওর স্ক্রিপ্ট, হুক এবং ফুল সোশ্যাল মিডিয়া আউটলাইন তৈরি করা।", savings: "২ ঘণ্টা স্ক্রিপ্টিং টাইম বাঁচায়" },
      { time: "সকাল ১০:৩০ - ১১:৩০ (থাম্বনেইল)", tool: "Gemini", task: "ভিডিওর জন্য আকর্ষণীয় এবং রিয়েলিস্টিক থাম্বনেইল আর্ট ও ইমেজ ব্যাকগ্রাউন্ড জেনারেট করা।", savings: "ডিজাইন কস্ট ১০০% ফ্রী" },
      { time: "দুপুর ১২:০০ - ০২:০০ (শর্টস ভিডিও)", tool: "OpusClip", task: "১টি বড় ভিডিও বা পডকাস্ট ফাইল আপলোড করে অটোমেশন পদ্ধতিতে সেরা ১০টি ভাইরাল শর্টস/রিলস বের করা।", savings: "এডিটিং ও সাবটাইটেল তৈরির ৫ ঘণ্টা সাশ্রয়" },
      { time: "বিকাল ০৪:০০ - ০৫:০০ (রিসার্চ)", tool: "Grok", task: "টুইটারের রিয়েল-টাইম ট্রেন্ড ও ডাটা সার্চ করে পরবর্তী ভাইরাল ভিডিওর আইডিয়া ও ফ্যাক্টস চেক করা।", savings: "রিসার্চের সময় অর্ধেক করে দেয়" }
    ]
  },
  {
    key: "freelancer",
    label: "💼 ফ্রিল্যান্সার / কোডার",
    description: "ক্লায়েন্ট কমিউনিকেশন, প্রজেক্ট প্রপোজাল তৈরি এবং ফাস্ট কোডিং সলিউশন।",
    schedule: [
      { time: "সকাল ০৯:০০ - ০৯:৩০ (কমিউনিকেশন)", tool: "Wispr", task: "মুখে দ্রুত কথা বলে টাইপিং ছাড়াই ক্লায়েন্টদের জন্য ইমেইল ও মেসেজ ড্রাফট কমপ্লিট করা।", savings: "টাইপিং স্পিড ৫ গুণ বাড়ায়" },
      { time: "সকাল ১০:০০ - ১২:০০ (প্রপোজাল)", tool: "Gamma.app", task: "১টি প্রম্পট দিয়ে প্রজেক্টের জন্য চমৎকার ভিজ্যুয়াল পোর্টফোলিও বা প্রপোজাল স্লাইড জেনারেট করা।", savings: "ডিজাইনে ৩ ঘণ্টা বাঁচায়" },
      { time: "দুপুর ০২:০০ - ০৫:০০ (মিটিং ট্র্যাকিং)", tool: "Granola.ai", task: "ক্লায়েন্টের সাথে মিটিং চলাকালীন ব্যাকগ্রাউন্ডে সমস্ত ডিসকাশন ট্র্যাক করে অটো-নোটস রেডি করা।", savings: "মিটিং নোট তৈরির ঝামেলা চিরতরে শেষ" },
      { time: "রাত ০৮:০০ - ১০:০০ (ডেভেলপমেন্ট)", tool: "Claude.ai", task: "জটিল বাগ ফিক্সিং, কোড আর্কিটেকচার অপ্টিমাইজেশন এবং ডিরেক্টরি স্ট্রাকচার তৈরি করা।", savings: "বাগ ফিক্সিংয়ে ঘণ্টার পর ঘণ্টা সাশ্রয়" }
    ]
  },
  {
    key: "student",
    label: "🎓 ছাত্র ও রিসার্চার",
    description: "পড়াশোনার বিষয়ের সহজ এআই নোটস, অ্যাসাইনমেন্ট স্লাইড এবং পিডিএফ সামারি তৈরি।",
    schedule: [
      { time: "সকাল ০৮:০০ - ০৯:৩০ (পিডিএফ অ্যানালাইসিস)", tool: "NotebookLM", task: "৩-৪টি বড় অ্যাসাইনমেন্ট বা রিসার্চ পিডিএফ আপলোড করে তা থেকে অডিও পডকাস্ট সামারি তৈরি করা।", savings: "পড়ার সময় ৮০% বাঁচায়" },
      { time: "সকাল ১০:০০ - ১১:৩০ (কঠিন টপিক)", tool: "Claude.ai", task: "যেকোনো জটিল বৈজ্ঞানিক থিওরি বা কোড অত্যন্ত সহজ ভাষায় বাস্তব জীবনের উদাহরণ দিয়ে ব্যাখ্যা নেওয়া।", savings: "টিউটর ছাড়াই পড়া সহজ করে" },
      { time: "দুপুর ০২:০০ - ০৩:৩০ (স্লাইড মেকিং)", tool: "Gamma.app", task: "শ্রেণিকক্ষের প্রেজেন্টেশনের জন্য মুহূর্তের মধ্যে একটি প্রফেশনাল পাওয়ারপয়েন্ট স্লাইড ডেক তৈরি করা।", savings: "স্লাইড গোছানোর ৩ ঘণ্টা সাশ্রয়" },
      { time: "বিকাল ০৫:০০ - ০৬:০০ (ভিজ্যুয়াল লার্নিং)", tool: "Gemini", task: "কোনো ঐতিহাসিক ঘটনা বা জীববিজ্ঞানের ডায়াগ্রামের ভিজ্যুয়াল রিপ্রেজেন্টেশন তৈরি করা।", savings: "সহজে মুখস্থ করতে সাহায্য করে" }
    ]
  },
  {
    key: "founder",
    label: "🚀 চাকরিজীবী ও উদ্যোক্তা",
    description: "সেলস ডেক প্রিপারেশন, ডেটা অ্যানালাইসিস এবং প্রফেশনাল মিটিং নোটস ট্র্যাকিং।",
    schedule: [
      { time: "সকাল ০৯:০০ - ১০:০০ (মেইল অটো-ফিড)", tool: "Wispr", task: "কোনো কিবোর্ড ব্যবহার ছাড়া সম্পূর্ণ ভয়েস টাইপিংয়ে দীর্ঘ মেইল ও কোম্পানির নোটিশ লিখে ফেলা।", savings: "টাইপিং ক্লান্তি দূর করে" },
      { time: "সকাল ১০:৩০ - ১২:৩০ (রিপোর্ট রিডিং)", tool: "NotebookLM", task: "কোম্পানির বার্ষিক সেলস রিপোর্ট বা বিশাল পিডিএফ আপলোড করে সেটির ইনসাইট ও গ্রাফিক্স অ্যানালাইসিস করা।", savings: "রিপোর্ট স্টাডির সময় ৯০% কমায়" },
      { time: "দুপুর ০২:০০ - ০৪:০০ (মিটিং অটো-নোটস)", tool: "Granola.ai", task: "সমস্ত গুরুত্বপূর্ণ বোর্ড মিটিংয়ের নোটস ও পরবর্তী করনীয় কাজের তালিকা নিজে নিজেই জেনারেট করা।", savings: "ম্যানুয়াল নোট রাইটিং বন্ধ" },
      { time: "বিকাল ০৪:৩০ - ০৫:৩০ (পিচ ডেক)", tool: "Gamma.app", task: "ইনভেস্টর বা পার্টনারদের দেখানোর জন্য চমৎকার পিচ ডেক স্লাইড মুহূর্তের মধ্যে প্রম্পট দিয়ে তৈরি করা।", savings: "ডিজাইনার নিয়োগের খরচ বাঁচায়" }
    ]
  }
];

// Data for Direct Match Grid (ID 108)
const matchCategories = [
  {
    id: "all",
    label: "সব ক্যাটাগরি"
  },
  {
    id: "automation",
    label: "⚡ অটোমেশন"
  },
  {
    id: "chatbot",
    label: "💬 চ্যাটবট"
  },
  {
    id: "coding",
    label: "💻 কোডিং"
  },
  {
    id: "design",
    label: "🎨 ডিজাইন ও ইমেজ"
  },
  {
    id: "presentation",
    label: "📊 প্রেজেন্টেশন"
  },
  {
    id: "video",
    label: "🎥 ভিডিও এডিটিং"
  }
];

const matchesData = [
  {
    category: "automation",
    title: "Zapier vs Make.com",
    paidTool: "Zapier Premium",
    paidCost: "$30/মাস",
    freeTool: "Make.com (Free Tier)",
    verdict: "Make.com বিজয়ী!",
    reason: "Make-এর ফ্রী সংস্করণে প্রতি মাসে ১০০০টি অ্যাকশন এবং জটিল মাল্টি-স্টেপ অটোমেশন করা সম্ভব, যেখানে জ্যাপিয়ারে মাত্র ১০০টি অ্যাকশন এবং সিঙ্গেল-স্টেপ ফ্রী ট্রায়াল দেওয়া হয়। মেক এর ভিজ্যুয়াল ইন্টারফেসও অনেক চমৎকার।",
    limitations: "Make-এ এপিআই রেট লিমিটেশন এবং কিছু প্রিমিয়াম কানেকশনে ৫ মিনিটের ডিলে কাজ করতে পারে।",
    freeUrl: "https://www.make.com"
  },
  {
    category: "chatbot",
    title: "ChatGPT Plus vs Gemini / Claude Free",
    paidTool: "ChatGPT Plus ($20/mo)",
    paidCost: "$20/মাস",
    freeTool: "DeepSeek-V3 / Gemini Free",
    verdict: "DeepSeek-V3 সেরা বিকল্প!",
    reason: "ডিপসিক থিংকিং মোড দিয়ে কোডিং এবং যেকোনো জটিল সমস্যা ফ্রিতে সমাধান করা যাচ্ছে যা চ্যাটজিপিটি প্লাসের থেকেও অনেক নির্ভুল। গুগল জেমিনি ফ্রীতে আনলিমিটেড লেটেস্ট ওয়েব সার্চ ফিচার দেয় যা প্লাস সাবস্ক্রিপশনের সমতুল্য।",
    limitations: "ফ্রি চ্যাটবটে পিক আওয়ারে সামান্য স্লো হতে পারে এবং অনেক বড় টেক্সট ইনপুটের লিমিট থাকতে পারে।",
    freeUrl: "https://chat.deepseek.com"
  },
  {
    category: "coding",
    title: "GitHub Copilot vs Codeium",
    paidTool: "GitHub Copilot ($10/mo)",
    paidCost: "$10/মাস",
    freeTool: "Codeium (Individual: Free forever)",
    freeUrl: "https://codeium.com",
    verdict: "Codeium বিজয়ী!",
    reason: "ব্যক্তিগত কোডারদের জন্য কোডিয়াম ১০০% ফ্রী। এটি VS Code, JetBrains সহ প্রায় সব জনপ্রিয় কোড এডিটরে অটো-কমপ্লিশন এবং চমৎকার ইন-লাইন চ্যাট সাপোর্ট প্রদান করে যা কপাইলটের মতোই দ্রুত।",
    limitations: "কপাইলটের তুলনায় কোডিয়ামের গিটহাব ইন্টিগ্রেশন এবং টিম শেয়ারিং ফিচার কিছুটা সীমিত।",
  },
  {
    category: "design",
    title: "Midjourney AI vs Microsoft Designer & Leonardo",
    paidTool: "Midjourney Premium",
    paidCost: "$10 - $30/মাস",
    freeTool: "Leonardo.ai (Free credits daily) / MS Designer",
    freeUrl: "https://designer.microsoft.com",
    verdict: "Leonardo & MS Designer টাই!",
    reason: "মাইক্রোসফট ডিজাইনারে ডেল-ই ৩ (DALL-E 3) ইঞ্জিন ব্যবহার করে সম্পূর্ণ ফ্রীতে এইচডি ইমেজ তৈরি করা যায়। লিওনার্দো এআই-তে প্রতিদিন ১৫০টি ফ্রী ক্রেডিট দেওয়া হয় যা দিয়ে অত্যন্ত রিয়েলিস্টিক আর্ট জেনারেট করা সম্ভব।",
    limitations: "লিওনার্দো এআই-তে প্রতিদিন ক্রেডিট শেষ হলে পরের দিন পর্যন্ত অপেক্ষা করতে হবে এবং ইমেজ জেনারেশন কিছুটা সময় নেয়।"
  },
  {
    category: "presentation",
    title: "Decktopus vs Gamma App",
    paidTool: "Decktopus Pro",
    paidCost: "$15/মাস",
    freeTool: "Gamma.app (Free credits on signup)",
    freeUrl: "https://gamma.app",
    verdict: "Gamma.app বিজয়ী!",
    reason: "গামা অ্যাপে সাইন আপ করলেই ৪০০টি ফ্রী ক্রেডিট পাওয়া যায় যা দিয়ে মুহূর্তের মধ্যে প্রফেশনাল পিডিএফ, প্রেজেন্টেশন স্লাইড ও মাইক্রোসাইট তৈরি করা যায়। এটি স্লাইডের মাঝে ছবি ও চার্ট চমৎকারভাবে সাজাতে পারে।",
    limitations: "ফ্রী সংস্করণে প্রতিটি স্লাইডের নিচে 'Made with Gamma' ওয়াটারমার্ক থাকে এবং ক্রেডিট ফুরিয়ে গেলে কাস্টম প্রম্পট রান করা যায় না।"
  },
  {
    category: "video",
    title: "RunwayML vs CapCut Desktop & DaVinci",
    paidTool: "RunwayML ($15/mo)",
    paidCost: "$15/মাস",
    freeTool: "CapCut (Desktop) / DaVinci Resolve (Free)",
    freeUrl: "https://www.capcut.com",
    verdict: "CapCut ও DaVinci বিজয়ী!",
    reason: "ক্যাপকাট ডেক্সটপে জটিল ভিডিও এডিটিং, এআই সাবটাইটেল, ভয়েস চেঞ্জার এবং অটোমেশন ট্র্যাকিং সম্পূর্ণ ফ্রীতে করা যায়। এছাড়া প্রফেশনাল কালার গ্রেডিংয়ের জন্য ড্যাভিঞ্চি রিজলভ একটি বিশ্বমানের সম্পূর্ণ ফ্রী সফটওয়্যার।",
    limitations: "ক্যাপকাটের কিছু প্রিমিয়াম এআই ট্রানজিশন ব্যবহারের জন্য পেইড সাবস্ক্রিপশন প্রয়োজন হতে পারে।"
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
              <span className="text-xs font-bold uppercase tracking-wider">স্মার্ট এআই সেভিংস ক্যালকুলেটর</span>
            </div>
            
            <h3 className="text-xl sm:text-2xl font-extrabold leading-snug">
              আপনি কত টাকা অপচয় থেকে বাঁচাতে পারবেন?
            </h3>
            
            <p className="text-sm text-slate-300 max-w-xl leading-relaxed">
              নিচের টুলগুলো সিলেক্ট করুন যা আপনি পেইড সাবস্ক্রিপশনের বদলে ফ্রী অল্টারনেটিভ দিয়ে রিপ্লেস করতে চান। ম্যাজিক দেখুন!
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
                    <div className="text-[10px] text-emerald-400 font-bold mt-1.5">+${tool.premiumCost}/মাস বাঁচবে</div>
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
                <div className="text-xs text-slate-400 font-semibold mb-1">মোট প্রতি মাসে আনুমানিক সাশ্রয়:</div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 flex items-baseline gap-1">
                  <span>${totalSavedMonthly}</span>
                  <span className="text-sm font-semibold text-slate-300">/মাস</span>
                </div>
              </div>
              
              <div className="bg-emerald-500/15 border border-emerald-500/25 px-5 py-3 rounded-2xl flex items-center gap-3 w-full sm:w-auto">
                <Flame className="w-8 h-8 text-emerald-400 shrink-0 animate-bounce" />
                <div>
                  <div className="text-[10px] text-emerald-300 font-extrabold uppercase tracking-wider">বার্ষিক মোট সাশ্রয় (টাকায়)</div>
                  <div className="text-lg sm:text-xl font-black text-white">
                    ৳ {totalSavedYearlyTaka.toLocaleString("bn-BD")} টাকা!
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Directory Header with Search */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
          <div>
            <h4 className="text-sm font-bold text-slate-800">সেরা ফ্রি অল্টারনেটিভ ডিরেক্টরি তালিকা</h4>
            <p className="text-xs text-slate-400">সহজেই পেইড টুলের চমৎকার ফ্রী ও ওপেন সোর্স বিকল্পসমূহ খুঁজুন</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="টুল বা ক্যাটাগরি খুঁজুন..."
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
                    ৳ {tool.savings} সাশ্রয়
                  </span>
                </div>

                <div className="grid grid-cols-11 items-center gap-1 mb-4">
                  <div className="col-span-5 bg-slate-50 border border-slate-100 rounded-xl p-2.5 text-center">
                    <span className="text-[10px] text-slate-400 font-bold block mb-1">পেইড সাবস্ক্রিপশন</span>
                    <h5 className="text-xs font-black text-rose-600 line-clamp-1">{tool.premium}</h5>
                    <span className="text-[10px] text-slate-400 font-mono mt-0.5 block">{tool.premiumCostText}</span>
                  </div>
                  
                  <div className="col-span-1 text-center font-bold text-slate-350 text-xs">VS</div>
                  
                  <div className="col-span-5 bg-emerald-50/50 border border-emerald-100/60 rounded-xl p-2.5 text-center">
                    <span className="text-[10px] text-emerald-600 font-bold block mb-1">সেরা ফ্রি অল্টারনেটিভ</span>
                    <h5 className="text-xs font-black text-emerald-700 line-clamp-1">{tool.free}</h5>
                    <span className="text-[10px] text-emerald-500 font-extrabold mt-0.5 block">১০০% ফ্রী / ওপেন-সোর্স</span>
                  </div>
                </div>

                <div className="space-y-2 mb-4">
                  <div className="bg-slate-50/50 rounded-xl p-3 border border-slate-100 text-xs leading-relaxed text-slate-700">
                    <span className="font-bold text-slate-800 block text-[10px] uppercase mb-0.5">কেন এটি সেরা:</span>
                    {tool.pros}
                  </div>
                  <div className="bg-amber-50/40 rounded-xl p-3 border border-amber-100/40 text-xs leading-relaxed text-amber-900">
                    <span className="font-bold text-amber-800 block text-[10px] uppercase mb-0.5">মাস্টার প্রো-টিপ:</span>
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
                  <span>টুলটিতে ভিজিট করুন</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <button
                  onClick={() => handleCopyText(`Premium: ${tool.premium} -> Free Alternative: ${tool.free} (${tool.freeUrl}). Pro-Tip: ${tool.tip}`, index)}
                  className={`p-2.5 border rounded-xl transition-all cursor-pointer ${
                    copiedIndex === index 
                      ? "bg-emerald-50 border-emerald-200 text-emerald-600" 
                      : "bg-slate-50 border-slate-150 hover:bg-slate-100 text-slate-500"
                  }`}
                  title="গাইড কপি করুন"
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
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-1.5">আপনার কাজের ক্ষেত্র নির্বাচন করুন:</h4>
            <p className="text-xs text-slate-500">আপনার পেশা অনুযায়ী এআই টুলগুলোকে রুটিনে ফিট করে দেওয়া হয়েছে</p>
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
                  <span className="text-md">{role.label.split(" ")[0]}</span>
                  <span className="font-bold">{role.label.split(" ")[1]}</span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-slate-200/50 pt-3 text-xs leading-relaxed text-slate-600">
            <span className="font-bold text-slate-800">পেশার প্রোফাইল:</span> {roleData.description}
          </div>
        </div>

        {/* Timeline Header */}
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-indigo-500" />
            দৈনিক এআই-পাওয়ার্ড রুটিন পাইপলাইন (প্রতিদিন ২০+ ঘণ্টা সেভ করুন)
          </h4>
          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
            ১০০% কার্যকারী শিডিউল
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
                      <span className="text-[10px] font-bold text-slate-400">ব্যবহৃত এআই:</span>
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

                  <h5 className="text-sm font-bold text-slate-800 mb-2">নির্দিষ্ট কাজ ও কর্মপদ্ধতি:</h5>
                  <p className="text-xs text-slate-600 leading-relaxed mb-4">
                    {item.task}
                  </p>

                  <div className="bg-emerald-50/50 border border-emerald-100/50 rounded-xl p-3 text-xs text-emerald-800 flex items-center justify-between">
                    <div className="flex items-center gap-1.5 font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      সময় সাশ্রয়ী আউটপুট:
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
            এই ৮টি প্রফেশনাল এআই টুলের সরাসরি লিঙ্ক ও পরিচিতি
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { name: "Claude.ai", desc: "সেরা হিউম্যান-লাইক টেক্সট ও কোড রাইটার", url: "https://claude.ai" },
              { name: "Gamma.app", desc: "১ ক্লিকে প্রেজেন্টেশন ও স্লাইড ডেক মেকার", url: "https://gamma.app" },
              { name: "NotebookLM", desc: "গুগলের পিডিএফ স্টাডি এবং পডকাস্ট জেনারেটর", url: "https://notebooklm.google.com" },
              { name: "Grok AI", desc: "টুইটারের এক্সক্লুসিভ লাইভ ডাটা সার্চ এআই", url: "https://x.com/i/grok" },
              { name: "Gemini Image", desc: "গুগলের হাই-কোয়ালিটি নিখুঁত ইমেজ জেনারেটর", url: "https://gemini.google.com" },
              { name: "OpusClip", desc: "লং ভিডিও থেকে ১ ক্লিকে ভাইরাল শর্টস মেকার", url: "https://www.opus.pro" },
              { name: "Granola.ai", desc: "ব্যাকগ্রাউন্ডে মিটিংয়ের অটোমেটিক নোটস ট্র্যাকার", url: "https://granola.ai" },
              { name: "Wispr Flow", desc: "উইস্পার চালিত ৫ গুণ দ্রুত ভয়েস টাইপিং", url: "https://www.flowy.com" }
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
                  <div className="text-[10px] font-extrabold text-rose-500 uppercase tracking-wider mb-1.5">পেইড লিডার</div>
                  <h5 className="text-sm font-bold text-slate-800">{match.paidTool}</h5>
                  <p className="text-xs text-slate-500 mt-1">খরচ: {match.paidCost}</p>
                </div>

                <div className="bg-emerald-50/15 border border-emerald-100/40 rounded-2xl p-4">
                  <div className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-wider mb-1.5">সেরা ফ্রি অল্টারনেটিভ</div>
                  <h5 className="text-sm font-bold text-slate-800">{match.freeTool}</h5>
                  <p className="text-xs text-slate-500 mt-1">১০০% ফ্রি-টায়ার বা লাইফটাইম ফ্রি</p>
                </div>
              </div>

              {/* Detailed reason & Verdict comparison */}
              <div className="space-y-3">
                <div className="bg-indigo-50/35 border border-indigo-100/40 rounded-2xl p-4 text-xs leading-relaxed text-slate-700">
                  <span className="font-bold text-indigo-900 block text-[10px] uppercase mb-1">কেন ফ্রি সংস্করণটি বিজয়ী:</span>
                  {match.reason}
                </div>

                <div className="bg-slate-50 rounded-2xl p-4 text-xs leading-relaxed text-slate-600 border border-slate-100 flex gap-2">
                  <AlertTriangle className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-slate-700 block text-[10px] uppercase mb-0.5">ফ্রি সংস্করণের মূল সীমাবদ্ধতা:</span>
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
                    <span>ফ্রি বিকল্পটি শুরু করুন</span>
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
          কোনো কাস্টম ইনফরমেশন মডিউল পাওয়া যায়নি।
        </div>
      );
  }
}
