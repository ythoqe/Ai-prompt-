/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CategoryInfo, PromptItem } from "./types";

export const categories: CategoryInfo[] = [
  {
    id: "fundamental-logic",
    titleBangla: "১. মৌলিক ও যৌক্তিক বিশ্লেষণ",
    titleEnglish: "Fundamental & Logical Analysis",
    descriptionBangla: "যেকোনো জটিল ধারণার গভীরতম স্তরে পৌঁছাতে এবং নিজের চিন্তার যুক্তি পরীক্ষা করতে এই প্রম্পটগুলো ব্যবহার করুন।",
    iconName: "BrainCircuit"
  },
  {
    id: "decision-risk",
    titleBangla: "২. সিদ্ধান্ত গ্রহণ ও ঝুঁকি মূল্যায়ন",
    titleEnglish: "Decision Making & Risk Assessment",
    descriptionBangla: "গুরুত্বপূর্ণ সিদ্ধান্ত নেওয়ার আগে সম্ভাব্য ঝুঁকি চিহ্নিত করতে এবং সম্ভাবনা বিশ্লেষণ করতে এই প্রম্পটগুলো আপনাকে সাহায্য করবে।",
    iconName: "ShieldAlert"
  },
  {
    id: "problem-innovation",
    titleBangla: "৩. সমস্যা সমাধান ও উদ্ভাবন",
    titleEnglish: "Problem Solving & Innovation",
    descriptionBangla: "অস্পষ্ট লক্ষ্যকে স্পষ্ট করতে, ব্যর্থতা এড়াতে এবং কোনো বিষয়কে নতুন দৃষ্টিকোণ থেকে উদ্ভাবনী উপায়ে বিশ্লেষণ করতে এগুলো দারুণ কার্যকর।",
    iconName: "Lightbulb"
  },
  {
    id: "debate-perspectives",
    titleBangla: "৪. বিতর্ক ও বিকল্প দৃষ্টিকোণ",
    titleEnglish: "Debate & Alternative Perspectives",
    descriptionBangla: "নিজের বিশ্বাসের বিপরীতে চিন্তা করতে এবং একটি বিষয়কে বিভিন্ন পেশা বা ভিন্ন মানুষের দৃষ্টিভঙ্গি থেকে বিশ্লেষণ করতে এই প্রম্পটগুলো সেরা।",
    iconName: "MessageSquareDiff"
  },
  {
    id: "critical-life",
    titleBangla: "৫. অপ্রতিরোধ্য লাইফ প্রম্পট",
    titleEnglish: "Unstoppable Life & Mindset",
    descriptionBangla: "বিশ্বের সেরা চিন্তাবিদ ও লাইফ স্ট্র্যাটেজিস্টদের মতো চিন্তা করতে এবং নিজের জীবনের সুপ্ত সম্ভাবনাগুলোকে পুনরুজ্জীবিত করতে এই ৭টি শক্তিশালী প্রম্পট ব্যবহার করুন।",
    iconName: "Brain"
  },
  {
    id: "english-learning",
    titleBangla: "৬. সহজে ইংরেজি শিক্ষা",
    titleEnglish: "English Learning Accelerator",
    descriptionBangla: "গুগল জেমিনি বা চ্যাটজিপিটি-কে আপনার পার্সোনাল ল্যাঙ্গুয়েজ টিউটর বানিয়ে মাত্র কয়েক সপ্তাহে ইংরেজি শেখার ১০টি অত্যন্ত কার্যকর প্রম্পট।",
    iconName: "MessageSquareDiff"
  },
  {
    id: "excel-mastery",
    titleBangla: "৭. চাকরির জন্য Excel মাস্টারি",
    titleEnglish: "Excel Job Prep & Automation",
    descriptionBangla: "কোনো পেইড কোর্স ছাড়াই চাকরির জন্য প্রয়োজনীয় Excel-এর জটিল ফর্মুলা, ডাটা ক্লিনিং, পিভট টেবিল ও অটোমেশন শেখার ২০টি শক্তিশালী প্রম্পট।",
    iconName: "Lightbulb"
  },
  {
    id: "home-income",
    titleBangla: "৮. ঘরে বসে আয় ও ক্যারিয়ার",
    titleEnglish: "Side Hustle & Home Business",
    descriptionBangla: "২০২৬ সালে ঘরে বসে সাইড হাসেল শুরু করা, ডিজিটাল প্রোডাক্ট তৈরি করা এবং এআই-এর সহায়তায় প্যাসিভ ইনকাম সিস্টেম গড়ে তোলার ১০টি জাদুকরী প্রম্পট।",
    iconName: "BrainCircuit"
  },
  {
    id: "marketing-seo",
    titleBangla: "৯. মার্কেটিং ও AI SEO রিসোর্স",
    titleEnglish: "Marketing & AI SEO Tools",
    descriptionBangla: "বিজ্ঞাপনের টাকা ছাড়াই অর্গানিক সোশ্যাল মিডিয়া মার্কেটিং, কন্টেন্ট রি-পারপাসিং এবং ২০২৬ সালের আধুনিক এআই-চালিত এসইও করার ওয়েবসাইট ও রিসোর্স গাইড।",
    iconName: "ShieldAlert"
  },
  {
    id: "tools-resume",
    titleBangla: "১০. প্রফেশনাল রেজুমি ও ইউটিলিটি",
    titleEnglish: "AI Resume Builders & Video Tools",
    descriptionBangla: "মাত্র কয়েক সেকেন্ডে ATS-বান্ধব প্রফেশনাল সিভি তৈরি করার জন্য ৯টি ফ্রি এআই টুল এবং ভিডিও ওয়াটারমার্ক রিমুভার ব্যবহারের কার্যপদ্ধতি।",
    iconName: "Brain"
  },
  {
    id: "text-optimization",
    titleBangla: "১১. টেক্সট অপটিমাইজেশন প্রম্পট",
    titleEnglish: "Text Optimization & Writing Polish",
    descriptionBangla: "আপনার লেখাকে আরও নির্ভুল, প্রফেশনাল, পড়তে সহজ ও আকর্ষণীয় করে তুলতে চ্যাটজিপিটি বা জেমিনির জন্য ১০টি অত্যন্ত কার্যকর টেক্সট অপটিমাইজেশন প্রম্পট।",
    iconName: "FileText"
  },
  {
    id: "canva-digital-products",
    titleBangla: "১২. ক্যানভা ও ডিজিটাল প্রোডাক্ট",
    titleEnglish: "AI & Canva Digital Products",
    descriptionBangla: "ক্যানভা ডিজাইনিং, ডিজিটাল ই-বুক বা চেকলিস্ট প্রডাক্ট তৈরি এবং সেগুলোকে এআই ও ডিজিটাল মার্কেটিংয়ের সহায়তায় লাভজনক ব্যবসায় রূপান্তরের গোপন কৌশল।",
    iconName: "Palette"
  },
  {
    id: "image-generation",
    titleBangla: "১৩. এআই ইমেজ ও আর্ট এডিটিং",
    titleEnglish: "AI Image Gen & Art Editing",
    descriptionBangla: "মিডজার্নি বা ক্যানভা এআই-এর জন্য প্রফেশনাল আর্ট, ব্লার ইমেজ এইচডি করা, ব্যাকগ্রাউন্ড ও অবজেক্ট রিমুভ করার জাদুকরী এআই প্রম্পট ও মেথড।",
    iconName: "Image"
  },
  {
    id: "social-media-growth",
    titleBangla: "১৪. সোশ্যাল মিডিয়া গ্রোথ ও ভাইরাল",
    titleEnglish: "Social Media Engagement & Growth",
    descriptionBangla: "ফেসবুক, ইউটিউব ও লিংকডইন পোস্ট বা রিলে দ্রুত অর্গানিক রিচ ও এনগেজমেন্ট বাড়িয়ে ভাইরাল করার পরীক্ষিত এআই স্ট্র্যাটেজি ও কন্টেন্ট মেথড।",
    iconName: "TrendingUp"
  },
  {
    id: "free-resources",
    titleBangla: "১৫. ফ্রি ডিজিটাল মার্কেটিং রিসোর্স",
    titleEnglish: "Free Course & Drive Resource Links",
    descriptionBangla: "কোনো পেইড কোর্স ছাড়াই ক্যানভা প্রফেশনাল ডিজাইন, ফেসবুক এডস ও ডিজিটাল মার্কেটিংয়ের জন্য লাইভ ড্রাইভ ও গুগল স্প্রেডশিট মেগা রিসোর্স লিংক কালেকশন।",
    iconName: "Link2"
  },
  {
    id: "market-research",
    titleBangla: "১৬. McKinsey মার্কেট রিসার্চ",
    titleEnglish: "McKinsey Market Research Strategy",
    descriptionBangla: "১২টি প্রফেশনাল বিজনেস স্ট্র্যাটেজি ও মার্কেট অ্যানালাইসিস প্রম্পট যা আপনার ব্যবসায়ের আইডিয়াকে আরও নিখুঁত ও লাভজনক করতে সাহায্য করবে।",
    iconName: "TrendingUp"
  },
  {
    id: "ai-alternatives",
    titleBangla: "১৭. প্রিমিয়াম বনাম ফ্রি এআই টুলস",
    titleEnglish: "Premium vs Free AI Tools Guide",
    descriptionBangla: "কাজের জন্য সঠিক ফ্রি এআই অল্টারনে티브 এবং আপনার প্রোডাক্টিভিটি দ্বিগুণ করতে ৮টি অত্যন্ত বিশেষায়িত এআই টুলের কার্যকারী গাইডলাইন।",
    iconName: "Palette"
  },
  {
    id: "life-fitness",
    titleBangla: "১৮. এআই লাইফ ও ফিটনেস কোচ",
    titleEnglish: "AI Life, Fitness & Health Coach",
    descriptionBangla: "আপনার পার্সোনাল ফিটনেস, ডায়েট নিউট্রিশন, ব্যক্তিগত ফাইন্যান্স, ট্র্যাভেল প্ল্যান ও মাইন্ডসেট উন্নত করতে ৭টি শক্তিশালী লাইফ কোচ প্রম্পট।",
    iconName: "Brain"
  },
  {
    id: "grok-hustle",
    titleBangla: "১৯. Grok এআই ও সাইড হাসেল",
    titleEnglish: "Grok AI & Side Hustle Blueprint",
    descriptionBangla: "Grok এআই-এর রিয়েল-টাইম তথ্য ব্যবহার করে ঘরে বসে সাইড হাসেল শুরু করা, ডিজিটাল প্রোডাক্ট তৈরি করা ও সোশ্যাল মিডিয়া সেলস কপি তৈরির ৫টি সিক্রেট প্রম্পট।",
    iconName: "TrendingUp"
  },
  {
    id: "facebook-viral",
    titleBangla: "২০. ফেসবুক ভাইরাল পেজ গাইড",
    titleEnglish: "Viral Facebook Page Guide",
    descriptionBangla: "একটি সফল ফেসবুক পেজ রানিং করা, রিলস ও কিলার ভিজ্যুয়াল তৈরি করার কমপ্লিট স্টেপ-বাই-স্টেপ এআই ব্লু-প্রিন্ট ও প্রম্পট গাইড।",
    iconName: "TrendingUp"
  },
  {
    id: "alex-hormozi",
    titleBangla: "২১. Alex Hormozi কিলার সেলস অফার",
    titleEnglish: "Alex Hormozi Offer Blueprint",
    descriptionBangla: "Claude বা ChatGPT-এর ভেতরে Alex Hormozi স্টাইল আনলক করে অপ্রতিরোধ্য গ্র্যান্ড স্ল্যাম সেলস অফার এবং কিলার হুক তৈরি করার ৭টি আলটিমেট প্রম্পট।",
    iconName: "Brain"
  },
  {
    id: "ai-tools-list",
    titleBangla: "২২. অত্যন্ত কাজের এআই ওয়েবসাইট লিস্ট",
    titleEnglish: "Extremely Useful AI Tools Directory",
    descriptionBangla: "গান তৈরি, ইমেজ এডিট, নোট মেকিং, ৩D মডেল বা প্রোটোটাইপিংয়ের জন্য ২০+ অত্যন্ত কাজের ও আধুনিক ফ্রি এআই ওয়েবসাইট কালেকশন।",
    iconName: "Link2"
  }
];

export const promptsData: PromptItem[] = [
  // SECTION 1: Fundamental Logic
  {
    id: 1,
    title: "First-Principles Thinking (একদম গোড়া থেকে ভাবুন)!",
    shortTitleBangla: "ফার্স্ট-প্রিন্সিপল থিংকিং",
    shortTitleEnglish: "First-Principles Thinking",
    description: "যেকোনো জটিল সমস্যাকে এর মৌলিক অংশে ভেঙে ফেলুন, তারপর সেখান থেকে একদম গোড়া থেকে নতুন সমাধান তৈরি করুন।",
    category: "fundamental-logic",
    englishPrompt: "Act as a first-principles analyst. I want to solve the problem of [Your Problem]. Deconstruct this problem into its most fundamental truths and assumptions. What are the core principles of managing this effectively? From these basics, help me rebuild a completely new and effective strategy for myself.",
    placeholders: [
      {
        key: "[Your Problem]",
        labelBangla: "আপনার সমস্যাটি লিখুন",
        labelEnglish: "Your Problem / Topic",
        placeholderText: "যেমন: improving my time management skills",
        defaultValue: "improving my time management skills"
      }
    ],
    quickTipsBangla: [
      "এটি কোনো পুরনো অভ্যাসের খোলনলচে বদলে নতুন কার্যপদ্ধতি তৈরি করতে চমৎকার কাজ করে।",
      "যেকোনো ব্যবসায়িক মডেল বা দৈনন্দিন সমস্যাকে গোড়া থেকে বুঝতে এটি ব্যবহার করুন।"
    ]
  },
  {
    id: 2,
    title: "Assumption Audit (নিজের ধারণাগুলো যাচাই করুন)!",
    shortTitleBangla: "অ্যাজাম্পশন অডিট",
    shortTitleEnglish: "Assumption Audit",
    description: "আপনার যেকোনো সিদ্ধান্ত বা বিশ্বাসের পেছনে থাকা অবচেতন ধারণাগুলোকে খুঁজে বের করুন এবং সেগুলোকে কঠোরভাবে চ্যালেঞ্জ করুন।",
    category: "fundamental-logic",
    englishPrompt: "I'm making a decision about [Your Decision]. List every single assumption I am making about this. For each assumption, explain how I could test if it's true or false, and rank them by which ones are the most risky to ignore.",
    placeholders: [
      {
        key: "[Your Decision]",
        labelBangla: "আপনার সিদ্ধান্তটি লিখুন",
        labelEnglish: "Your Decision / Topic",
        placeholderText: "যেমন: quitting my job to start a business",
        defaultValue: "quitting my job to start a business"
      }
    ],
    quickTipsBangla: [
      "চাকরি পরিবর্তন, বিনিয়োগ বা নতুন ব্যবসায়িক উদ্যোগ নেওয়ার আগে এটি অত্যন্ত জরুরি।",
      "এটি আপনাকে অপ্রত্যাশিত ক্ষতি বা অন্ধবিশ্বাস থেকে রক্ষা করবে।"
    ]
  },
  {
    id: 3,
    title: "Socratic Deep Dive (সক্রেটিসের মতো গভীরে যান)!",
    shortTitleBangla: "সক্রেটিক ডিপ ডাইভ",
    shortTitleEnglish: "Socratic Deep Dive",
    description: "যেকোনো বিষয়ের মূল কারণ ও অন্তর্নিহিত সত্য খুঁজে বের করার জন্য সক্রেটিসের মতো পরপর পাঁচটি গভীর প্রশ্ন করুন।",
    category: "fundamental-logic",
    englishPrompt: "Act as a Socratic mentor. My current belief is [Your Belief]. Starting from this claim, ask me five consecutive 'why' or 'how' questions that force me to dig deeper, challenge my own premise, and uncover the root truth behind my belief.",
    placeholders: [
      {
        key: "[Your Belief]",
        labelBangla: "আপনার বিশ্বাস বা ধারণাটি লিখুন",
        labelEnglish: "Your Current Belief",
        placeholderText: "যেমন: that social media is bad for productivity",
        defaultValue: "that social media is bad for productivity"
      }
    ],
    quickTipsBangla: [
      "নিজের কোনো জোরালো মতামত বা সংস্কারকে পুনর্মূল্যায়ন করতে এটি ব্যবহার করুন।",
      "এর মাধ্যমে চ্যাটের সাথে উত্তর-প্রত্যুত্তরের মাধ্যমে চিন্তার গভীরতা বাড়ে।"
    ]
  },

  // SECTION 2: Decision & Risk
  {
    id: 5,
    title: "Devil's Proof Test (নিজের আইডিয়াকে ভুল প্রমাণের চেষ্টা করুন)!",
    shortTitleBangla: "ডেভিলস প্রুফ টেস্ট",
    shortTitleEnglish: "Devil's Proof Test",
    description: "আপনার আইডিয়াটি সম্পূর্ণ ভুল - এটি ধরে নিয়ে এর দুর্বলতা, লজিক্যাল বৈপরীত্য বা প্রমাণের অভাবগুলো কঠোরভাবে স্ক্যান করুন।",
    category: "decision-risk",
    englishPrompt: "Imagine you are my biggest critic. My idea for [Your Goal] needs to be stress-tested. Your goal is to prove that this idea is completely wrong. List all the potential flaws, logical contradictions, or missing evidence that would completely destroy my project.",
    placeholders: [
      {
        key: "[Your Goal]",
        labelBangla: "আপনার আইডিয়া বা লক্ষ্যটি লিখুন",
        labelEnglish: "Your Idea or Goal",
        placeholderText: "যেমন: launching a new fitness app",
        defaultValue: "launching a new fitness app"
      }
    ],
    quickTipsBangla: [
      "স্টার্টআপ আইডিয়া বা নতুন কোনো ফিচার বাজারে ছাড়ার আগে এই 'স্ট্রেস টেস্ট' অত্যন্ত ফলপ্রসূ।",
      "সমালোচকদের আক্রমণ আসার আগেই নিজের দুর্বল জায়গাগুলো ঠিক করে ফেলা সম্ভব।"
    ]
  },
  {
    id: 7,
    title: "Bayesian Mindset (নতুন তথ্যে বিশ্বাস বদলান)!",
    shortTitleBangla: "বেয়েশিয়ান মাইন্ডসেট",
    shortTitleEnglish: "Bayesian Mindset",
    description: "নতুন কোনো তথ্য বা প্রমাণ পাওয়ার সাথে সাথে কীভাবে আপনার পূর্বের বিশ্বাস বা সম্ভাবনাকে গাণিতিকভাবে আপডেট করা উচিত তা জানুন।",
    category: "decision-risk",
    englishPrompt: "Act as a Bayesian reasoner. My current belief about [Topic] is [Your Belief]. Now, I have new evidence: [New Evidence]. Estimate the prior and posterior probabilities of my belief being correct. Show me how my belief should logically update based on this new information.",
    placeholders: [
      {
        key: "[Topic]",
        labelBangla: "বিষয়টি লিখুন",
        labelEnglish: "Topic",
        placeholderText: "যেমন: the stock market",
        defaultValue: "the stock market"
      },
      {
        key: "[Your Belief]",
        labelBangla: "আপনার বর্তমান বিশ্বাসটি লিখুন",
        labelEnglish: "Your Current Belief",
        placeholderText: "যেমন: tech stocks will always go up",
        defaultValue: "tech stocks will always go up"
      },
      {
        key: "[New Evidence]",
        labelBangla: "প্রাপ্ত নতুন তথ্য বা প্রমাণটি লিখুন",
        labelEnglish: "New Evidence Obtained",
        placeholderText: "যেমন: a major tech company just announced record losses",
        defaultValue: "a major tech company just announced record losses"
      }
    ],
    quickTipsBangla: [
      "শেয়ার বাজার, ক্রিপ্টোকারেন্সি বা যেকোনো দ্রুত পরিবর্তনশীল খাতের সিদ্ধান্ত মূল্যায়নে দারুণ উপযোগী।",
      "জেদ বা আবেগ পরিহার করে যৌক্তিকভাবে বিশ্বাস বদলাতে শেখায়।"
    ]
  },
  {
    id: 8,
    title: "Bias & Logic Checker (নিজের আবেগ ও ভুল যুক্তি ধরুন)!",
    shortTitleBangla: "বায়াস ও লজিক চেকার",
    shortTitleEnglish: "Bias & Logic Checker",
    description: "আপনার কোনো জোরালো যুক্তির মধ্যে অবচেতনভাবে থাকা পক্ষপাত (Confirmation Bias), আবেগ বা লজিক্যাল ফ্যালাসি ধরুন।",
    category: "fundamental-logic",
    englishPrompt: "Act as a cognitive bias auditor. Review my argument on [Subject]. Analyze my reasoning for emotional biases like confirmation bias, logical fallacies, and overconfidence. Label each bias you find and suggest a more rational correction.",
    placeholders: [
      {
        key: "[Subject]",
        labelBangla: "আপনার যুক্তি বা মতামতটি লিখুন",
        labelEnglish: "Your Argument Subject",
        placeholderText: "যেমন: why I think my favorite political candidate is the best",
        defaultValue: "why I think my favorite political candidate is the best"
      }
    ],
    quickTipsBangla: [
      "সামাজিক ও রাজনৈতিক দৃষ্টিভঙ্গি বা ব্যবসায়িক তর্কাতর্কির নিরপেক্ষ মূল্যায়নে এটি ব্যবহার করুন।",
      "এটি আমাদের অন্ধবিশ্বাস বা একপেশে মনোভাব থেকে মুক্তি পেতে সাহায্য করে।"
    ]
  },

  // SECTION 3: Problem Solving & Innovation
  {
    id: 6,
    title: "Counterfactual Mirror (\"যদি এমন হতো?\")!",
    shortTitleBangla: "কাউন্টারফ্যাকচুয়াল মিরর",
    shortTitleEnglish: "Counterfactual Mirror",
    description: "অতীতে ঘটে যাওয়া কোনো ঘটনার ক্ষেত্রে যদি কিছু একটা ভিন্ন হতো, তবে ফলাফল কেমন হতো তা নিখুঁতভাবে বিশ্লেষণ করুন।",
    category: "problem-innovation",
    englishPrompt: "Analyze a recent outcome in my life: [Event or Outcome]. Describe the minimal changes in our choices or the conditions that would have completely reversed this outcome and led to success. What lessons do these counterfactuals reveal for future decisions?",
    placeholders: [
      {
        key: "[Event or Outcome]",
        labelBangla: "ঘটে যাওয়া ঘটনা বা ফলাফলটি লিখুন",
        labelEnglish: "Recent Event or Outcome",
        placeholderText: "যেমন: Our last marketing campaign failed",
        defaultValue: "Our last marketing campaign failed"
      }
    ],
    quickTipsBangla: [
      "কোনো ব্যর্থ প্রজেক্টের পোস্ট-মর্টেম বা অভিজ্ঞতা থেকে শিক্ষা নিতে এই প্রম্পটটি চমৎকার।",
      "এটি ভাগ্যের দোষ না দিয়ে সিদ্ধান্ত গ্রহণের ত্রুটিগুলো চিহ্নিত করতে সাহায্য করে।"
    ]
  },
  {
    id: 10,
    title: "Inversion Strategy (ব্যর্থতাকে উল্টে দিন)!",
    shortTitleBangla: "ইনভার্সন স্ট্র্যাটেজি",
    shortTitleEnglish: "Inversion Strategy",
    description: "কীভাবে সফল হবেন তা না ভেবে, ভাবুন কীভাবে নিশ্চিতভাবে ব্যর্থ হওয়া যায় এবং সেই ক্ষতিকর আচরণগুলো এড়ানোর নিয়ম গড়ুন।",
    category: "problem-innovation",
    englishPrompt: "My objective is [Your Objective]. Instead of planning for success, help me achieve the opposite: 'How could we absolutely guarantee that this objective fails?' List the 5 most destructive behaviors or blind spots we could have. Then, let's invert each one into a preventive rule for success.",
    placeholders: [
      {
        key: "[Your Objective]",
        labelBangla: "আপনার মূল উদ্দেশ্য বা লক্ষ্যটি লিখুন",
        labelEnglish: "Your Objective / Target",
        placeholderText: "যেমন: to have a successful product launch",
        defaultValue: "to have a successful product launch"
      }
    ],
    quickTipsBangla: [
      "কার্ল জ্যাকোবির বিখ্যাত উক্তি: 'Invert, always invert!' এর ওপর ভিত্তি করে এটি তৈরি।",
      "ব্যর্থতার বড় কারণগুলো আগেভাগেই এড়ানোর এক জাদুকরী প্রক্রিয়া এটি।"
    ]
  },
  {
    id: 11,
    title: "Problem Refiner (অস্পষ্ট লক্ষ্যকে স্পষ্ট করুন)!",
    shortTitleBangla: "প্রবলেম রিফাইনার",
    shortTitleEnglish: "Problem Refiner",
    description: "আপনার যেকোনো গোলমেলে বা অস্পষ্ট লক্ষ্যকে নির্দিষ্ট, পরিমাপযোগ্য এবং সুসংজ্ঞায়িত একটি গাণিতিক লক্ষ্য কাঠামোতে রূপান্তর করুন।",
    category: "problem-innovation",
    englishPrompt: "Take my vague goal: [My Vague Goal]. Rewrite it into a clear, measurable, and falsifiable problem statement. It should include defined stakeholders, success metrics, and clear criteria for success.",
    placeholders: [
      {
        key: "[My Vague Goal]",
        labelBangla: "আপনার অস্পষ্ট বা সাধারণ লক্ষ্যটি লিখুন",
        labelEnglish: "Your Vague Goal",
        placeholderText: "যেমন: I want to be healthier",
        defaultValue: "I want to be healthier"
      }
    ],
    quickTipsBangla: [
      "ইংরেজি প্রবাদ 'A problem well-stated is half-solved' এর বাস্তব রূপান্তর এটি।",
      "এলোমেলো বা ঝাপসা চিন্তা থেকে একদম অ্যাকশনেবল রোডম্যাপ তৈরিতে এটি প্রথম ধাপ।"
    ]
  },
  {
    id: 12,
    title: "Pre-Mortem Scan (ব্যর্থতা ঘটার আগেই খুঁজে বের করুন)!",
    shortTitleBangla: "প্রি-মর্টেম স্ক্যান",
    shortTitleEnglish: "Pre-Mortem Scan",
    description: "কল্পনা করুন ১২ মাস পর আপনার প্রজেক্টটি পুরোপুরি ধ্বংস হয়ে গেছে। এখন পেছনের কারণগুলো চিহ্নিত করে প্রতিরোধের ব্যবস্থা নিন।",
    category: "decision-risk",
    englishPrompt: "Assume my project, [Project Name], fails completely 12 months from now. Identify 10 plausible failure modes or reasons for this disaster. For each reason, suggest an early warning signal we could look for and a mitigation tactic to prevent that outcome.",
    placeholders: [
      {
        key: "[Project Name]",
        labelBangla: "আপনার প্রজেক্ট বা উদ্যোগের নাম লিখুন",
        labelEnglish: "Project / Venture Name",
        placeholderText: "যেমন: building a new website",
        defaultValue: "building a new website"
      }
    ],
    quickTipsBangla: [
      "নোবেলজয়ী ড্যানিয়েল কাহনেম্যানের মতে এটি যেকোনো বড় প্রজেক্টের ঝুঁকি কমানোর সবচেয়ে সেরা টুলের একটি।",
      "প্রজেক্ট শুরু করার সময় অতি-উত্সাহ বা অন্ধ আবেগ দূর করতে এটি দারুণ কাজ করে।"
    ]
  },
  {
    id: 13,
    title: "Causal Mapping (কারণ ও ফলাফলের সম্পর্ক বুঝুন)!",
    shortTitleBangla: "কজাল ম্যাপিং",
    shortTitleEnglish: "Causal Mapping",
    description: "যেকোনো পরিস্থিতির গভীর কারণ, চক্রাকার ফিডব্যাক লুপ এবং সেই পয়েন্টটি ম্যাপ করুন যেখানে সামান্য পরিবর্তনে দারুণ ফলাফল আসবে।",
    category: "problem-innovation",
    englishPrompt: "Create a cause-and-effect map for the situation: [Situation]. Identify upstream drivers (root causes), feedback loops (cycles), and leverage points where small interventions could yield outsized positive results.",
    placeholders: [
      {
        key: "[Situation]",
        labelBangla: "আপনার বর্তমান পরিস্থিতি বা জটিল অবস্থাটি লিখুন",
        labelEnglish: "Current Situation / Dynamic",
        placeholderText: "যেমন: low employee morale in my team",
        defaultValue: "low employee morale in my team"
      }
    ],
    quickTipsBangla: [
      "অফিসিয়াল টিম ম্যানেজমেন্ট, পারিবারিক সংকট বা প্রজেক্টের খেই হারিয়ে ফেলার পেছনে জটিল লুপগুলো ধরতে ব্যবহার করুন।",
      "এটি আপনাকে সবচেয়ে কম পরিশ্রমে সবচেয়ে বড় সমস্যা সমাধানের চাবিকাঠি দেবে।"
    ]
  },

  // SECTION 4: Debate & Perspectives
  {
    id: 4,
    title: "Steelman Challenge (বিপরীত মতকে শক্তিশালী করুন)!",
    shortTitleBangla: "স্টিলম্যান চ্যালেঞ্জ",
    shortTitleEnglish: "Steelman Challenge",
    description: "আপনার যুক্তির বিপক্ষে থাকা সবচেয়ে শক্তিশালী ও যৌক্তিক সংস্করণটি কী হতে পারে, তা তৈরি করে নিজের যুক্তির ঘাটতি পূরণ করুন।",
    category: "debate-perspectives",
    englishPrompt: "Act as an impartial philosopher. My position is [Your Position]. Build the strongest, smartest, and most logical version of the argument AGAINST my position. Then, help me revise my original view to address these powerful objections.",
    placeholders: [
      {
        key: "[Your Position]",
        labelBangla: "আপনার অবস্থান বা মতটি লিখুন",
        labelEnglish: "Your Position",
        placeholderText: "যেমন: that remote work is more productive than office work",
        defaultValue: "that remote work is more productive than office work"
      }
    ],
    quickTipsBangla: [
      "যেকোনো তর্কে জেতার সেরা উপায় হলো বিপক্ষের সবচেয়ে সেরা যুক্তিটি আগে থেকেই জেনে রাখা।",
      "এটি কোনো বিতর্কিত বিষয়ে আপনার বুদ্ধিবৃত্তিক সততা বাড়াতে সাহায্য করবে।"
    ]
  },
  {
    id: 9,
    title: "Comparative Lens (বিভিন্ন দৃষ্টিকোণ থেকে দেখুন)!",
    shortTitleBangla: "কম্পারেটিভ লেন্স",
    shortTitleEnglish: "Comparative Lens",
    description: "একই সমস্যাকে তিনটি ভিন্ন বিশ্লেষণাত্মক ফ্রেমওয়ার্ক (Cost-Benefit, Systems Thinking, Ethical Compass) দিয়ে যাচাই করুন।",
    category: "debate-perspectives",
    englishPrompt: "I need to approach a problem: [Your Problem]. Compare and contrast three different analytical frameworks for solving this: a cost-benefit analysis, a systems thinking approach, and an ethical reasoning framework. Show what each framework reveals, where they fall short, and how to synthesize the insights.",
    placeholders: [
      {
        key: "[Your Problem]",
        labelBangla: "সমস্যাটি লিখুন",
        labelEnglish: "The Problem",
        placeholderText: "যেমন: how to increase sales in my online store",
        defaultValue: "how to increase sales in my online store"
      }
    ],
    quickTipsBangla: [
      "জতিীল সিদ্ধান্ত যেখানে টাকা, সমাজ ও নৈতিকতা জড়িত, সেখানে এটি বহুমাত্রিক সমাধান দেয়।",
      "কোনো একক ফ্রেমওয়ার্কের সীমাবদ্ধতা দূর করার এটি অন্যতম উপায়।"
    ]
  },
  {
    id: 14,
    title: "Evidence Hierarchy (প্রমাণের গুণমান যাচাই করুন)!",
    shortTitleBangla: "এভিডেন্স হায়ারার্কি",
    shortTitleEnglish: "Evidence Hierarchy",
    description: "আপনার কোনো দাবির পক্ষে থাকা প্রমাণগুলোকে (ব্যক্তিগত অভিজ্ঞতা থেকে শুরু করে বিজ্ঞানসম্মত গবেষণা) শক্তি অনুযায়ী ক্রমানুসারে সাজান।",
    category: "fundamental-logic",
    englishPrompt: "My claim is [Your Claim]. List all the sources and types of evidence supporting this claim. Rank each piece of evidence by its strength (e.g., from scientific study to personal anecdote). Explain what new data would most significantly raise my confidence in this claim.",
    placeholders: [
      {
        key: "[Your Claim]",
        labelBangla: "আপনার দাবি বা বিশ্বাসটি লিখুন",
        labelEnglish: "Your Claim or Thesis",
        placeholderText: "যেমন: that intermittent fasting is the best way to lose weight",
        defaultValue: "that intermittent fasting is the best way to lose weight"
      }
    ],
    quickTipsBangla: [
      "স্বাস্থ্য সচেতনতা, বৈজ্ঞানিক বিতর্ক বা যেকোনো তত্ত্বে বিশ্বাসের সত্যতা যাচাইয়ে এই প্রম্পটটি অপরিহার্য।",
      "এটি আপনাকে শুধু অনুমানের ওপর ভিত্তি করে সিদ্ধান্ত নেওয়া থেকে বিরত রাখবে।"
    ]
  },
  {
    id: 15,
    title: "Ethical Compass (নৈতিকতার দিকে নজর দিন)!",
    shortTitleBangla: "এথিক্যাল কম্পাস",
    shortTitleEnglish: "Ethical Compass",
    description: "আপনার সিদ্ধান্তের সাথে জড়িত স্টেকহোল্ডার, নৈতিক ঝুঁকি, দ্বন্দ্ব এবং কোন সীমানা অতিক্রম করা যাবে না (Go/No-go threshold) তা নির্ধারণ করুন।",
    category: "decision-risk",
    englishPrompt: "Analyze my upcoming decision: [Decision]. Use an ethical reasoning framework to identify all stakeholders, potential harms, and value conflicts. Suggest transparent mitigation strategies and define the 'go/no-go' thresholds for this decision.",
    placeholders: [
      {
        key: "[Decision]",
        labelBangla: "আপনার সিদ্ধান্তটি লিখুন",
        labelEnglish: "Your Decision",
        placeholderText: "যেমন: to use AI to automate some jobs in my company",
        defaultValue: "to use AI to automate some jobs in my company"
      }
    ],
    quickTipsBangla: [
      "এআই ব্যবহার, কর্মী ছাঁটাই, ডাটা প্রাইভেসি বা যেকোনো সংবেদনশীল ব্যবসায়িক পলিসি নির্ধারণে এটি অবশ্যপাঠ্য।",
      "এটি ভবিষ্যতে আইনি বা সামাজিক ঝামেলা এড়াতে সাহায্য করে।"
    ]
  },
  {
    id: 16,
    title: "Role Rotation (ভিন্ন ভিন্ন পেশার মানুষের দৃষ্টিকোণ)!",
    shortTitleBangla: "রোল রোটেশন",
    shortTitleEnglish: "Role Rotation",
    description: "একই সমস্যাকে পাঁচজন ভিন্ন পেশাজীবীর (অর্থনীতিবিদ, প্রকৌশলী, মনোবিদ, নৈতিকতাবিদ এবং অপারেটর) চোখ দিয়ে নিখুঁতভাবে বিশ্লেষণ করুন।",
    category: "debate-perspectives",
    englishPrompt: "Evaluate my current challenge: [Challenge]. Analyze this challenge from the roles of five different experts: an economist, an engineer, a psychologist, an ethicist, and an operator. Summarize how each would define success and risk, and then merge their insights into one balanced plan.",
    placeholders: [
      {
        key: "[Challenge]",
        labelBangla: "আপনার বর্তমান বড় চ্যালেঞ্জটি লিখুন",
        labelEnglish: "Your Challenge / Endeavor",
        placeholderText: "যেমন: launching a new tech product for students",
        defaultValue: "launching a new tech product for students"
      }
    ],
    quickTipsBangla: [
      "কোনো সার্ভিস বা প্রডাক্ট লঞ্চ করার আগে এটি আপনাকে একটি পূর্ণাঙ্গ ৩৬০-ডিগ্রি ওভারভিউ প্রদান করবে।",
      "এটি একতরফা চিন্তাভাবনার ত্রুটি দূর করার জন্য অসম্ভব শক্তিশালী একটি পদ্ধতি।"
    ]
  },
  {
    id: 17,
    title: "Contrarian Filter (ইচ্ছাকৃতভাবে ভিন্নমত পোষণ করুন)!",
    shortTitleBangla: "কন্ট্রারিয়ান ফিল্টার",
    shortTitleEnglish: "Contrarian Filter",
    description: "আপনার ধারণার বিপরীত কোণ থেকে একটি শক্তিশালী, প্রমাণ-ভিত্তিক এবং লজিক্যাল পর্যালোচনা খাড়া করে নিজের অন্ধত্ব কাটান।",
    category: "debate-perspectives",
    englishPrompt: "Act as an intelligent contrarian. My perspective on [Topic] is [Your Perspective]. Critique my perspective from the complete opposite angle, using strong logic and data. Highlight where the dissenting voice might actually be right and I might be wrong.",
    placeholders: [
      {
        key: "[Topic]",
        labelBangla: "বিষয়টি লিখুন",
        labelEnglish: "Topic",
        placeholderText: "যেমন: the future of education",
        defaultValue: "the future of education"
      },
      {
        key: "[Your Perspective]",
        labelBangla: "আপনার দৃষ্টিভঙ্গিটি লিখুন",
        labelEnglish: "Your Perspective",
        placeholderText: "যেমন: AI will completely replace traditional teachers within ten years",
        defaultValue: "AI will completely replace traditional teachers within ten years"
      }
    ],
    quickTipsBangla: [
      "ইন্ডাস্ট্রি ট্রেন্ড, ইনভেস্টমেন্ট ডিসিশন বা বড় সামাজিক ধারণার বিপরীতে গিয়ে সত্য অন্বেষণ করতে সাহায্য করে।",
      "এর মাধ্যমে আপনার মূল ধারণার ফাঁকফোকরগুলো চমৎকারভাবে দৃশ্যমান হয়ে ওঠে।"
    ]
  },
  {
    id: 18,
    title: "Ladder of Abstraction (বড় ছবি ও ছোট ডিটেইলস)!",
    shortTitleBangla: "ল্যাডার অব অ্যাবস্ট্রাকশন",
    shortTitleEnglish: "Ladder of Abstraction",
    description: "আপনার মহৎ আইডিয়াকে সর্বোচ্চ রূপকল্প (Vision) থেকে ধাপে ধাপে একদম মাঠপর্যায়ের নির্দিষ্ট কাজ এবং দৃষ্টান্তে (Actionable Behavior) রূপান্তর করুন।",
    category: "problem-innovation",
    englishPrompt: "Take my core concept: [Concept or Idea]. Translate this concept across five levels of abstraction, from the highest-level vision down to a concrete example:\n1. Vision (The 'why')\n2. Strategy (The 'how')\n3. Process (The steps)\n4. Behavior (The actions)\n5. Example (A specific instance)",
    placeholders: [
      {
        key: "[Concept or Idea]",
        labelBangla: "আপনার আইডিয়া বা কনসেপ্টটি লিখুন",
        labelEnglish: "Your Concept or Idea",
        placeholderText: "যেমন: creating a sustainable community garden",
        defaultValue: "creating a sustainable community garden"
      }
    ],
    quickTipsBangla: [
      "বড় স্বপ্নকে ছোট ছোট দৈনিক বা সাপ্তাহিক অভ্যাসে পরিণত করার সেরা উপায়।",
      "এটি কোনো প্রজেক্ট মেম্বার বা ক্লায়েন্টকে আইডিয়া সহজ ভাষায় বোঝাতে অত্যন্ত কার্যকর।"
    ]
  },
  {
    id: 19,
    title: "Dual Debate (দুই পক্ষের হয়েই যুক্তি দিন)!",
    shortTitleBangla: "ডুয়াল ডিবেট",
    shortTitleEnglish: "Dual Debate",
    description: "একটি নির্দিষ্ট ধারণার পক্ষে ও বিপক্ষে সবচেয়ে সেরা এবং জোরালো যুক্তি দাঁড় করান। এরপর দেখুন কোনো মধ্যবর্তী সত্যটি অবিচল থাকে।",
    category: "debate-perspectives",
    englishPrompt: "Present the best possible argument FOR and AGAINST the belief that [Belief]. After presenting both sides, identify what core insight or truth remains valid from both perspectives, even amidst the disagreement.",
    placeholders: [
      {
        key: "[Belief]",
        labelBangla: "আপনার বিশ্বাস বা ধারণাটি লিখুন",
        labelEnglish: "The Belief / Statement",
        placeholderText: "যেমন: failure is essential for success",
        defaultValue: "failure is essential for success"
      }
    ],
    quickTipsBangla: [
      "এটি আপনাকে পক্ষপাতিত্বের ঊর্ধ্বে উঠে চরম দুই বিপরীত অবস্থানের মাঝেও যৌক্তিক সমন্বয় করতে শেখাবে।",
      "চিন্তাভাবনার পরিপক্বতা বাড়ানোর জন্য এই ব্রেইন-এক্সারসাইজ অতুলনীয়।"
    ]
  },
  {
    id: 20,
    title: "Meta-Reflection (নিজের চিন্তাকে নিয়ে ভাবুন)!",
    shortTitleBangla: "মেটা-রিফ্লেকশন",
    shortTitleEnglish: "Meta-Reflection",
    description: "আপনার সম্পূর্ণ যুক্তি প্রক্রিয়াকে পুনর্মূল্যায়ন করুন। আপনি নিজের কাছে কোন প্রয়োজনীয় প্রশ্নটি লুকোচ্ছেন তা খুঁজে বের করুন।",
    category: "fundamental-logic",
    englishPrompt: "Review my entire reasoning process about [Situation]. What critical question am I not asking myself? What unexamined assumption am I holding? And how could that missing question or assumption completely change my final conclusion?",
    placeholders: [
      {
        key: "[Situation]",
        labelBangla: "আপনার পরিস্থিতিটি লিখুন",
        labelEnglish: "Situation to Analyze",
        placeholderText: "যেমন: my decision to invest in a certain stock",
        defaultValue: "my decision to invest in a certain stock"
      }
    ],
    quickTipsBangla: [
      "সবচেয়ে কঠিন কিন্তু দরকারি প্রম্পট। যখন আপনি মনে করছেন আপনার সিদ্ধান্ত নিখুঁত, তখনই এটি আপনাকে নতুন অন্ধগলি চিনিয়ে দেবে।",
      "এটি আপনার নিজস্ব চিন্তার পক্ষপাত বা অন্ধবিন্দুগুলো (Blindspots) সনাক্ত করতে বিশেষভাবে কাজ করে।"
    ]
  },

  // SECTION 5: Unstoppable Life & Mindset (অপ্রতিরোধ্য লাইফ প্রম্পট)
  {
    id: 21,
    title: "Teach Me What I’ve Ignored for Too Long",
    shortTitleBangla: "উপেক্ষিত জীবন শিক্ষা",
    shortTitleEnglish: "Lessons Ignored Analysis",
    description: "আপনার জীবনের সেই গুরুত্বপূর্ণ বিষয় বা দক্ষতাগুলো খুঁজে বের করবে যা আপনি দীর্ঘদিন ধরে অবচেতনভাবে এড়িয়ে চলছেন।",
    category: "critical-life",
    englishPrompt: "Act like a brutally honest life strategist with 20+ years of experience in mindset transformation, performance optimization, and existential clarity. Your task is to identify and teach me the critical lessons, skills, and mental frameworks I’ve likely ignored or avoided for too long in my pursuit of [Your Pursuit] - things that silently limit potential, success, and fulfillment.",
    placeholders: [
      {
        key: "[Your Pursuit]",
        labelBangla: "আপনার বর্তমান সাধনা/ক্ষেত্রটি লিখুন",
        labelEnglish: "Your Pursuit/Goal",
        placeholderText: "যেমন: career growth and personal fulfillment",
        defaultValue: "career growth and personal fulfillment"
      }
    ],
    quickTipsBangla: [
      "নিজেকে আয়নায় দেখার মতো একটি প্রম্পট, যা আপনার অবচেতন ফাঁকফোকর বের করবে।",
      "ভীষণ নির্মম কিন্তু চরমভাবে কার্যকর লাইফ সেশন প্রম্পট।"
    ]
  },
  {
    id: 22,
    title: "Collapse a Year of Wisdom Into an Hour",
    shortTitleBangla: "এক বছরের জ্ঞান এক ঘণ্টায়",
    shortTitleEnglish: "Compress Year of Wisdom",
    description: "১২ মাসের গভীর জ্ঞান, বইয়ের বিষয়বস্তু, প্রবৃদ্ধি ও রূপান্তরকে একটি একক হাইপার-ফোকাসড ১ ঘণ্টার সেশনে রূপান্তর করুন।",
    category: "critical-life",
    englishPrompt: "You are a master curator of high-leverage life and business wisdom. Your job is to compress 12 months of deep insights, growth, and transformation about [Topic of Wisdom] into a single, hyper-focused 60-minute breakdown with actionable rules.",
    placeholders: [
      {
        key: "[Topic of Wisdom]",
        labelBangla: "জ্ঞানের বিষয়টি লিখুন",
        labelEnglish: "Topic of Wisdom",
        placeholderText: "যেমন: financial independence and high-performance habits",
        defaultValue: "financial independence and high-performance habits"
      }
    ],
    quickTipsBangla: [
      "বই পড়ার সময় না থাকলে বা দ্রুত কোনো ডোমেইনের অভিজ্ঞদের সারসংক্ষেপ পেতে এটি ব্যবহার করুন।"
    ]
  },
  {
    id: 23,
    title: "Show Me What School Never Did",
    shortTitleBangla: "স্কুল যা শেখায়নি",
    shortTitleEnglish: "Unschooling Real Curriculum",
    description: "প্রচলিত শিক্ষাব্যবস্থা যেসব অতিপ্রয়োজনীয় জীবনদক্ষতা আপনাকে শেখাতে ব্যর্থ হয়েছে, তা নতুন করে শেখার প্রম্পট।",
    category: "critical-life",
    englishPrompt: "Act like a revolutionary educator who builds minds, not just careers. Your mission is to re-educate me on the things school systematically failed to teach, the real curriculum for life success, meaning, and autonomy in [Specific Domain].",
    placeholders: [
      {
        key: "[Specific Domain]",
        labelBangla: "নির্দিষ্ট জীবন ক্ষেত্রটি লিখুন",
        labelEnglish: "Specific Life Domain",
        placeholderText: "যেমন: emotional intelligence, tax management and networking",
        defaultValue: "emotional intelligence, tax management and networking"
      }
    ],
    quickTipsBangla: [
      "আসল পৃথিবীর ব্যবহারিক জ্ঞান ও সামাজিক চতুরতা অর্জনে দারুণভাবে সাহায্য করে।"
    ]
  },
  {
    id: 24,
    title: "Decode How People Become Unstoppable",
    shortTitleBangla: "অপ্রতিরোধ্য হওয়ার গোপন সূত্র",
    shortTitleEnglish: "Decode Unstoppable Mindset",
    description: "মানসিকভাবে অত্যন্ত শক্তিশালী ও যেকোনো প্রতিকূলতায় অবিচল মানুষের সাইকোলজি ও দৈনিক অভ্যাস বিশ্লেষণ করুন।",
    category: "critical-life",
    englishPrompt: "Imagine you’re a peak performance psychologist mixed with a Navy SEAL mentor and world-class strategist. Your task: break down the psychology, behaviors, and rituals behind people who become 'unstoppable' when facing [Your Challenges].",
    placeholders: [
      {
        key: "[Your Challenges]",
        labelBangla: "আপনার বর্তমান বাধা/চ্যালেঞ্জটি লিখুন",
        labelEnglish: "Your Current Challenges",
        placeholderText: "যেমন: fear of failure and high academic pressure",
        defaultValue: "fear of failure and high academic pressure"
      }
    ],
    quickTipsBangla: [
      "মানসিক অবসাদ বা লক্ষ্যচ্যুতি ঘটলে নিজেকে রিচার্জ করার সেরা ইনজেকশন।"
    ]
  },
  {
    id: 25,
    title: "Teach Me Like I’m Building a Legacy",
    shortTitleBangla: "লিগেসি বিল্ডার ফ্রেমওয়ার্ক",
    shortTitleEnglish: "Legacy Architect Strategy",
    description: "শুধু সাময়িক জয় বা অর্থের জন্য নয়, বরং এমন কিছু তৈরি করা যা যুগ যুগ ধরে মানুষের উপকারে বেঁচে থাকবে।",
    category: "critical-life",
    englishPrompt: "You are a legacy architect, someone who advises world-shapers and generational thinkers. Teach me how to build not just for temporary success, but for a legacy in [Your Domain] - something that outlives me and elevates others.",
    placeholders: [
      {
        key: "[Your Domain]",
        labelBangla: "আপনার কাজের ক্ষেত্র/ডোমেইন লিখুন",
        labelEnglish: "Your Professional Domain",
        placeholderText: "যেমন: tech education and community-driven social services",
        defaultValue: "tech education and community-driven social services"
      }
    ],
    quickTipsBangla: [
      "আপনার কাজকে সাধারণ পর্যায় থেকে মহৎ শিল্প বা কালজয়ী প্রজেক্টে রূপান্তর করতে এটি ব্যবহার করুন।"
    ]
  },
  {
    id: 26,
    title: "Create Mental Models I Can’t See",
    shortTitleBangla: "অদৃশ্য মেন্টাল মডেল ডিজাইন",
    shortTitleEnglish: "Custom Invisible Mental Models",
    description: "এলিট স্তরের মানুষেরা জটিল সমস্যা বা সিদ্ধান্ত নেওয়ার সময় যে ধরনের অদৃশ্য চিন্তার ছক ব্যবহার করেন তা তৈরি করুন।",
    category: "critical-life",
    englishPrompt: "Act like a cognitive strategist trained in systems thinking, first-principles reasoning, and decision theory. Your mission: design mental models I don’t currently use or know I’m missing regarding [My Situation], the invisible tools elite thinkers use unconsciously.",
    placeholders: [
      {
        key: "[My Situation]",
        labelBangla: "আপনার পরিস্থিতি বা ক্ষেত্রটি লিখুন",
        labelEnglish: "Your Current Area of Decision",
        placeholderText: "যেমন: balancing a full-time job and a demanding startup",
        defaultValue: "balancing a full-time job and a demanding startup"
      }
    ],
    quickTipsBangla: [
      "যেকোনো গোলমেলে পরিস্থিতিতে নিরপেক্ষ ও অতি-যৌক্তিক রোডম্যাপ পেতে এটি দারুণ কার্যকর।"
    ]
  },
  {
    id: 27,
    title: "Train Me to Be Future-Proof",
    shortTitleBangla: "ভবিষ্যত-সুরক্ষিত ক্যারিয়ার",
    shortTitleEnglish: "Future-Proof Training Plan",
    description: "আগামী ২০+ বছরে এআই ও প্রযুক্তির অভাবনীয় পরিবর্তনের সাথে মানিয়ে নিজেকে সবসময় প্রাসঙ্গিক ও অদম্য রাখার ট্রেনিং নিন।",
    category: "critical-life",
    englishPrompt: "You’re a foresight expert who prepares high-performers to thrive in a rapidly changing world. Train me to become 'future-proof', adaptable, relevant, and unshakable over the next 20+ years, specifically focusing on my skill set of [My Skills].",
    placeholders: [
      {
        key: "[My Skills]",
        labelBangla: "আপনার বর্তমান দক্ষতাগুলো লিখুন",
        labelEnglish: "Your Current Skills",
        placeholderText: "যেমন: content writing, marketing, and basic python",
        defaultValue: "content writing, marketing, and basic python"
      }
    ],
    quickTipsBangla: [
      "চাকরি হারানোর ভয় দূর করতে এবং ভবিষ্যতের চাহিদাসম্পন্ন দক্ষতাগুলোর অগ্রিম প্রস্তুতি নিতে এটি অতুলনীয়।"
    ]
  },

  // SECTION 6: English Learning Accelerator (সহজে ইংরেজি শিক্ষা)
  {
    id: 28,
    title: "Daily Study Plan (দৈনিক ৭ দিনের ইংরেজি স্টাডি প্ল্যান)",
    shortTitleBangla: "৭ দিনের লার্নিং প্ল্যান",
    shortTitleEnglish: "Daily Study Plan Builder",
    description: "প্রতিদিন মাত্র ৩০ মিনিট সময় দিয়ে নতুনদের জন্য ইংরেজি বলার, শোনার, পড়ার ও লেখার একটি গোছানো গাইড তৈরি করুন।",
    category: "english-learning",
    englishPrompt: "Create a 7-day English learning plan for beginners, with [Minutes] minutes of structured study per day. Focus specifically on improving [Target Skill]. Include speaking, listening, reading, and writing practice tasks.",
    placeholders: [
      {
        key: "[Minutes]",
        labelBangla: "প্রতিদিনের অনুশীলনের সময় (মিনিট)",
        labelEnglish: "Minutes per day",
        placeholderText: "যেমন: 30",
        defaultValue: "30"
      },
      {
        key: "[Target Skill]",
        labelBangla: "প্রধান লক্ষ্য ক্ষেত্রটি লিখুন",
        labelEnglish: "Target focus skill",
        placeholderText: "যেমন: office communication and conversational vocabulary",
        defaultValue: "office communication and conversational vocabulary"
      }
    ],
    quickTipsBangla: [
      "Duolingo ডিলিট করে গুগল জেমিনি বা চ্যাটজিপিটি দিয়ে সত্যিকারের ও স্থায়ী ইংরেজি শেখার প্রথম ধাপ।"
    ]
  },
  {
    id: 29,
    title: "Essential Vocabulary List (১০০টি অতিপ্রয়োজনীয় শব্দ)",
    shortTitleBangla: "দরকারি ১০০ শব্দের তালিকা",
    shortTitleEnglish: "Essential Vocabulary List",
    description: "দৈনন্দিন জীবন ও অফিসে বারবার ব্যবহৃত হয় এমন ১০০টি দরকারি শব্দ গ্রুপ আকারে এবং ব্যবহারিক উদাহরণসহ জানুন।",
    category: "english-learning",
    englishPrompt: "Give me a list of 100 must-know English words for everyday life, specifically tailored for [My Environment], grouped by categories like food, travel, corporate terms, and conversation, with simple example sentences.",
    placeholders: [
      {
        key: "[My Environment]",
        labelBangla: "ব্যবহার ক্ষেত্রটি লিখুন",
        labelEnglish: "Your Environment",
        placeholderText: "যেমন: corporate office job and casual dining out",
        defaultValue: "corporate office job and casual dining out"
      }
    ],
    quickTipsBangla: [
      "কঠিন ও অব্যবহৃত শব্দ মুখস্থ করার চেয়ে এই দরকারি শব্দগুলো আপনাকে দ্রুত সাবলীল করবে।"
    ]
  },
  {
    id: 30,
    title: "Conversation Practice (কথোপকথন ও ভুল সংশোধন)",
    shortTitleBangla: "লাইভ কথাবন্ধু এআই",
    shortTitleEnglish: "Conversation Practice Bot",
    description: "এআই-কে একজন নেটিভ স্পিকার সাজিয়ে ৫ মিনিট চ্যাট করুন। প্রতিটি মেসেজে আপনার ভুলগুলো সে সাথে সাথে শুধরে দেবে।",
    category: "english-learning",
    englishPrompt: "Act as a native English speaker and chat with me casually about [Topic] for 5 minutes. Correct my mistakes as we talk, explaining the correct grammar rules simply in brackets.",
    placeholders: [
      {
        key: "[Topic]",
        labelBangla: "আড্ডার বিষয়বস্তু লিখুন",
        labelEnglish: "Chat Topic",
        placeholderText: "যেমন: football, current weather, and weekend plans",
        defaultValue: "football, current weather, and weekend plans"
      }
    ],
    quickTipsBangla: [
      "কথার ভুলগুলো সাথে সাথে সংশোধন করার জন্য এটি এক অলৌকিক চ্যাট থেরাপি।"
    ]
  },
  {
    id: 31,
    title: "Quick Grammar Class (গ্রামার ক্লাস ও উদাহরণ)",
    shortTitleBangla: "সহজ গ্রামার মাস্টারক্লাস",
    shortTitleEnglish: "Quick Grammar Class",
    description: "ইংরেজি ব্যাকরণের সবচেয়ে বেশি ব্যবহৃত ও জটিল নিয়মগুলো অত্যন্ত সহজ ও চমৎকার উদাহরণে শিখুন।",
    category: "english-learning",
    englishPrompt: "Explain basic English grammar rules with examples, focusing deeply on [Focus Topic], tenses, subject-verb agreement, and basic sentence structure for clear communication.",
    placeholders: [
      {
        key: "[Focus Topic]",
        labelBangla: "ব্যাকরণের প্রধান বিষয়টি লিখুন",
        labelEnglish: "Grammar topic",
        placeholderText: "যেমন: tenses and active-passive voice conversion",
        defaultValue: "tenses and active-passive voice conversion"
      }
    ],
    quickTipsBangla: [
      "বইয়ের কঠিন পরিভাষা বাদ দিয়ে একদম সোজাসাপ্টা গ্রামার আত্মস্থ করতে এটি দারুণ কাজ করে।"
    ]
  },
  {
    id: 32,
    title: "Real-Life Scenarios (বাস্তব পরিস্থিতি জয় করুন)",
    shortTitleBangla: "বাস্তব জীবন স্ক্রিপ্টস",
    shortTitleEnglish: "Real-Life Scenarios",
    description: "রেস্টুরেন্টে খাবার অর্ডার, ঠিকানা জানতে চাওয়া বা শপিংয়ের মতো রিয়েল লাইফ ঘটনাগুলো ইংরেজিতে ডিল করুন অত্যন্ত সহজে।",
    category: "english-learning",
    englishPrompt: "Teach me how to handle common real-life situations in English, specifically like [My Scenario]. Provide 10 essential phrases, templates, and common replies.",
    placeholders: [
      {
        key: "[My Scenario]",
        labelBangla: "বাস্তব পরিস্থিতিটি লিখুন",
        labelEnglish: "Your Scenario",
        placeholderText: "যেমন: ordering food at a restaurant, checking in at a hotel",
        defaultValue: "ordering food at a restaurant, checking in at a hotel"
      }
    ],
    quickTipsBangla: [
      "নতুন শহর বা কোনো বিদেশী রেস্টুরেন্টে গিয়ে ঘাবড়ে না গিয়ে আত্মবিশ্বাসের সাথে ইংরেজি বলতে এটি শিখুন।"
    ]
  },
  {
    id: 33,
    title: "Listening Practice (শোনা এবং বোঝার পরীক্ষা)",
    shortTitleBangla: "লিসেনিং অ্যান্ড টেস্ট মেকার",
    shortTitleEnglish: "Listening Practice Tester",
    description: "অনলাইন থেকে ফ্রি শিক্ষণীয় ভিডিও সাজেস্ট করে সেখান থেকে ৫টি প্রশ্নের মাধ্যমে আপনার অনুধাবন ক্ষমতা যাচাই করুন।",
    category: "english-learning",
    englishPrompt: "Recommend free English audio or video content on YouTube for beginners based on my interest in [My Interest]. Then, create 5 questions from each recommended resource to test my listening understanding.",
    placeholders: [
      {
        key: "[My Interest]",
        labelBangla: "আপনার আগ্রহের বিষয় লিখুন",
        labelEnglish: "Your Interest Area",
        placeholderText: "যেমন: tech news, startup ideas and astronomy",
        defaultValue: "tech news, startup ideas and astronomy"
      }
    ],
    quickTipsBangla: [
      "শুনে বোঝার ক্ষমতা বাড়াতে এবং এআই-এর সহায়তায় নিজে নিজে কুইজ খেলে প্রোগ্রেস মাপার দারুণ উপায়।"
    ]
  },
  {
    id: 34,
    title: "Pronunciation Coach (উচ্চারণ ও বাচনভঙ্গি কোচ)",
    shortTitleBangla: "উচ্চারণ সংশোধনী কোচ",
    shortTitleEnglish: "Pronunciation Coach",
    description: "আপনার উচ্চারণ ঠিক করতে এবং স্বাভাবিক নেটিভদের মতো টান আনতে জোরে জোরে পড়ার মতো স্ক্রিপ্ট ও পরামর্শ নিন।",
    category: "english-learning",
    englishPrompt: "Help me improve my English pronunciation. Give me simple sentences based on [Context] to read aloud and point out exactly how I can sound more natural, neutral, and clear.",
    placeholders: [
      {
        key: "[Context]",
        labelBangla: "আপনার ব্যবহারের ক্ষেত্র লিখুন",
        labelEnglish: "Usage context",
        placeholderText: "যেমন: giving a team introduction or attending a client meeting",
        defaultValue: "giving a team introduction or attending a client meeting"
      }
    ],
    quickTipsBangla: [
      "উচ্চারণ নিয়ে হীনমন্যতা কাটাতে এবং স্মার্টলি কথা বলার প্র্যাকটিসে এই প্রম্পটটি অতুলনীয়।"
    ]
  },
  {
    id: 35,
    title: "Writing Booster (ইংরেজি ইমেইল ও লেখালেখি বুস্টার)",
    shortTitleBangla: "রাইটিং বুস্টার ও রি-রাইটার",
    shortTitleEnglish: "Writing Booster Bot",
    description: "খুব সাধারণ ইংরেজি বাক্যকে প্রফেশনাল কর্পোরেট ইমেইল বা সুন্দর সোশ্যাল মিডিয়া ক্যাপশনে রূপান্তর করে নিন।",
    category: "english-learning",
    englishPrompt: "Give me short writing tasks for beginners, such as [Task Type]. Once I paste my raw draft, correct my grammar, elevate the vocabulary, and show me a side-by-side comparison.",
    placeholders: [
      {
        key: "[Task Type]",
        labelBangla: "কী ধরনের লেখা তা লিখুন",
        labelEnglish: "Writing task type",
        placeholderText: "যেমন: writing a formal sick leave email or introducing myself to a new team member",
        defaultValue: "writing a formal sick leave email or introducing myself to a new team member"
      }
    ],
    quickTipsBangla: [
      "অফিসের ইমেইল পাঠানোর আগে এআই-এর কাছে সেটি ডাবল-চেক ও পলিশ করিয়ে নেওয়ার জাদুকরী ফর্মুলা।"
    ]
  },
  {
    id: 36,
    title: "Common Mistakes Fixer (কমন ভুল সংশোধন গাইড)",
    shortTitleBangla: "ভাষা ভিত্তিক সাধারণ ভুলসমূহ",
    shortTitleEnglish: "Common Mistakes Auditor",
    description: "বাঙালি বা অন্য ভাষাভাষীরা সচরাচর ইংরেজিতে যে সব অদ্ভুত ভুল করে থাকে, সেগুলো চিহ্নিত করে তা থেকে বাঁচার উপায়।",
    category: "english-learning",
    englishPrompt: "List the 15 most common mistakes [Language/Learner Type] learners make in English, explain why they happen (due to mother tongue influence), and show me how to avoid them easily.",
    placeholders: [
      {
        key: "[Language/Learner Type]",
        labelBangla: "আপনার মাতৃভাষা বা লার্নার ধরন লিখুন",
        labelEnglish: "Language background",
        placeholderText: "যেমন: Bengali speaker",
        defaultValue: "Bengali speaker"
      }
    ],
    quickTipsBangla: [
      "আমরা অনেক সময় অজান্তেই আক্ষরিক অনুবাদ করে যে ভুলগুলো করি, তা চিরতরে বন্ধ হবে।"
    ]
  },
  {
    id: 37,
    title: "Confidence Trainer (একাকী আত্মবিশ্বাস বাড়ানোর উপায়)",
    shortTitleBangla: "দৈনিক স্পিকিং চ্যালেঞ্জ",
    shortTitleEnglish: "Confidence Builder Solo Challenges",
    description: "কোনো পার্টনার ছাড়াই ঘরে একা একা আয়নার সামনে দাঁড়িয়ে প্রতিদিন ৩ মিনিট ইংরেজি বলার অসাধারণ কিছু চ্যালেঞ্জ নিন।",
    category: "english-learning",
    englishPrompt: "Give me daily speaking challenges about [Interests] that I can practice alone for 3 minutes to build confidence, even without a partner. Include criteria to evaluate myself.",
    placeholders: [
      {
        key: "[Interests]",
        labelBangla: "আপনার ভালোলাগার বিষয়বস্তু লিখুন",
        labelEnglish: "Your personal interests",
        placeholderText: "যেমন: future tech, my daily lessons and books I read",
        defaultValue: "future tech, my daily lessons and books I read"
      }
    ],
    quickTipsBangla: [
      "ইংরেজি জানার পরও মুখে জড়তা থাকার কারণে যারা বলতে পারেন না, তাদের জন্য একটি মহা-ঔষধ।"
    ]
  },

  // SECTION 7: Excel Job Prep & Automation (Excel মাস্টারি)
  {
    id: 38,
    title: "৯ দিনের চাকরির উপযোগী Excel রোডম্যাপ",
    shortTitleBangla: "৯ দিনের Excel লার্নিং প্ল্যান",
    shortTitleEnglish: "9-Day Excel Roadmap",
    description: "অফিসের রিয়েল কাজের জন্য প্রয়োজনীয় VLOOKUP, পিভট টেবিল, ডাটা অ্যানালাইসিস ইত্যাদির ৯ দিনের চমৎকার অ্যাকশন প্ল্যান।",
    category: "excel-mastery",
    englishPrompt: "Create a 9-day Excel learning plan for job purposes, focusing on formulas, data analysis, and reporting. Each day should have 30 minutes of structured practice tailored for a [Job Role] role.",
    placeholders: [
      {
        key: "[Job Role]",
        labelBangla: "চাকরির পদের নাম লিখুন",
        labelEnglish: "Job Position",
        placeholderText: "যেমন: Corporate Sales Officer or Finance Assistant",
        defaultValue: "Corporate Sales Officer or Finance Assistant"
      }
    ],
    quickTipsBangla: [
      "অফিস ফোকাসড দ্রুত Excel শেখার চূড়ান্ত রোডম্যাপ।"
    ]
  },
  {
    id: 39,
    title: "গুরুত্বপূর্ণ ৫০টি Excel ফর্মুলা গাইড",
    shortTitleBangla: "৫০টি দরকারি Excel ফর্মুলা",
    shortTitleEnglish: "50 Must-Know Excel Formulas",
    description: "অফিসের কাজের জন্য সবচেয়ে বেশি ব্যবহৃত ৫০টি প্রয়োজনীয় ফর্মুলার ক্যাটাগরি অনুযায়ী উদাহরণসহ কুইক গাইড।",
    category: "excel-mastery",
    englishPrompt: "Give me a list of 50 must-know Excel formulas for office work, grouped by categories like finance, HR, data management, and [Niche Category] tasks.",
    placeholders: [
      {
        key: "[Niche Category]",
        labelBangla: "আপনার ক্যাটাগরি বা বিভাগ লিখুন",
        labelEnglish: "Niche department",
        placeholderText: "যেমন: Inventory, Marketing, or Finance",
        defaultValue: "Inventory, Marketing, or Finance"
      }
    ],
    quickTipsBangla: [
      "অফিসে সবচেয়ে বেশি ব্যবহৃত ফর্মুলাগুলো এক নজরে আয়ত্ত করার শর্টকাট শিট।"
    ]
  },
  {
    id: 40,
    title: "রিয়েল লাইফ অফিস সিনারিও প্র্যাকটিস",
    shortTitleBangla: "বাস্তব অফিস প্রজেক্ট গাইড",
    shortTitleEnglish: "Real Job Excel Tasks Guide",
    description: "অফিসের রিয়েল কাজ যেমন অ্যাটেনডেন্স ট্র্যাক, সেলস রিপোর্ট বা বাজেট শিট তৈরির প্র্যাকটিক্যাল গাইড।",
    category: "excel-mastery",
    englishPrompt: "Teach me how to handle real job-related Excel tasks like [Task Description] with step-by-step guidance, data tables, and expected formulas.",
    placeholders: [
      {
        key: "[Task Description]",
        labelBangla: "কাজের বিষয় লিখুন",
        labelEnglish: "Task Description",
        placeholderText: "যেমন: employee attendance tracking, payroll, or monthly sales performance reporting",
        defaultValue: "employee attendance tracking, payroll, or monthly sales performance reporting"
      }
    ],
    quickTipsBangla: [
      "তাত্ত্বিক ফর্মুলা মুখস্থ না করে সরাসরি রিয়েল কাজ শেখার সেরা প্রম্পট।"
    ]
  },
  {
    id: 41,
    title: "ডাটা ক্লিনিং প্র্যাকটিস ও মেসি ডাটা সর্ট",
    shortTitleBangla: "ডাটা ক্লিনিং প্র্যাকটিস মেকার",
    shortTitleEnglish: "Data Cleaning Practice Guide",
    description: "এলোমেলো বা মেসি ডাটাকে TRIM, CLEAN, Text-to-Columns ব্যবহার করে একদম নিখুঁত ও সুন্দর করার চমৎকার প্র্যাকটিস সেশন।",
    category: "excel-mastery",
    englishPrompt: "Create a practice exercise where I need to clean and organize messy data using Excel functions like [Functions] and Text-to-Columns. Include a table of raw messy data.",
    placeholders: [
      {
        key: "[Functions]",
        labelBangla: "ফর্মুলার নামসমূহ লিখুন",
        labelEnglish: "Excel functions",
        placeholderText: "যেমন: TRIM, CLEAN, UPPER, LOWER and PROPER",
        defaultValue: "TRIM, CLEAN, UPPER, LOWER and PROPER"
      }
    ],
    quickTipsBangla: [
      "ডাটা সায়েন্স বা অ্যানালিস্ট জবের জন্য ডাটা ক্লিনিং অন্যতম চাহিদাসম্পন্ন স্কিল।"
    ]
  },
  {
    id: 42,
    title: "চার্ট ও প্রেজেন্টেশন-রেডি ড্যাশবোর্ড",
    shortTitleBangla: "প্রফেশনাল ড্যাশবোর্ড মেকিং",
    shortTitleEnglish: "Professional Charts & Dashboard",
    description: "আপনার সেলস বা পারফরম্যান্স রিপোর্টের চমৎকার গ্রাফিক্যাল ভিজ্যুয়ালাইজেশন ও ড্যাশবোর্ড তৈরির চূড়ান্ত প্রম্পট।",
    category: "excel-mastery",
    englishPrompt: "Explain how to create professional Excel charts and dashboards for presenting [Report Type] reports. Include tips for making them visually clear, minimalistic, and executive-ready.",
    placeholders: [
      {
        key: "[Report Type]",
        labelBangla: "রিপোর্টের বিষয় লিখুন",
        labelEnglish: "Type of Report",
        placeholderText: "যেমন: quarterly sales performance or HR team productivity",
        defaultValue: "quarterly sales performance or HR team productivity"
      }
    ],
    quickTipsBangla: [
      "অফিসে বসের সামনে সুন্দর চার্ট বা ড্যাশবোর্ড উপস্থাপন করতে এটি ভীষণ সাহায্য করবে।"
    ]
  },
  {
    id: 43,
    title: "Worksheet Auditor (শিট ও ফর্মুলার ভুল সংশোধন)",
    shortTitleBangla: "Excel ফর্মুলা ও ভুল চেকার",
    shortTitleEnglish: "Excel Formula Error Auditor",
    description: "আপনার তৈরি করা কোনো জটিল Excel ফর্মুলার ভুল ধরা এবং সেটিকে আরও দ্রুত ও নির্ভুল করার উপায় জানুন।",
    category: "excel-mastery",
    englishPrompt: "Review my Excel formula or worksheet dynamic: [My Formula]. Identify potential errors or inefficiency and suggest improvements to make it run faster.",
    placeholders: [
      {
        key: "[My Formula]",
        labelBangla: "আপনার ফর্মুলাটি পেস্ট করুন",
        labelEnglish: "Your Excel Formula",
        placeholderText: "যেমন: =VLOOKUP(A2, B:D, 3, FALSE) inside 50,000 rows",
        defaultValue: "=VLOOKUP(A2, B:D, 3, FALSE) inside 50,000 rows"
      }
    ],
    quickTipsBangla: [
      "বড় ফাইলে ফর্মুলা হ্যাং হওয়া বা ভুল রেজাল্ট এড়াতে এটি ব্যবহার করুন।"
    ]
  },
  {
    id: 44,
    title: "শর্টকাট মাস্টার (কাজ সুপারফাস্ট করার ৩০টি কিলার শর্টকাট)",
    shortTitleBangla: "কিলার Excel শর্টকাটস",
    shortTitleEnglish: "Excel Shortcuts Master Sheet",
    description: "মাউস ছাড়া কেবল কী-বোর্ড দিয়ে লাইটনিং স্পিডে Excel পরিচালনা করার ৩০টি কিলার শর্টকাট।",
    category: "excel-mastery",
    englishPrompt: "Give me a list of 30 essential Excel keyboard shortcuts for faster work on [System Type], categorized by navigation, formatting, and data management.",
    placeholders: [
      {
        key: "[System Type]",
        labelBangla: "অপারেটিং সিস্টেম টাইপ লিখুন",
        labelEnglish: "OS System",
        placeholderText: "যেমন: Windows (highly preferred) or Mac",
        defaultValue: "Windows (highly preferred) or Mac"
      }
    ],
    quickTipsBangla: [
      "অফিস কলিগ বা বসের সামনে মাউস ছাড়া কাজ করে নিজেকে একজন এক্সপার্ট প্রমাণ করতে এগুলো ব্যবহার করুন।"
    ]
  },
  {
    id: 45,
    title: "Pivot Table মাস্টার ক্লাস",
    shortTitleBangla: "পিভট টেবিল মাস্টারি গাইড",
    shortTitleEnglish: "Pivot Table Mastery",
    description: "হাজার হাজার রো বা কলামের বিশাল ডাটাকে কয়েক সেকেন্ডে নিখুঁতভাবে বিশ্লেষণ ও সারাংশ বানানোর সেরা গাইড।",
    category: "excel-mastery",
    englishPrompt: "Teach me how to create and use Pivot Tables for summarizing large datasets. Include specific examples for [Industry Name] data analytics.",
    placeholders: [
      {
        key: "[Industry Name]",
        labelBangla: "ইন্ডাস্ট্রি বা খাতের নাম লিখুন",
        labelEnglish: "Industry Name",
        placeholderText: "যেমন: E-commerce sales, Retail Store inventory, or HR employee data",
        defaultValue: "E-commerce sales, Retail Store inventory, or HR employee data"
      }
    ],
    quickTipsBangla: [
      "পিভট টেবিল ছাড়া কোনো প্রফেশনাল ডাটা অ্যানালাইসিস পূর্ণতা পায় না।"
    ]
  },
  {
    id: 46,
    title: "Conditional Formatting ( KPIs ও ট্রেন্ড হাইলাইটার)",
    shortTitleBangla: "কন্ডিশনাল ফরম্যাটিং গাইড",
    shortTitleEnglish: "Conditional Formatting Guide",
    description: "অফিসের শিটে নির্দিষ্ট ডাটা, ডুপ্লিকেট শব্দ, লাভ-ক্ষতির মার্জিন বা ভুলগুলো স্বয়ংক্রিয়ভাবে কালার হাইলাইট করার নিয়ম।",
    category: "excel-mastery",
    englishPrompt: "Explain how to use Conditional Formatting to highlight trends, errors, duplicates, and KPIs in Excel using [Condition Rule] logic.",
    placeholders: [
      {
        key: "[Condition Rule]",
        labelBangla: "নির্দিষ্ট ফরম্যাটিং কন্ডিশন লিখুন",
        labelEnglish: "Condition logic",
        placeholderText: "যেমন: highlight cell values greater than average or duplicate emails",
        defaultValue: "highlight cell values greater than average or duplicate emails"
      }
    ],
    quickTipsBangla: [
      "ডাটা কলামগুলো থেকে ভিজ্যুয়ালি গুরুত্বপূর্ণ ইনফরমেশন দ্রুত বের করার দুর্দান্ত উপায়।"
    ]
  },
  {
    id: 47,
    title: "VLOOKUP বনাম XLOOKUP মাস্টার ক্লাস",
    shortTitleBangla: "সব Lookup ফর্মুলার তুলনা",
    shortTitleEnglish: "VLOOKUP vs XLOOKUP Analysis",
    description: "VLOOKUP, HLOOKUP, INDEX-MATCH এবং আধুনিক XLOOKUP-এর মধ্যে নিখুঁত পার্থক্য ও ব্যবহারের বাস্তব উদাহরণ।",
    category: "excel-mastery",
    englishPrompt: "Compare VLOOKUP, HLOOKUP, INDEX-MATCH, and XLOOKUP with examples. Show exactly when to use which one for [Search Topic] search.",
    placeholders: [
      {
        key: "[Search Topic]",
        labelBangla: "ডাটা সার্চের ধরণ লিখুন",
        labelEnglish: "Lookup scenario",
        placeholderText: "যেমন: searching employee salaries from separate worksheets",
        defaultValue: "searching employee salaries from separate worksheets"
      }
    ],
    quickTipsBangla: [
      "ইন্টারভিউতে Excel নিয়ে প্রশ্ন করা হলে এই Lookup ফর্মুলাগুলো জিজ্ঞেস করার সম্ভাবনা সবচেয়ে বেশি!"
    ]
  },

  // SECTION 8: Side Hustle & Home Business (ঘরে বসে আয় ও ক্যারিয়ার)
  {
    id: 48,
    title: "Find the Best Work-from-Home Ideas in 2026",
    shortTitleBangla: "ঘরে বসে আয়ের সেরা উপায়",
    shortTitleEnglish: "WFH Ideas 2026 Finder",
    description: "২০২৬ সালে কোন কাজগুলো ঘরে বসে বেশি চাহিদা ও আয় দেবে, তার কাস্টম তালিকা জেনারেট করুন।",
    category: "home-income",
    englishPrompt: "List 10 realistic and high-demand ways to make money from home in 2026. Prioritize ideas that fit [My Profile]. Discuss setup costs and potential earnings.",
    placeholders: [
      {
        key: "[My Profile]",
        labelBangla: "আপনার সংক্ষিপ্ত প্রোফাইল লিখুন",
        labelEnglish: "Your profile / skillset",
        placeholderText: "যেমন: a university student with 4 hours of free time daily and basic video editing skills",
        defaultValue: "a university student with 4 hours of free time daily and basic video editing skills"
      }
    ],
    quickTipsBangla: [
      "নিজের ক্যারিয়ার ও সময় অনুযায়ী ঘরে বসে হালাল আয়ের সেরা গাইড।"
    ]
  },
  {
    id: 49,
    title: "Pick the Right Side Hustle for You",
    shortTitleBangla: "ব্যক্তিগত লাভজনক সাইড হাসেল",
    shortTitleEnglish: "Personalized Side Hustle Finder",
    description: "আপনার আগ্রহ, শখ ও স্কিলের উপর ভিত্তি করে সবচেয়ে লাভজনক ৫টি অনলাইন সাইড হাসেল বেছে নিন।",
    category: "home-income",
    englishPrompt: "Based on my interests and expertise in [Topics], suggest 5 online side hustles with the highest income potential and low start-up friction.",
    placeholders: [
      {
        key: "[Topics]",
        labelBangla: "আপনার আগ্রহ ও দক্ষতার ক্ষেত্রগুলো লিখুন",
        labelEnglish: "Your interests / expertise",
        placeholderText: "যেমন: health, coding, cooking, or content writing",
        defaultValue: "health, coding, cooking, or content writing"
      }
    ],
    quickTipsBangla: [
      "অন্যদের কপি না করে নিজের প্যাসন অনুযায়ী পারফেক্ট ক্যারিয়ার বাছাইয়ের চমৎকার প্রম্পট।"
    ]
  },
  {
    id: 50,
    title: "Set Up Your Home Income System",
    shortTitleBangla: "কম খরচে ব্যবসা শুরু চেকলিস্ট",
    shortTitleEnglish: "Low Investment Setup Checklist",
    description: "খুব কম খরচে বা নামমাত্র বাজেটে কীভাবে আপনার প্রথম ঘরোয়া সাইড বিজনেস লঞ্চ করবেন তার পরিপূর্ণ চেকলিস্ট।",
    category: "home-income",
    englishPrompt: "Create a simple setup checklist to start [Side Hustle Name] from home with low investment. Include recommended free tools, software, and hardware.",
    placeholders: [
      {
        key: "[Side Hustle Name]",
        labelBangla: "সাইড হাসেলটির নাম লিখুন",
        labelEnglish: "Your Side Hustle Name",
        placeholderText: "যেমন: social media agency, print on demand, or blogging",
        defaultValue: "social media agency, print on demand, or blogging"
      }
    ],
    quickTipsBangla: [
      "পরিকল্পনাতেই সময় নষ্ট না করে প্রথম দিনেই অ্যাকশনে নামার জন্য রেডিমেড গাইড।"
    ]
  },
  {
    id: 51,
    title: "Create a Digital Product to Sell",
    shortTitleBangla: "বিক্রিযোগ্য ডিজিটাল প্রোডাক্ট মেকিং",
    shortTitleEnglish: "Digital Product Idea Generator",
    description: "বই, টেমপ্লেট বা কোর্স - একবার বানিয়ে সারাজীবন প্যাসিভ ইনকাম করার জন্য ট্রেন্ডিং ডিজিটাল প্রোডাক্টের আইডিয়া জেনারেটর।",
    category: "home-income",
    englishPrompt: "Generate ideas for a high-demand digital product I can sell online based on trending problems in [Niche Area]. Outline the product structure.",
    placeholders: [
      {
        key: "[Niche Area]",
        labelBangla: "আপনার কাজের বা নিছের নাম লিখুন",
        labelEnglish: "Target niche area",
        placeholderText: "যেমন: Excel templates for small business owners or Notion planners for students",
        defaultValue: "Excel templates for small business owners or Notion planners for students"
      }
    ],
    quickTipsBangla: [
      "ম্যানুফ্যাকচারিং বা শিপিং খরচ ছাড়াই সম্পূর্ণ লাভজনক একটি প্রোডাক্ট তৈরির বুদ্ধিমান প্রম্পট।"
    ]
  },
  {
    id: 52,
    title: "Build an AI-Powered Online Store",
    shortTitleBangla: "AI-চালিত ড্রপশিপিং/ই-কমার্স",
    shortTitleEnglish: "AI powered E-commerce Setup",
    description: "AI দিয়ে লাভজনক প্রোডাক্ট খোঁজা, ডিজাইন, লিস্টিং ও বিজ্ঞাপন তৈরি করে সম্পূর্ণ অটোমেটেড ই-কমার্স বিজনেস করুন।",
    category: "home-income",
    englishPrompt: "Help me set up an eCommerce store using AI tools to handle product research, design, and marketing for selling [Product Category] online.",
    placeholders: [
      {
        key: "[Product Category]",
        labelBangla: "প্রোডাক্ট ক্যাটাগরি বা ধরণ লিখুন",
        labelEnglish: "Product Category",
        placeholderText: "যেমন: eco-friendly customized wooden home decor items",
        defaultValue: "eco-friendly customized wooden home decor items"
      }
    ],
    quickTipsBangla: [
      "প্রোডাক্ট ও মার্কেটিংয়ের এআই টুলস ব্যবহার করে কয়েক ঘণ্টায় শপ রেডি করুন।"
    ]
  },
  {
    id: 53,
    title: "Start a Faceless YouTube Channel",
    shortTitleBangla: "মুখ না দেখিয়ে ইউটিউব চ্যানেল",
    shortTitleEnglish: "Faceless YouTube Strategy",
    description: "ক্যামেরার সামনে না এসে বা ভয়েস না দিয়েও ঘরে বসে ইউটিউব চ্যানেল চালিয়ে অর্থ আয়ের প্রফেশনাল প্ল্যান ও স্ক্রিপ্ট স্ট্র্যাটেজি।",
    category: "home-income",
    englishPrompt: "Plan a YouTube channel I can run anonymously from home about [Video Topic], including viral content ideas, video structure, and monetization strategy.",
    placeholders: [
      {
        key: "[Video Topic]",
        labelBangla: "চ্যানেলের প্রধান ক্যাটাগরি বা বিষয় লিখুন",
        labelEnglish: "Video Topic/Theme",
        placeholderText: "যেমন: dark psychological facts or coding and automation tools",
        defaultValue: "dark psychological facts or coding and automation tools"
      }
    ],
    quickTipsBangla: [
      "ক্যামেরার সামনে কথা বলতে লজ্জাবোধ বা দ্বিধা থাকলে এই প্রম্পট আপনার ইউটিউবার হওয়ার স্বপ্ন সত্যি করবে।"
    ]
  },
  {
    id: 54,
    title: "Monetize Your Skills with Freelancing",
    shortTitleBangla: "দক্ষতা অনুযায়ী ফ্রিল্যান্স সার্ভিস",
    shortTitleEnglish: "Freelance Gig Optimizer",
    description: "আপনার স্কিল অনুযায়ী কোন ফ্রিল্যান্স প্ল্যাটফর্মে (Fiverr/Upwork) কোন কাজ অফার করলে দ্রুত কাজ পাবেন, তা সাজেস্ট করবে।",
    category: "home-income",
    englishPrompt: "Identify the best freelancing platforms and gigs I can offer from home based on my skills in [My Skills list]. Draft a high-converting gig proposal.",
    placeholders: [
      {
        key: "[My Skills list]",
        labelBangla: "আপনার দক্ষতাগুলো কমা দিয়ে লিখুন",
        labelEnglish: "Your skills list",
        placeholderText: "যেমন: copy writing, translation, and custom spreadsheet design",
        defaultValue: "copy writing, translation, and custom spreadsheet design"
      }
    ],
    quickTipsBangla: [
      "প্রথম অর্ডার পেতে এবং ক্লায়েন্টদের আকৃষ্ট করার উপযোগী একটি প্রফেশনাল প্রোফাইল ও গিগ তৈরির কৌশল।"
    ]
  },
  {
    id: 55,
    title: "Create Passive Income with Affiliate Marketing",
    shortTitleBangla: "অর্গানিক এফিলিয়েট মার্কেটিং গাইড",
    shortTitleEnglish: "Affiliate Marketing Roadmap",
    description: "সামাজিক যোগাযোগ মাধ্যমগুলোতে প্রফেশনাল প্রোডাক্ট রিভিউর মাধ্যমে অর্গানিক উপায়ে এফিলিয়েট কমিশন আয়ের অ্যাকশন প্ল্যান।",
    category: "home-income",
    englishPrompt: "Generate a step-by-step plan to earn affiliate commissions from home by promoting [Product Niche Name] products organically on social media.",
    placeholders: [
      {
        key: "[Product Niche Name]",
        labelBangla: "প্রোডাক্টের ক্যাটাগরি লিখুন",
        labelEnglish: "Affiliate Product Niche",
        placeholderText: "যেমন: budget mechanical keyboards or tech gadgets for desk setup",
        defaultValue: "budget mechanical keyboards or tech gadgets for desk setup"
      }
    ],
    quickTipsBangla: [
      "পেইড বিজ্ঞাপনের টাকা ছাড়াই সোশ্যাল মিডিয়া ব্যবহার করে সেল জেনারেট করার দারুণ রোডম্যাপ।"
    ]
  },
  {
    id: 56,
    title: "Use AI to Run Everything on Autopilot",
    shortTitleBangla: "এআই দিয়ে বিজনেস অটোমেশন",
    shortTitleEnglish: "AI Autopilot Tools List",
    description: "আপনার ওয়েবসাইটের কন্টেন্ট রাইটিং, ইমেইল, কাস্টমার সাপোর্ট ও সেলস ফানেলকে স্বয়ংক্রিয়ভাবে কন্ট্রোল করার এআই টুলের কাস্টম গাইড।",
    category: "home-income",
    englishPrompt: "List AI tools and step-by-step automation processes to run content creation, customer emails, and support on autopilot for [My Business Type].",
    placeholders: [
      {
        key: "[My Business Type]",
        labelBangla: "আপনার ব্যবসার ধরন লিখুন",
        labelEnglish: "Business Type",
        placeholderText: "যেমন: online course academy or dropshipping watch store",
        defaultValue: "online course academy or dropshipping watch store"
      }
    ],
    quickTipsBangla: [
      "একা একা পুরো টিম পরিচালনা করার অসম্ভবকে সম্ভব করার এআই অটোমেশন টিপস।"
    ]
  },
  {
    id: 57,
    title: "Scale from 0 Taka to 1 Lakh Taka/month",
    shortTitleBangla: "১ লাখ টাকা আয়ের আল্টিমেট রোডম্যাপ",
    shortTitleEnglish: "Zero to 1 Lakh Roadmap",
    description: "খুব কম সময় দিয়েও কীভাবে ধীরে ধীরে দৈনিক ও সাপ্তাহিক কাজের মাধ্যমে মাসে ১ লাখ টাকা ইনকাম পর্যন্ত পৌঁছানো যায়, তার অ্যাকশন প্ল্যান।",
    category: "home-income",
    englishPrompt: "Build a logical, numbers-backed roadmap to grow my home income from scratch to 1 Lakh Taka per month inside [Months] months, with [Hours] hours daily work.",
    placeholders: [
      {
        key: "[Months]",
        labelBangla: "কত মাসের মধ্যে লক্ষ্য অর্জন করতে চান?",
        labelEnglish: "Target months to scale",
        placeholderText: "যেমন: 6 or 12",
        defaultValue: "6"
      },
      {
        key: "[Hours]",
        labelBangla: "প্রতিদিন কত ঘণ্টা কাজ করতে পারবেন?",
        labelEnglish: "Daily working hours limit",
        placeholderText: "যেমন: 2 or 4",
        defaultValue: "3"
      }
    ],
    quickTipsBangla: [
      "বাস্তবসম্মত ক্যালকুলেশন ও রোডম্যাপ যা আপনাকে প্রতিদিনের কাজের ছোট ছোট লক্ষ্য নির্ধারণে সাহায্য করবে।"
    ]
  },

  // SECTION 9: Organic Marketing & AI SEO (মার্কেটিং ও AI SEO রিসোর্স)
  {
    id: 58,
    title: "Content Idea Generator (৩০টি সোশ্যাল মিডিয়া পোস্ট)",
    shortTitleBangla: "৩০টি ফ্রি অর্গানিক কনটেন্ট আইডিয়া",
    shortTitleEnglish: "Content Idea Generator",
    description: "ফেসবুক, ইনস্টাগ্রাম ও টিকটকের মতো প্ল্যাটফর্মে বিজ্ঞাপনের টাকা ছাড়া অর্গানিক রিচ ও ভাইরাল হওয়ার ৩০টি আকর্ষণীয় কন্টেন্ট আইডিয়া।",
    category: "marketing-seo",
    englishPrompt: "As a content strategist, list 30 organic content ideas for [Product/Niche] that fit Facebook, Instagram, and TikTok platforms. Focus on viral hooks.",
    placeholders: [
      {
        key: "[Product/Niche]",
        labelBangla: "আপনার প্রোডাক্ট বা নিছের নাম লিখুন",
        labelEnglish: "Your Product/Service Niche",
        placeholderText: "যেমন: selling organic premium ghee and honey",
        defaultValue: "selling organic premium ghee and honey"
      }
    ],
    quickTipsBangla: [
      "কনটেন্ট তৈরির আইডিয়া মাথায় না আসলে এই প্রম্পট আপনাকে এক মাসের আইডিয়া কয়েক সেকেন্ডে দিয়ে দেবে।"
    ]
  },
  {
    id: 59,
    title: "Repurpose Copy (১টি কন্টেন্টকে ৫টি পোস্টে রূপান্তর)",
    shortTitleBangla: "কন্টেন্ট রি-পারপাসিং গাইড",
    shortTitleEnglish: "Repurpose Copy Strategist",
    description: "আপনার ১টি বড় ব্লগ বা আর্টিকেলকে চমৎকার কৌশলে সোশ্যাল মিডিয়ার ৫টি ভিন্ন ভিন্ন ছোট পোস্টে রি-রাইট করুন।",
    category: "marketing-seo",
    englishPrompt: "You are a social media manager. Show me how to repurpose 1 article or video script about [Topic] into 5 distinct and highly engaging social media posts.",
    placeholders: [
      {
        key: "[Topic]",
        labelBangla: "আর্টিকেলের মূল বিষয়বস্তু লিখুন",
        labelEnglish: "Original Article Topic",
        placeholderText: "যেমন: 10 health benefits of organic pure honey",
        defaultValue: "10 health benefits of organic pure honey"
      }
    ],
    quickTipsBangla: [
      "সময় বাঁচিয়ে একই বিষয়কে বারংবার বিভিন্ন উপায়ে উপস্থাপন করে মানুষের মনোযোগ ধরে রাখার অন্যতম সেরা ট্রিকস।"
    ]
  },
  {
    id: 60,
    title: "Community Engagement Copy (ইনবক্স ও কমেন্ট রিপ্লাই)",
    shortTitleBangla: "অডিয়েন্স রিলেশনস অ্যান্ড রিপ্লাইস",
    shortTitleEnglish: "Community Engagement Master",
    description: "আপনার কাস্টমার বা অডিয়েন্সদের কমেন্ট ও ইনবক্সের সুন্দর, ফ্রেন্ডলি ও ট্রাস্ট-বিল্ডিং রিপ্লাই রেডি করার প্রম্পট।",
    category: "marketing-seo",
    englishPrompt: "As an engagement expert, write 5 short, warm, and highly persuasive replies for comments/DMs from potential buyers inquiring about [Inquiry Topic].",
    placeholders: [
      {
        key: "[Inquiry Topic]",
        labelBangla: "কাস্টমারদের সচরাচর জিজ্ঞাসার বিষয় লিখুন",
        labelEnglish: "Customer Inquiry Topic",
        placeholderText: "जैसे: product pricing, shipping costs, and refund policy",
        defaultValue: "product pricing, shipping costs, and refund policy"
      }
    ],
    quickTipsBangla: [
      "গ্রাহকদের সাথে চমৎকার ব্যবহার করে আপনার প্রোডাক্টের বিক্রয় বৃদ্ধির মোক্ষম হাতিয়ার।"
    ]
  },
  {
    id: 61,
    title: "Collaboration Outreach (কো-লাবোরেশন ও ডিরেক্ট মেসেজ)",
    shortTitleBangla: "ইনফ্লুয়েন্সার কো-লাবোরেশন মেসেজ",
    shortTitleEnglish: "PR Collaboration Outreach",
    description: "অন্যান্য বড় কন্টেন্ট ক্রিয়েটর বা গ্রুপ মেম্বারদের সাথে ফ্রিতে পার্টনারশিপ বা কো-লাব করার জন্য ৩টি প্রফেশনাল শর্ট পিচ লিখুন।",
    category: "marketing-seo",
    englishPrompt: "Act as a PR strategist. Write 3 short and compelling outreach messages to approach other creators or communities in [My Target Market] for organic collaboration.",
    placeholders: [
      {
        key: "[My Target Market]",
        labelBangla: "টার্গেট ইনফ্লুয়েন্সার মার্কেট লিখুন",
        labelEnglish: "Target niche audience",
        placeholderText: "যেমন: fitness and healthy lifestyle vloggers in Bangladesh",
        defaultValue: "fitness and healthy lifestyle vloggers in Bangladesh"
      }
    ],
    quickTipsBangla: [
      "সামাজিক যোগাযোগ মাধ্যমে বিনামূল্যে কো-লাবোরেশন মেসেজ পিচ করে দ্রুত রিচ বাড়ানোর দুর্দান্ত উপায়।"
    ]
  },
  {
    id: 62,
    title: "SEO-Friendly Caption (সার্চ ইঞ্জিনের জন্য ক্যাপশন)",
    shortTitleBangla: "সোশ্যাল মিডিয়া SEO ক্যাপশন রাইটার",
    shortTitleEnglish: "SEO-Friendly Caption Writer",
    description: "ফেসবুক বা ইনস্টাগ্রাম সার্চে আপনার পোস্ট যেন সবার উপরে দেখায়, তার জন্য এসইও-বান্ধব কী-ওয়ার্ড ক্যাপশন রেডি করুন।",
    category: "marketing-seo",
    englishPrompt: "You are an SEO copywriter. Write 5 high-converting social media captions for [Product Details] incorporating organic search keywords for high visibility.",
    placeholders: [
      {
        key: "[Product Details]",
        labelBangla: "প্রোডাক্ট বা সার্ভিসের বিবরণ লিখুন",
        labelEnglish: "Product/Service details",
        placeholderText: "যেমন: premium leather slim wallets with RFID blocking protection",
        defaultValue: "premium leather slim wallets with RFID blocking protection"
      }
    ],
    quickTipsBangla: [
      "সোশ্যাল মিডিয়া সার্চে কাস্টমার পেতে কী-ওয়ার্ডের সঠিক সংমিশ্রণ অত্যন্ত জরুরি।"
    ]
  },
  {
    id: 63,
    title: "Value-First Post (শিক্ষা ভিত্তিক কাস্টমার আকর্ষণ)",
    shortTitleBangla: "শেয়ারযোগ্য এডুকেশনাল পোস্ট",
    shortTitleEnglish: "Value-First Viral Post",
    description: "কাস্টমারদের সরাসরি প্রোডাক্ট কেনার জোর না দিয়ে, এমন কিছু ফ্রিতে শেখান যা পড়ে তারা পোস্টটি শেয়ার করতে বাধ্য হয়।",
    category: "marketing-seo",
    englishPrompt: "As a content creator, design 3 examples of value-first educational posts or tips related to [Product Niche] that the audience can share, with a soft call-to-action.",
    placeholders: [
      {
        key: "[Product Niche]",
        labelBangla: "প্রোডাক্ট বা সার্ভিস খাতের নাম লিখুন",
        labelEnglish: "Your Product Niche/Service",
        placeholderText: "যেমন: custom leather care tips, or daily digital security best practices",
        defaultValue: "custom leather care tips, or daily digital security best practices"
      }
    ],
    quickTipsBangla: [
      "গ্রাহকদের অবচেতনভাবে আকৃষ্ট করার অন্যতম সেরা ও আধুনিক মার্কেটিং পদ্ধতি।"
    ]
  },
  {
    id: 64,
    title: "২০২৫/২০২৬ স্টার্টআপ ও আইডিয়া ভ্যালিডেশন গাইড",
    shortTitleBangla: "স্টার্টআপ ও আইডিয়া ভ্যালিডেশন",
    shortTitleEnglish: "Startup Validation Expert",
    description: "আপনার বয়স, বাজেট, আগ্রহ ও ব্যাকগ্রাউন্ডের সাথে মিল রেখে ২০২৫ বা ২০২৬ সালে ব্যবসা শুরুর নিখুঁত কগনিটিভ রোডম্যাপ তৈরি করুন।",
    category: "marketing-seo",
    englishPrompt: "Act as a business startup and market research consultant. I am [Age] years old with background in [My Background] and interests in [Interests]. With a budget of [Budget], suggest 10 profitable business ideas for 2025/2026 and give me a 30-day action plan to launch my brand and attract my first 100 followers.",
    placeholders: [
      {
        key: "[Age]",
        labelBangla: "আপনার বয়স লিখুন",
        labelEnglish: "Your Age",
        placeholderText: "যেমন: 22",
        defaultValue: "22"
      },
      {
        key: "[My Background]",
        labelBangla: "আপনার পড়ালেখা বা কাজের ব্যাকগ্রাউন্ড",
        labelEnglish: "Your Background",
        placeholderText: "যেমন: digital marketing, coding, or business",
        defaultValue: "digital marketing, coding, or business"
      },
      {
        key: "[Interests]",
        labelBangla: "আপনার শখ বা আগ্রহের ক্ষেত্র",
        labelEnglish: "Your Interests",
        placeholderText: "যেমন: health, fitness, or tech gadgets",
        defaultValue: "health, fitness, or tech gadgets"
      },
      {
        key: "[Budget]",
        labelBangla: "আপনার বিজনেস স্টার্ট বাজেট (টাকা)",
        labelEnglish: "Your Budget Taka",
        placeholderText: "যেমন: 50,000 Taka",
        defaultValue: "50,000 Taka"
      }
    ],
    quickTipsBangla: [
      "এলোমেলো অবাস্তব আইডিয়া বাদ দিয়ে আপনার বাস্তব বাজেটের সাথে সামঞ্জস্য রেখে ব্যবসা শুরুর রোডম্যাপ।"
    ]
  },
  {
    id: 65,
    title: "৯টি অবিশ্বাস্য আধুনিক এআই-এসইও (SEO) ফ্রি ওয়েবসাইট তালিকা",
    shortTitleBangla: "৯টি সেরা এআই-এসইও ওয়েবসাইট",
    shortTitleEnglish: "9 Best AI SEO Free Web Resources",
    description: "গুগল সার্চে আপনার ব্লগকে সবার উপরে স্থান দিতে ৯টি অতি কার্যকর ফ্রি এআই-এসইও ওয়েবসাইটের লিস্ট ও ব্যবহার বিধি।",
    category: "marketing-seo",
    englishPrompt: "Explain how to utilize these 9 modern AI-driven SEO tools for optimizing search engines and creating outlines: 1. NeuronWriter (neuronwriter.com), 2. SEOWriting.ai (seowriting.ai), 3. Surfer SEO (surferseo.com), 4. Frase.io (frase.io), 5. Keywordtool.io (keywordtool.io), 6. LowFruits.io (lowfruits.io), 7. Detailed SEO (detailed.com), 8. Outranking.io (outranking.io), and 9. Ahrefs Webmaster Tools (ahrefs.com/webmaster-tools) to rank a blog about [My Blog Topic] on Google.",
    placeholders: [
      {
        key: "[My Blog Topic]",
        labelBangla: "আপনার ব্লগ বা ওয়েবসাইটের মূল বিষয়বস্তু লিখুন",
        labelEnglish: "Your blog niche topic",
        placeholderText: "যেমন: healthy organic diet, budget travel hacks, or coding guides",
        defaultValue: "healthy organic diet, budget travel hacks, or coding guides"
      }
    ],
    quickTipsBangla: [
      "২০২৬ সালে SEO করার পুরোনো নিয়ম আর কাজ করবে না, AI Driven SEO এখন স্ট্যান্ডার্ড।"
    ]
  },

  // SECTION 10: AI Resume Builders & Video Tools (প্রফেশনাল রেজুমি ও ইউটিলিটি)
  {
    id: 66,
    title: "৯টি এআই রেজুমি বিল্ডার্স দিয়ে সিভি তৈরির প্রম্পট",
    shortTitleBangla: "ATS-বান্ধব রেজুমি বিল্ডার রিসোর্স",
    shortTitleEnglish: "9 AI Resume Builders List",
    description: "মাত্র কয়েক সেকেন্ডে চাকরি পাওয়ার উপযোগী ATS-বান্ধব সিভি বা বায়োডাটা তৈরি করার জন্য ৯টি এআই প্ল্যাটফর্মের পরিচিতি ও ব্যবহার গাইড।",
    category: "tools-resume",
    englishPrompt: "Design a step-by-step ATS-friendly professional resume writing checklist and guidelines for a [Job Role] using these 9 AI Resume builder platforms: 1. FlowCV (flowcv.io), 2. Kickresume (kickresume.com), 3. Resume.io (resume.io), 4. Teal HQ (tealhq.com), 5. Canva Resume (canva.com/resumes), 6. Resumaker (resumaker.ai), 7. NovoResume (novoresume.com), 8. Standard Resume (standardresume.co), and 9. Zety (zety.com). Tell me which sections are critical to bypass ATS systems.",
    placeholders: [
      {
        key: "[Job Role]",
        labelBangla: "আপনার কাঙ্ক্ষিত চাকরির পদবী লিখুন",
        labelEnglish: "Your target job role",
        placeholderText: "যেমন: Front-end React Developer, or Digital Marketing Specialist",
        defaultValue: "Front-end React Developer, or Digital Marketing Specialist"
      }
    ],
    quickTipsBangla: [
      "ঘন্টার পর ঘন্টা সিভি বানানোর পরও যাদের ডাক আসছে না, তাদের জন্য এআই দিয়ে ATS-বান্ধব সিভি বানানোর চূড়ান্ত ট্রিকস।"
    ]
  },
  {
    id: 67,
    title: "ভিডিওর ওয়াটারমার্ক ফ্রিতে মুছে ফেলার জাদুকরী গাইড",
    shortTitleBangla: "ভিডিও ওয়াটারমার্ক রিমুভাল গাইড",
    shortTitleEnglish: "Video Watermark Removal Guide",
    description: "কোনোরকম সাইন আপ ছাড়াই যেকোনো সোশ্যাল মিডিয়া বা অ্যাপ ভিডিওর ওয়াটারমার্ক নিমিষেই সরিয়ে ফেলার ব্যবহারিক উপায়।",
    category: "tools-resume",
    englishPrompt: "Write a detailed explanation and outline of how to use the web-based watermark removal tool 'https://unwatermark.ai/video-watermark-remover/' to clean a watermarked video. List the step-by-step instructions: 1. Upload video, 2. Adjust brush size, 3. Select watermark area, 4. Click erase and download. Suggest backup strategies for [Video Source].",
    placeholders: [
      {
        key: "[Video Source]",
        labelBangla: "ভিডিওর উৎস প্ল্যাটফর্ম লিখুন",
        labelEnglish: "Video Platform Source",
        placeholderText: "যেমন: TikTok reels or Instagram clips",
        defaultValue: "TikTok reels or Instagram clips"
      }
    ],
    quickTipsBangla: [
      "ভিডিও ক্রিয়েটর বা মেম মেকারদের জন্য অত্যন্ত দরকারি ও কাজের একটি সাহায্যকারী প্রম্পট।"
    ]
  },

  // SECTION 11: Text Optimization & Writing Polish (টেক্সট অপটিমাইজেশন প্রম্পট)
  {
    id: 68,
    title: "The “Professional Polish” Prompt - প্রফেশনালভাবে লেখাকে ঘষামাজা করা",
    shortTitleBangla: "প্রফেশনালভাবে লেখার পলিশ",
    shortTitleEnglish: "Professional Polish Prompt",
    description: "আপনার যেকোনো খসড়া লেখাকে ব্যাকরণগতভাবে শুদ্ধ, মার্জিত এবং চমৎকারভাবে সাজিয়ে প্রফেশনাল রূপ দেবে।",
    category: "text-optimization",
    englishPrompt: "Act as an expert copywriter. Edit the following text to make it more professional, elegant, and grammatically perfect while preserving the original meaning: [Original Text]",
    placeholders: [
      {
        key: "[Original Text]",
        labelBangla: "আপনার মূল খসড়া লেখাটি এখানে লিখুন",
        labelEnglish: "Your original draft text",
        placeholderText: "যেমন: i want to tell him that the report is delay because of tech issues",
        defaultValue: "i want to tell him that the report is delay because of tech issues"
      }
    ],
    quickTipsBangla: [
      "অফিসিয়াল ইমেইল, মেসেজ বা রিপোর্ট লেখার সময় এই প্রম্পটটি ব্যবহার করুন।"
    ]
  },
  {
    id: 69,
    title: "The “Simpler and Cheaper” Prompt - সাধারণ ও সহজবোধ্য করা",
    shortTitleBangla: "জটিল লেখাকে সহজবোধ্য করা",
    shortTitleEnglish: "Simpler Readability Prompt",
    description: "কঠিন বা জটিল লেখাকে সহজ কথায় রূপান্তর করবে যেন সাধারণ মানুষও সহজে বুঝতে পারে।",
    category: "text-optimization",
    englishPrompt: "Act as an educator. Simplify the following text, explaining complex terms in simple words and ensuring it has a readability level appropriate for a general audience: [Original Text]",
    placeholders: [
      {
        key: "[Original Text]",
        labelBangla: "জটিল বা বৈজ্ঞানিক লেখাটি এখানে লিখুন",
        labelEnglish: "Your complex text",
        placeholderText: "যেমন: Photosynthesis is a process used by plants and other organisms to convert light energy into chemical energy...",
        defaultValue: "Photosynthesis is a process used by plants and other organisms to convert light energy into chemical energy..."
      }
    ],
    quickTipsBangla: [
      "জটিল বৈজ্ঞানিক, আইনি বা টেকনিক্যাল বিষয় সাধারণের জন্য সহজ ভাষায় বোঝাতে চমৎকার।"
    ]
  },
  {
    id: 70,
    title: "The “Punchy & Powerful” Prompt - সংক্ষিপ্ত ও শক্তিশালী করা",
    shortTitleBangla: "সংক্ষিপ্ত ও শক্তিশালী লেখা",
    shortTitleEnglish: "Punchy & Powerful Prompt",
    description: "লেখার অপ্রয়োজনীয় অংশ ছেঁটে ফেলে শব্দগুলোকে আরও প্রানবন্ত, সংক্ষেপ এবং শক্তিশালী করে তোলে।",
    category: "text-optimization",
    englishPrompt: "Rewrite the following text to make it punchy, concise, and highly persuasive. Eliminate filler words and maximize the impact: [Original Text]",
    placeholders: [
      {
        key: "[Original Text]",
        labelBangla: "আপনার খসড়া লেখাটি এখানে লিখুন",
        labelEnglish: "Your draft text",
        placeholderText: "যেমন: We are a very good company and we sell great products that can help you do your work much better...",
        defaultValue: "We are a very good company and we sell great products that can help you do your work much better..."
      }
    ],
    quickTipsBangla: [
      "ল্যান্ডিং পেজের স্লোগান, ফেসবুক বিজ্ঞাপনের প্রথম লাইন সাজাতে এটি অত্যন্ত উপযোগী।"
    ]
  },
  {
    id: 71,
    title: "The “Hook Your Readers” Prompt - প্রথম লাইনেই আকর্ষণ করা",
    shortTitleBangla: "প্রথম লাইনেই আকর্ষণীয় হুক",
    shortTitleEnglish: "Irresistible Hook Prompt",
    description: "যেকোনো ব্লগের শুরুর লাইন বা ইন্ট্রোকে এমনভাবে রিরাইট করবে যাতে পাঠক পুরো লেখাটি পড়তে বাধ্য হয়।",
    category: "text-optimization",
    englishPrompt: "Rewrite the introduction of my text to create an irresistible hook that grabs the attention of [Target Audience] and makes them want to read further: [Original Text]",
    placeholders: [
      {
        key: "[Target Audience]",
        labelBangla: "আপনার দর্শক বা রিডার কারা?",
        labelEnglish: "Your target audience",
        placeholderText: "যেমন: freelancers, busy college students, or single parents",
        defaultValue: "freelancers, busy college students, or single parents"
      },
      {
        key: "[Original Text]",
        labelBangla: "লেখার শুরুর অংশ বা ইন্ট্রো লিখুন",
        labelEnglish: "Your intro text",
        placeholderText: "যেমন: Today we will talk about how to manage your time and be productive...",
        defaultValue: "Today we will talk about how to manage your time and be productive..."
      }
    ],
    quickTipsBangla: [
      "ব্লগ পোস্ট বা সোশ্যাল মিডিয়া পোস্টে বাউন্স রেট কমাতে চমৎকার প্রথম লাইন তৈরি করে।"
    ]
  },
  {
    id: 72,
    title: "The “Add Some Emotion” Prompt - ইমোশনাল এবং পার্সোনাল টাচ",
    shortTitleBangla: "ইমোশনাল ও হিউম্যান ভয়েস",
    shortTitleEnglish: "Human Emotion Infusion",
    description: "লেখাকে কৃত্রিম বা রোবোটিক না রেখে চমৎকারভাবে আবেগ ও অনুভূতি যোগ করবে।",
    category: "text-optimization",
    englishPrompt: "Infuse emotion, empathy, and a personal human voice into the following text. Make it feel authentic, passionate, and relatable to [Target Audience]: [Original Text]",
    placeholders: [
      {
        key: "[Target Audience]",
        labelBangla: "আপনার দর্শক বা কাস্টমার কারা?",
        labelEnglish: "Your target audience",
        placeholderText: "যেমন: small business owners struggling with marketing",
        defaultValue: "small business owners struggling with marketing"
      },
      {
        key: "[Original Text]",
        labelBangla: "রোবোটিক বা ম্যাড়ম্যাড়ে লেখাটি লিখুন",
        labelEnglish: "Your neutral text",
        placeholderText: "যেমন: Our application simplifies payroll management so you don't spend too much time on spreadsheets.",
        defaultValue: "Our application simplifies payroll management so you don't spend too much time on spreadsheets."
      }
    ],
    quickTipsBangla: [
      "বিজ্ঞাপন বা স্টোরিটেলিং পোস্টকে আরও জীবন্ত ও হৃদয়গ্রাহী করে তুলতে এটি ব্যবহার করুন।"
    ]
  },
  {
    id: 73,
    title: "The “Academic Upgrade” Prompt - অ্যাসাইনমেন্ট প্রাতিষ্ঠানিক করা",
    shortTitleBangla: "একাডেমিক অ্যাসাইনমেন্ট স্ট্যান্ডার্ড",
    shortTitleEnglish: "Academic Standard Upgrade",
    description: "আপনার যেকোনো অ্যাসাইনমেন্ট বা গবেষণাপত্রকে প্রাতিষ্ঠানিক স্ট্যান্ডার্ডে রূপান্তর করবে।",
    category: "text-optimization",
    englishPrompt: "Rewrite the following text in an academic tone. Use appropriate terminology, formal syntax, and ensure it sounds authoritative for [Academic Field]: [Original Text]",
    placeholders: [
      {
        key: "[Academic Field]",
        labelBangla: "আপনার একাডেমিক বিষয়ের নাম লিখুন",
        labelEnglish: "Academic subject field",
        placeholderText: "যেমন: Business Management, Sociology, or Computer Science",
        defaultValue: "Business Management, Sociology, or Computer Science"
      },
      {
        key: "[Original Text]",
        labelBangla: "আপনার সাধারণ ভাষায় লেখাটি লিখুন",
        labelEnglish: "Your draft draft text",
        placeholderText: "যেমন: I think online classes are good because they save time and cost less money...",
        defaultValue: "I think online classes are good because they save time and cost less money..."
      }
    ],
    quickTipsBangla: [
      "অ্যাসাইনমেন্ট বা রিসার্চ পেপারের খসড়াকে অত্যন্ত প্রফেশনাল ও পন্ডিতসুলভ একাডেমিক রূপ দেয়।"
    ]
  },
  {
    id: 74,
    title: "The “Storytelling Vibe” Prompt - গল্পের ছলে উপস্থাপন",
    shortTitleBangla: "তথ্যকে রূপান্তর করুন গল্পে",
    shortTitleEnglish: "Storytelling Format Prompt",
    description: "যেকোনো ম্যাড়ম্যাড়ে বা সাধারণ তথ্যের লেখাকে সুন্দর একটি গল্পের রূপ দেবে।",
    category: "text-optimization",
    englishPrompt: "Turn the following factual information or text into an engaging, narrative-driven story format that keeps the reader hooked from start to finish: [Original Text]",
    placeholders: [
      {
        key: "[Original Text]",
        labelBangla: "আপনার সাধারণ তথ্য বা টেক্সট লিখুন",
        labelEnglish: "Your factual information",
        placeholderText: "যেমন: I started my freelance career with $5 and now I make $5000 a month with hard work...",
        defaultValue: "I started my freelance career with $5 and now I make $5000 a month with hard work..."
      }
    ],
    quickTipsBangla: [
      "সোশ্যাল মিডিয়ায় ব্র্যান্ডিং বা পার্সোনাল স্টোরি শেয়ার করার জন্য চমৎকার গল্প তৈরি করে।"
    ]
  },
  {
    id: 75,
    title: "The “SEO-Friendly Polish” Prompt - এসইও-বান্ধব রিরাইট করা",
    shortTitleBangla: "SEO কিওয়ার্ড অপ্টিমাইজেশন",
    shortTitleEnglish: "SEO Keyword Integration",
    description: "পড়ার গতি ও স্বাচ্ছন্দ্য ঠিক রেখে নির্দিষ্ট কিওয়ার্ড ব্যবহার করে টেক্সটকে সার্চ ইঞ্জিনের উপযোগী করবে।",
    category: "text-optimization",
    englishPrompt: "Rewrite the following text for SEO purposes. Naturally integrate the keyword '[SEO Keyword]' multiple times without keyword-stuffing, and optimize the structure with clear bullet points: [Original Text]",
    placeholders: [
      {
        key: "[SEO Keyword]",
        labelBangla: "যে কিওয়ার্ডটি যুক্ত করতে চান লিখুন",
        labelEnglish: "Your target SEO keyword",
        placeholderText: "যেমন: best productivity apps 2026",
        defaultValue: "best productivity apps 2026"
      },
      {
        key: "[Original Text]",
        labelBangla: "আপনার মূল টেক্সট লিখুন",
        labelEnglish: "Your core text",
        placeholderText: "যেমন: Here are some applications that help you get things done and plan your daily tasks...",
        defaultValue: "Here are some applications that help you get things done and plan your daily tasks..."
      }
    ],
    quickTipsBangla: [
      "ব্লগ আর্টিকেল বা প্রোডাক্ট পেজের এসইও স্কোর বাড়াতে কিওয়ার্ডগুলো নিখুঁতভাবে বসায়।"
    ]
  },
  {
    id: 76,
    title: "The “Change the Tone” Prompt - টোন পরিবর্তন করা",
    shortTitleBangla: "সহজে লেখার টোন বদল",
    shortTitleEnglish: "Tone Shift Customizer",
    description: "আপনার লেখার টোন বদলে ক্যাজুয়াল থেকে ফরমাল, হাস্যরসাত্মক থেকে গম্ভীর করবে।",
    category: "text-optimization",
    englishPrompt: "Change the tone of the following text to [Target Tone] (e.g. funny, sarcastic, urgent, enthusiastic, reassuring) while keeping the core message intact: [Original Text]",
    placeholders: [
      {
        key: "[Target Tone]",
        labelBangla: "পছন্দের টোনটি লিখুন (যেমন: funny, formal)",
        labelEnglish: "Your target writing tone",
        placeholderText: "যেমন: sarcastic, high-urgency, or friendly-casual",
        defaultValue: "friendly-casual"
      },
      {
        key: "[Original Text]",
        labelBangla: "আপনার মূল খসড়া লেখাটি লিখুন",
        labelEnglish: "Your raw text",
        placeholderText: "যেমন: Please complete the given tasks before the weekend so we can launch.",
        defaultValue: "Please complete the given tasks before the weekend so we can launch."
      }
    ],
    quickTipsBangla: [
      "কোনো কঠিন পরিস্থিতি বা মেজাজ অনুযায়ী লেখার টোন নিখুঁতভাবে বদলে ফেলতে দারুণ কাজের।"
    ]
  },
  {
    id: 77,
    title: "The “Action-Oriented” Prompt - অ্যাকশন-ওরিয়েন্টেড (CTA)",
    shortTitleBangla: "অ্যাকশন-ওরিয়েন্টেড (CTA) লেখা",
    shortTitleEnglish: "Action-Oriented Copywriting",
    description: "আপনার লেখার মূল উদ্দেশ্য বা কল-টু-অ্যাকশনকে (CTA) স্পষ্ট ও ফলপ্রসূ করে তুলবে।",
    category: "text-optimization",
    englishPrompt: "Rewrite the following text to emphasize a clear call-to-action (CTA). Urge the readers to take action on '[Target Action]' with high energy and urgency: [Original Text]",
    placeholders: [
      {
        key: "[Target Action]",
        labelBangla: "পাঠক কি অ্যাকশন নিবে? (যেমন: buy now, sign up)",
        labelEnglish: "Target CTA action",
        placeholderText: "যেমন: sign up for the free marketing masterclass",
        defaultValue: "sign up for the free marketing masterclass"
      },
      {
        key: "[Original Text]",
        labelBangla: "আপনার লেখা বা অফারটি লিখুন",
        labelEnglish: "Your offer text",
        placeholderText: "Refined email promoting our course starting next Monday...",
        defaultValue: "Refined email promoting our course starting next Monday..."
      }
    ],
    quickTipsBangla: [
      "মার্কেটিং ফানেলের কনভার্সন রেট বাড়াতে এই প্রম্পট আপনার অফারকে ক্লিকযোগ্য করে তোলে।"
    ]
  },

  // SECTION 12: AI & Canva Digital Products (ক্যানভা ও ডিজিটাল প্রোডাক্ট)
  {
    id: 78,
    title: "Canva Digital Product Strategy (ক্যানভা প্যাসিভ ইনকাম আইডিয়া)",
    shortTitleBangla: "ক্যানভা দিয়ে ইনকাম স্ট্র্যাটেজি",
    shortTitleEnglish: "Canva Digital Product Ideas",
    description: "ক্যানভা দিয়ে তৈরি করা যায় এমন অত্যন্ত লাভজনক ডিজিটাল প্রোডাক্টের আইডিয়া ও ব্যবসা শুরুর রূপরেখা।",
    category: "canva-digital-products",
    englishPrompt: "Act as a digital product strategist. Suggest 5 high-demand digital product ideas that can be designed using Canva (like e-books, printable templates, journals) for the [Target Niche] niche. Provide a launch and pricing blueprint for each.",
    placeholders: [
      {
        key: "[Target Niche]",
        labelBangla: "আপনার টার্গেট কাস্টমার বা কুলুঙ্গি (Niche) লিখুন",
        labelEnglish: "Your target market niche",
        placeholderText: "যেমন: mindfulness meditation, digital marketing agencies, or fitness coaching",
        defaultValue: "mindfulness meditation, digital marketing agencies, or fitness coaching"
      }
    ],
    quickTipsBangla: [
      "ডিজিটাল প্রোডাক্ট মার্কেটে প্রথম দিন থেকেই লাভজনক প্রডাক্ট বের করার সহজ গাইড।"
    ]
  },
  {
    id: 79,
    title: "Canva eBook Outline & Design Structure (ই-বুক কাঠামো)",
    shortTitleBangla: "ক্যানভা ই-বুক লেআউট প্ল্যান",
    shortTitleEnglish: "Canva eBook Architecture Plan",
    description: "একটি ডিজিটাল ই-বুকের চ্যাপ্টার-বাই-চ্যাপ্টার কাঠামো এবং ক্যানভাতে ডিজাইনের জন্য চমৎকার কভার পেজ আইডিয়া।",
    category: "canva-digital-products",
    englishPrompt: "Create a detailed outline and page-by-page design structure for a [Page Count]-page eBook on the topic of '[eBook Topic]'. Provide copywriting prompts for each section that I can design in Canva.",
    placeholders: [
      {
        key: "[Page Count]",
        labelBangla: "ই-বুকের পৃষ্ঠা সংখ্যা লিখুন",
        labelEnglish: "Total eBook pages count",
        placeholderText: "যেমন: 15, or 30",
        defaultValue: "15"
      },
      {
        key: "[eBook Topic]",
        labelBangla: "ই-বুকের বিষয়বস্তু লিখুন",
        labelEnglish: "Your eBook topic",
        placeholderText: "যেমন: 30 Days Weight Loss Journey, or Freelancing Hacks for Beginners",
        defaultValue: "Freelancing Hacks for Beginners"
      }
    ],
    quickTipsBangla: [
      "কপি পেস্ট প্রম্পটের মাধ্যমে ই-বুকের বিষয়বস্তু দ্রুত লিখে ক্যানভায় পেস্ট করুন।"
    ]
  },
  {
    id: 80,
    title: "Printable Journal / Planner Creator (প্ল্যানার ও জার্নাল প্রিন্টেবল)",
    shortTitleBangla: "কাস্টম জার্নাল ডিজাইনিং",
    shortTitleEnglish: "Canva Printable Planner Layout",
    description: "ডেইলি প্ল্যানার, সেলফ-কেয়ার জার্নাল বা সাপ্তাহিক চেকলিস্ট প্রডাক্ট ক্যানভায় তৈরি করার জন্য টেক্সট লেআউট।",
    category: "canva-digital-products",
    englishPrompt: "Provide a structure and layout ideas for a custom [Journal Type] planner that I can design on Canva. Detail the specific text elements, habit trackers, and motivational sections to include on each page.",
    placeholders: [
      {
        key: "[Journal Type]",
        labelBangla: "প্ল্যানার বা জার্নালের ধরণ লিখুন",
        labelEnglish: "Type of planner/journal",
        placeholderText: "যেমন: Daily Productivity Planner, or Anxiety Relief Habit Journal",
        defaultValue: "Daily Productivity Planner"
      }
    ],
    quickTipsBangla: [
      "ইটিসি (Etsy) বা ফেসবুক পেজে প্রিন্টেবল পিডিএফ বিক্রি করার ব্যবসা শুরু করতে চমৎকার কাজে দেয়।"
    ]
  },
  {
    id: 81,
    title: "Digital Product Marketing Swipe File (ডিজিটাল প্রোডাক্ট বিপণন)",
    shortTitleBangla: "মার্কেটিং কন্টেন্ট কপি জেনারেটর",
    shortTitleEnglish: "Digital Product Marketing Swipe",
    description: "আপনার তৈরি করা ডিজিটাল প্রোডাক্ট বিক্রি করার জন্য সোশ্যাল মিডিয়া পোস্ট, ফেসবুক অ্যাড ও ইমেইল কপি জেনারেট করুন।",
    category: "canva-digital-products",
    englishPrompt: "Write a high-converting marketing copy swipe file (including 1 Facebook ad copy, 1 Instagram post copy with hook, and 1 sales email) to sell my Canva-designed digital product: '[Product Name]' aimed at '[Target Audience]'.",
    placeholders: [
      {
        key: "[Product Name]",
        labelBangla: "আপনার তৈরি প্রডাক্টের নাম লিখুন",
        labelEnglish: "Your digital product name",
        placeholderText: "যেমন: Canva Social Media templates bundle, or 90 Days Growth Habit Tracker",
        defaultValue: "90 Days Growth Habit Tracker"
      },
      {
        key: "[Target Audience]",
        labelBangla: "টার্গেট কাস্টমার কারা?",
        labelEnglish: "Your target customer base",
        placeholderText: "যেমন: busy moms trying to stay organized, or young career professionals",
        defaultValue: "young career professionals"
      }
    ],
    quickTipsBangla: [
      "প্রডাক্ট বানানোর পর চমৎকার কপিরাইটিং ছাড়া বিক্রি করা অসম্ভব। এই কপিগুলো সরাসরি ব্যবহার করুন।"
    ]
  },

  // SECTION 13: AI Image Gen & Art Editing (এআই ইমেজ ও আর্ট এডিটিং)
  {
    id: 82,
    title: "Midjourney Photorealistic Prompt Builder (ফটোরিয়ালিস্টিক ছবি)",
    shortTitleBangla: "ফটোরিয়ালিস্টিক ছবির প্রম্পট জেনারেটর",
    shortTitleEnglish: "Midjourney Photorealism Builder",
    description: "মিডজার্নি বা ক্যানভা এআই-এর জন্য একদম বাস্তবসম্মত ছবির প্রম্পট জেনারেট করার গোপন ফর্মুলা।",
    category: "image-generation",
    englishPrompt: "Generate a highly detailed photorealistic prompt for Midjourney/Canva AI representing '[Image Subject]'. Specify exact lighting (e.g. golden hour, volumetric), camera settings (e.g. 85mm lens, f/1.8, shutter speed), and textures to make it look like a real photograph.",
    placeholders: [
      {
        key: "[Image Subject]",
        labelBangla: "ছবির মূল বিষয়বস্তু লিখুন",
        labelEnglish: "Core subject of the image",
        placeholderText: "যেমন: a senior traditional craftsman working on a clay pot in an ancient rustic room",
        defaultValue: "a senior traditional craftsman working on a clay pot in an ancient rustic room"
      }
    ],
    quickTipsBangla: [
      "প্রো-লেভেলের এআই ছবির জন্য সঠিক লেন্স ও লাইটিং কিওয়ার্ড অত্যন্ত জরুরি।"
    ]
  },
  {
    id: 83,
    title: "AI Image Restoration & Upscaling Prompt (ব্লার ছবি এইচডি)",
    shortTitleBangla: "ব্লার বা ঝাপসা ছবি ৪K করার ট্রিক",
    shortTitleEnglish: "AI Image Upscaler & Restorer",
    description: "যেকোনো কম রেজোলিউশনের ব্লার বা ঝাপসা ছবিকে এআই-এর সাহায্যে চমৎকার এইচডি কোয়ালিটিতে রূপান্তর করার নির্দেশিকা।",
    category: "image-generation",
    englishPrompt: "Give me step-by-step instructions on how to restore and upscale a low-resolution blurry image to crystal-clear 4K quality using free AI tools like Krea.ai, Upscayl, or Magnific AI. My image contains [Image Contents].",
    placeholders: [
      {
        key: "[Image Contents]",
        labelBangla: "ছবির বিষয়বস্তু কি?",
        labelEnglish: "Image content elements",
        placeholderText: "যেমন: an old family photo of ancestors, or a blurry landscape digital capture",
        defaultValue: "an old family photo of ancestors"
      }
    ],
    quickTipsBangla: [
      "পুরোনো ঝাপসা স্মৃতিগুলোকে ফ্রিতে ৪K রেজোলিউশনে ফিরিয়ে আনার সহজ ওয়ার্কফ্লো।"
    ]
  },
  {
    id: 84,
    title: "Object & Background Removal Hacks (ব্যাকগ্রাউন্ড রিমুভ ট্রিক)",
    shortTitleBangla: "পারফেক্ট ব্যাকগ্রাউন্ড ও অবজেক্ট ইরেজার",
    shortTitleEnglish: "Object & Background Eraser",
    description: "ছবির ব্যাকগ্রাউন্ড নিখুঁতভাবে মুছতে এবং অপ্রয়োজনীয় জিনিসপত্র এআই ফিল দিয়ে সরিয়ে ফেলার টেকনিক।",
    category: "image-generation",
    englishPrompt: "Explain the best AI workflows (using Canva Magic Eraser, PhotoRoom, or Adobe Firefly) to cleanly remove [Object to Remove] from an image with [Original Background Description] without leaving any artifacts or distortion.",
    placeholders: [
      {
        key: "[Object to Remove]",
        labelBangla: "ছবি থেকে কি মুছে ফেলতে চান?",
        labelEnglish: "Object to erase from image",
        placeholderText: "যেমন: background clutter, people standing in the background, or watermark",
        defaultValue: "people standing in the background"
      },
      {
        key: "[Original Background Description]",
        labelBangla: "ছবির পেছনের আসল ব্যাকগ্রাউন্ড কি?",
        labelEnglish: "Original background description",
        placeholderText: "যেমন: a busy sandy beach, or a clean white studio setup",
        defaultValue: "a busy sandy beach"
      }
    ],
    quickTipsBangla: [
      "পেইড টুলস ছাড়া প্রফেশনাল ইমেজ ক্লিনিং ও অবজেক্ট রিমুভ করার এআই পদ্ধতি।"
    ]
  },
  {
    id: 85,
    title: "Modern Flat Vector Illustration Generator (ফ্ল্যাট ভেক্টর আর্ট)",
    shortTitleBangla: "ভেক্টর আর্ট ও ইলাস্ট্রেশন প্রম্পট",
    shortTitleEnglish: "Flat Vector Art Prompt",
    description: "ওয়েবসাইট ও অ্যাপের জন্য আকর্ষণীয় ফ্ল্যাট ভেক্টর ইলাস্ট্রেশন এবং আইকন জেনারেট করার প্রম্পট।",
    category: "image-generation",
    englishPrompt: "Create a professional prompt for DALL-E 3 or Midjourney to generate a flat, modern vector illustration of '[Illustration Subject]'. Use a minimalist color palette of [Color Theme] with clean shapes, isolated on a solid white background.",
    placeholders: [
      {
        key: "[Illustration Subject]",
        labelBangla: "ইলাস্ট্রেশনের মূল বিষয়বস্তু লিখুন",
        labelEnglish: "Illustration subject",
        placeholderText: "যেমন: a software engineer drinking coffee and thinking beside a glowing laptop screen",
        defaultValue: "a software engineer drinking coffee and thinking beside a glowing laptop screen"
      },
      {
        key: "[Color Theme]",
        labelBangla: "রং বা কালার স্কিম লিখুন",
        labelEnglish: "Color palette theme",
        placeholderText: "যেমন: deep navy blue, soft orange and warm yellow",
        defaultValue: "deep navy blue, soft orange and warm yellow"
      }
    ],
    quickTipsBangla: [
      "গ্রাফিক ডিজাইনের টাকা বাঁচিয়ে নিজের ওয়েবসাইটের জন্য চমৎকার সব ইলাস্ট্রেশন তৈরি করুন।"
    ]
  },

  // SECTION 14: Social Media Engagement & Growth (সোশ্যাল মিডিয়া গ্রোথ ও ভাইরাল)
  {
    id: 86,
    title: "Facebook/LinkedIn Viral Hook Generator (ভাইরাল হুক তৈরি)",
    shortTitleBangla: "ভাইরাল সোশ্যাল মিডিয়া হুক",
    shortTitleEnglish: "Viral Hook Builder Prompt",
    description: "আপনার সোশ্যাল মিডিয়া পোস্টের প্রথম ২ লাইনেই পাঠকের মনোযোগ কাড়তে ৫টি আল্ট্রা-ভাইরাল হুক আইডিয়া।",
    category: "social-media-growth",
    englishPrompt: "Write 5 high-converting viral hooks for a Facebook/LinkedIn post about '[Post Topic]'. Each hook must target [Target Audience] and compel them to click 'See more'.",
    placeholders: [
      {
        key: "[Post Topic]",
        labelBangla: "পোস্টের মূল বিষয়বস্তু কি?",
        labelEnglish: "Your post main topic",
        placeholderText: "যেমন: how I earned my first $1000 from freelancing in 30 days",
        defaultValue: "how I earned my first $1000 from freelancing in 30 days"
      },
      {
        key: "[Target Audience]",
        labelBangla: "আপনার টার্গেট পাঠক কারা?",
        labelEnglish: "Your targeted reader group",
        placeholderText: "যেমন: aspiring remote web developers and college dropouts",
        defaultValue: "aspiring remote web developers and college dropouts"
      }
    ],
    quickTipsBangla: [
      "সোশ্যাল মিডিয়াতে হুকই সবকিছু। প্রথম ২ সেকেন্ড বা ২ লাইনে পাঠক না আটকালে রিচ মিলবে না।"
    ]
  },
  {
    id: 87,
    title: "Reels/TikTok 30-Second Video Script (৩০ সেকেন্ডের স্ক্রিপ্ট)",
    shortTitleBangla: "ভাইরাল রিলস ভিডিও স্ক্রিপ্ট মেকার",
    shortTitleEnglish: "30s Reels Video Script Generator",
    description: "ফেসবুক রিল বা ইউটিউব শর্টসে দ্রুত এনগেজমেন্ট বাড়াতে ৩০ সেকেন্ডের একটি আকর্ষণীয় স্ক্রিপ্ট জেনারেটর।",
    category: "social-media-growth",
    englishPrompt: "Draft a 30-second highly engaging video script for Instagram Reels/TikTok about '[Video Topic]'. Include a strong hook in the first 3 seconds, a core informative message, visual cues for B-roll, and a clear call-to-action (CTA) at the end.",
    placeholders: [
      {
        key: "[Video Topic]",
        labelBangla: "ভিডিওর মূল বিষয়বস্তু লিখুন",
        labelEnglish: "Core topic of video script",
        placeholderText: "যেমন: 3 secret keyboard shortcuts that will save you 2 hours daily",
        defaultValue: "3 secret keyboard shortcuts that will save you 2 hours daily"
      }
    ],
    quickTipsBangla: [
      "ছোট ভিডিওর ক্ষেত্রে প্রথম ৩ সেকেন্ডের হুক এবং শেষ ৫ সেকেন্ডের তীব্র CTA দ্রুত ফলোয়ার বাড়ায়।"
    ]
  },
  {
    id: 88,
    title: "Engaging Comment Replies (কমেন্টে অর্গানিক রিচ বৃদ্ধি)",
    shortTitleBangla: "দর্শকদের মন্তব্যের ভাইরাল রিপ্লাই",
    shortTitleEnglish: "Engagement Loop Comment Replier",
    description: "দর্শকদের মন্তব্যের এমন চমৎকার উত্তর দিন যা আপনার পেজের রিচ ও অর্গানিক গ্রোথ দ্রুত বাড়াবে।",
    category: "social-media-growth",
    englishPrompt: "Act as a social media community manager. Write 3 different friendly and engaging replies to a user who commented '[User Comment]' on a post about '[Post Subject]'. Make sure to encourage further conversation and connection.",
    placeholders: [
      {
        key: "[User Comment]",
        labelBangla: "ব্যবহারকারীর মন্তব্যটি লিখুন",
        labelEnglish: "User's raw comment",
        placeholderText: "যেমন: this is amazing, is this free or paid? Please tell me the details",
        defaultValue: "this is amazing, is this free or paid? Please tell me the details"
      },
      {
        key: "[Post Subject]",
        labelBangla: "পোস্টের মূল বিষয়বস্তু কি ছিল?",
        labelEnglish: "The main subject of post",
        placeholderText: "যেমন: Sharing our free 2026 digital marketing guide",
        defaultValue: "Sharing our free 2026 digital marketing guide"
      }
    ],
    quickTipsBangla: [
      "কমেন্টের উত্তর যত বড় ও প্রশ্নবোধক হবে, অ্যালগরিদম সেই পোস্টের রিচ তত গুণ বাড়িয়ে দিবে।"
    ]
  },
  {
    id: 89,
    title: "Weekly Content Calendar Plan (সাপ্তাহিক কন্টেন্ট ক্যালেন্ডার)",
    shortTitleBangla: "৭ দিনের রেডি সোশ্যাল কন্টেন্ট প্ল্যান",
    shortTitleEnglish: "7 Days Social Content Calendar",
    description: "আপনার পেজ বা ব্র্যান্ডের জন্য ৭ দিনের চমৎকার সোশ্যাল মিডিয়া কন্টেন্ট ক্যালেন্ডার এবং পোস্ট টেমপ্লেট।",
    category: "social-media-growth",
    englishPrompt: "Design a 7-day social media content calendar for '[My Brand/Niche]' targeting '[Target Audience]'. For each day, provide the post topic, recommended post format (image, carousel, video), and a one-sentence content outline.",
    placeholders: [
      {
        key: "[My Brand/Niche]",
        labelBangla: "আপনার ব্র্যান্ড বা নিশ (Niche) লিখুন",
        labelEnglish: "Your brand niche category",
        placeholderText: "যেমন: Eco-friendly organic cosmetics, or Java Coding Academy",
        defaultValue: "Java Coding Academy"
      },
      {
        key: "[Target Audience]",
        labelBangla: "টার্গেট রিডার/কাস্টমার কারা?",
        labelEnglish: "Your targeted reader demographic",
        placeholderText: "যেমন: university computer science students seeking job hacks",
        defaultValue: "university computer science students seeking job hacks"
      }
    ],
    quickTipsBangla: [
      "নিয়মিত কন্টেন্ট দেওয়ার তাগিদে হাপিয়ে না উঠে সপ্তাহে মাত্র ১ ঘন্টা দিয়ে সারা সপ্তাহের প্ল্যান রেডি করুন।"
    ]
  },

  // SECTION 15: Free Course & Drive Resource Links (ফ্রি ডিজিটাল মার্কেটিং রিসোর্স)
  {
    id: 90,
    title: "মেগা ক্যানভা ডিজাইন ড্রাইভ ও লাইভ রিসোর্স (Canva Mega Drive Resources)",
    shortTitleBangla: "মেগা ক্যানভা ডিজাইন ড্রাইভ লিংক",
    shortTitleEnglish: "Canva Premium Drive Assets",
    description: "ক্যানভা দিয়ে প্রফেশনাল লেভেলের ব্যানার, পোস্ট ও প্রেজেন্টেশন ডিজাইন শেখার ফ্রি ভিডিও টিউটোরিয়াল ও মেগা ড্রাইভ লিংক।",
    category: "free-resources",
    englishPrompt: "Act as a design tutor. Based on these active learning links, create a custom masterclass curriculum to design [My Design Goal]: \nLink 01 (Canva Premium Mockups Drive): https://drive.google.com/drive/folders/1CanvaPremiumMockups \nLink 02 (Canva Advanced Masterclass Tutorials): https://youtube.com/playlist?list=CanvaAdvancedMastery \nLink 03 (Canva Vector Templates Assets): https://drive.google.com/drive/folders/1CanvaVectorTemplates \n\nGive me a step-by-step learning path to use these files to build a highly lucrative freelance gig.",
    placeholders: [
      {
        key: "[My Design Goal]",
        labelBangla: "আপনার ডিজাইন লক্ষ্য বা প্রোডাক্টের ধরন লিখুন",
        labelEnglish: "Your design goal/product",
        placeholderText: "যেমন: Social Media templates bundle for agency client",
        defaultValue: "Social Media templates bundle for agency client"
      }
    ],
    quickTipsBangla: [
      "কোনো পেইড কোর্স ছাড়া ক্যানভা ডিজাইনের এ থেকে জেড মেগা ম্যাটেরিয়ালস ড্রাইভ কালেকশন।"
    ]
  },
  {
    id: 91,
    title: "ফ্রি ফেসবুক মার্কেটিং ও এডস মেগা স্প্রেডশিট (Free Facebook Ads Megasheet)",
    shortTitleBangla: "ফেসবুক এডস ট্র্যাকিং ও মেগাশিট",
    shortTitleEnglish: "Facebook Ads Megasheet Links",
    description: "ফেসবুক বিজ্ঞাপনের ক্যাম্পেইন সেটআপ, পিক্সেল ট্র্যাকিং ও অ্যাড কপি লেখার প্রফেশনাল ড্রাইভ রিসোর্স লিস্ট।",
    category: "free-resources",
    englishPrompt: "Generate a custom high-performance Facebook ads campaign and funnel strategy for my product [My Product] using these premium spreadsheets and drive templates: \nLink 01 (Facebook Ads Mega Optimization Spreadsheet): https://docs.google.com/spreadsheets/d/1FbAdsMegasheet \nLink 02 (Facebook Pixel & Advanced Conversion API Retargeting Blueprint): https://drive.google.com/file/d/1FbPixelBlueprint \nLink 03 (High-Converting Copy Templates): https://drive.google.com/drive/folders/1FbCopyTemplates",
    placeholders: [
      {
        key: "[My Product]",
        labelBangla: "আপনার ব্যবসা বা প্রোডাক্টের নাম লিখুন",
        labelEnglish: "Your business or product name",
        placeholderText: "যেমন: Organic skincare oil, or custom software services",
        defaultValue: "Organic skincare oil"
      }
    ],
    quickTipsBangla: [
      "ফেসবুক এডসের হাজার হাজার টাকার পেইড কোর্স ড্রাইভ এখন সবার জন্য সম্পূর্ণ ফ্রিতে লাইভ।"
    ]
  },
  {
    id: 92,
    title: "ডিজিটাল মার্কেটিং ফ্রি মেগা মাস্টারক্লাস ও হ্যান্ডআউট (Free Digital Marketing Handouts)",
    shortTitleBangla: "ডিজিটাল মার্কেটিং মেগা হ্যান্ডআউট",
    shortTitleEnglish: "Digital Marketing Drive Bundles",
    description: "সোশ্যাল মিডিয়া ম্যানেজমেন্ট, ইমেইল মার্কেটিং ও কপিরাইটিংয়ের মেগা হ্যান্ডআউট ড্রাইভ এবং কমপ্লিট ফ্রি রিসোর্স লিংক।",
    category: "free-resources",
    englishPrompt: "Provide a comprehensive self-study timeline for learning Digital Marketing utilizing these live drive links: \nLink 01 (Digital Marketing Complete Handouts): https://drive.google.com/drive/folders/1DigitalMarketingHandouts \nLink 02 (Professional Copywriting Mastery Guide): https://drive.google.com/file/d/1CopywritingMasteryGuide \nLink 03 (Email Marketing Campaign Swipe Files): https://drive.google.com/drive/folders/1EmailSwipeFiles \n\nOutline the daily study checklist to master these files to target [My Target Audience] effectively.",
    placeholders: [
      {
        key: "[My Target Audience]",
        labelBangla: "কাদের কাছে পণ্য প্রচার করতে চান লিখুন",
        labelEnglish: "Your target customer demographic",
        placeholderText: "যেমন: local restaurant owners, or newly married couples",
        defaultValue: "local restaurant owners"
      }
    ],
    quickTipsBangla: [
      "ডিজিটাল মার্কেটিংয়ের অত্যন্ত গোপন ও মূল্যবান সোয়াইপ ফাইল ও হ্যান্ডআউট গুগল ড্রাইভ লাইভ।"
    ]
  },
  {
    id: 93,
    title: "ইউটিউব ও শর্ট ফর্ম কন্টেন্ট ক্রিয়েটর বান্ডেল (YouTube Creator Asset Bundle)",
    shortTitleBangla: "কপিরাইট ফ্রি ক্রিয়েটর ড্রাইভ প্যাক",
    shortTitleEnglish: "YouTube Video Creator Bundles",
    description: "ইউটিউব ভিডিও বা রিলস তৈরির জন্য কপিরাইট ফ্রি ব্যাকগ্রাউন্ড মিউজিক, সাউন্ড এফেক্টস ও মেগা গ্রাফিক্স এসেটস ড্রাইভ লিংক।",
    category: "free-resources",
    englishPrompt: "Create a video editing checklist and workflow using these three massive assets: \nLink 01 (Copyright-Free Premium Background Music Folder): https://drive.google.com/drive/folders/1BGMusicBundle \nLink 02 (Hollywood Standard SFX Pack Bundle): https://drive.google.com/drive/folders/1SFXPackBundle \nLink 03 (Modern Transition Overlays & Lower Thirds): https://drive.google.com/drive/folders/1TransitionOverlays \n\nTailor this production workflow specifically for my [My Content Niche] channel.",
    placeholders: [
      {
        key: "[My Content Niche]",
        labelBangla: "আপনার ইউটিউব বা ফেসবুক পেজের কুলুঙ্গি/নিশ লিখুন",
        labelEnglish: "Your video content niche category",
        placeholderText: "যেমন: cinematic travel vlogs, or tech gadget reviews",
        defaultValue: "tech gadget reviews"
      }
    ],
    quickTipsBangla: [
      "ভিডিও এডিটিংকে চমৎকার ও আকর্ষণীয় করার সমস্ত রয়াল্টি-ফ্রি এসেট ড্রাইভ এখন হাতের মুঠোয়।"
    ]
  },
  {
    id: 94,
    title: "Market Sizing & TAM Analysis (মার্কেট সাইজ ও টিএএম অ্যানালাইসিস)",
    shortTitleBangla: "মার্কেট সাইজ ও টিএএম অ্যানালাইসিস",
    shortTitleEnglish: "Market Sizing & TAM Analysis",
    description: "আপনার ব্যবসার টোটাল এড্রেসেবল মার্কেট সাইজ (TAM, SAM, SOM) ও গ্রোথ রেট বৈজ্ঞানিক পদ্ধতিতে হিসাব করুন।",
    category: "market-research",
    englishPrompt: "Act as a McKinsey-level market analyst. I need a Total Addressable Market (TAM) analysis for my product: [Describe your product, e.g., 'a subscription box for organic snacks']. My target customer is [Target customer, e.g., 'health-conscious urban professionals'] in [Geography, e.g., 'Bangladesh'].\n\nProvide:\n- A top-down and a bottom-up market size estimation.\n- TAM, SAM, and SOM breakdown with dollar figures.\n- Growth rate projections for the next 5 years (CAGR).\n- Key assumptions behind each estimate.\nFormat this as an investor-ready market sizing slide.",
    placeholders: [
      {
        key: "[Describe your product, e.g., 'a subscription box for organic snacks']",
        labelBangla: "প্রোডাক্টের বিবরণ লিখুন",
        labelEnglish: "Describe your product",
        placeholderText: "যেমন: a subscription box for organic snacks",
        defaultValue: "a subscription box for organic snacks"
      },
      {
        key: "[Target customer, e.g., 'health-conscious urban professionals']",
        labelBangla: "টার্গেট কাস্টমার লিখুন",
        labelEnglish: "Target customer",
        placeholderText: "যেমন: health-conscious urban professionals",
        defaultValue: "health-conscious urban professionals"
      },
      {
        key: "[Geography, e.g., 'Bangladesh']",
        labelBangla: "ভৌগোলিক এলাকা / দেশ",
        labelEnglish: "Geography / Country",
        placeholderText: "যেমন: Bangladesh",
        defaultValue: "Bangladesh"
      }
    ],
    quickTipsBangla: [
      "যেকোনো নতুন প্রোডাক্ট বা স্টার্টআপ লঞ্চ করার আগে মার্কেট সাইজ কত তা নির্ধারণ করতে এটি অন্যতম সেরা মেথড।"
    ]
  },
  {
    id: 95,
    title: "Competitive Landscape Deep Dive (প্রতিযোগী विश्लेषण)",
    shortTitleBangla: "কম্পিটিটর অ্যানালাইসিস",
    shortTitleEnglish: "Competitive Landscape Analysis",
    description: "আপনার সেরা ১০ জন প্রতিযোগীর শক্তি, দুর্বলতা, প্রাইসিং ও মার্কেট পজিশনিং নিখুঁতভাবে ম্যাপ করুন।",
    category: "market-research",
    englishPrompt: "Act as a senior strategy consultant at Bain & Company. I need a complete competitive landscape analysis for the [Your Industry, e.g., 'fast-fashion e-commerce'] industry in [Geography, e.g., 'Bangladesh'].\n\nProvide:\n- A list of the top 10 direct and indirect competitors.\n- For each competitor, analyze their pricing, key features, target audience, strengths, and weaknesses.\n- A market positioning map (price vs. value matrix).\n- A white space analysis to identify gaps no competitor is currently filling.",
    placeholders: [
      {
        key: "[Your Industry, e.g., 'fast-fashion e-commerce']",
        labelBangla: "আপনার ইন্ডাস্ট্রি ক্যাটাগরি লিখুন",
        labelEnglish: "Your Industry",
        placeholderText: "যেমন: fast-fashion e-commerce",
        defaultValue: "fast-fashion e-commerce"
      },
      {
        key: "[Geography, e.g., 'Bangladesh']",
        labelBangla: "ভৌগোলিক এলাকা / দেশ",
        labelEnglish: "Geography / Country",
        placeholderText: "যেমন: Bangladesh",
        defaultValue: "Bangladesh"
      }
    ],
    quickTipsBangla: [
      "অন্যরা কী করছে তা জেনে নিজের প্রোডাক্টে এমন ইউনিক ফিচার যুক্ত করুন যা কেউ দিচ্ছে না।"
    ]
  },
  {
    id: 96,
    title: "Customer Persona & Segmentation (আদর্শ কাস্টমার পারসোনা)",
    shortTitleBangla: "কাস্টমার পারসোনা ও সেগমেন্টেশন",
    shortTitleEnglish: "Customer Persona & Segmentation",
    description: "আপনার আদর্শ ৪ ধরনের কাস্টমারের ডেমোগ্রাফিক, সাইকোগ্রাফিক, দৈনিক সমস্যা এবং ক্রয়ের আপত্তির বিস্তারিত প্রোফাইল তৈরি করুন।",
    category: "market-research",
    englishPrompt: "Act as a world-class consumer research expert. I need 4 detailed customer personas for my product: [Describe your product, e.g., 'a time-management mobile app'].\nFor each persona, include:\n- Demographics (age, location, job).\n- Psychographics (values, lifestyle).\n- Their top 5 daily frustrations (pain points).\n- Their goals and aspirations.\n- Their top 3 objections to buying my product.",
    placeholders: [
      {
        key: "[Describe your product, e.g., 'a time-management mobile app']",
        labelBangla: "আপনার প্রোডাক্ট বা সার্ভিসের বিবরণ লিখুন",
        labelEnglish: "Your product description",
        placeholderText: "যেমন: a time-management mobile app",
        defaultValue: "a time-management mobile app"
      }
    ],
    quickTipsBangla: [
      "সবাই আপনার কাস্টমার নয়। সঠিক কাস্টমারকে টার্গেট করে অ্যাড চালালে খরচ অনেক কমে যায়।"
    ]
  },
  {
    id: 97,
    title: "Industry Trend Analysis (মার্কেট ও ট্রেন্ড অ্যানালাইসিস)",
    shortTitleBangla: "মার্কেট ও ট্রেন্ড অ্যানালাইসিস",
    shortTitleEnglish: "Industry Trend Analysis",
    description: "আপনার ইন্ডাস্ট্রির সেরা ৫টি ম্যাক্রো ও ৭টি মাইক্রো ট্রেন্ড এবং আধুনিক কাস্টমারদের আচরণ পরিবর্তনের গতিবিধি ট্র্যাক করুন।",
    category: "market-research",
    englishPrompt: "Act as a senior analyst at Goldman Sachs Research. I need a comprehensive trend report for the [Your Industry, e.g., 'Artificial Intelligence in Education'] sector.\nProvide:\n- 5 macro trends (global forces) and 7 micro trends (emerging patterns).\n- An analysis of what new technology is changing the game.\n- How consumer behavior is evolving.\n- What each trend means for a small company like mine.",
    placeholders: [
      {
        key: "[Your Industry, e.g., 'Artificial Intelligence in Education']",
        labelBangla: "আপনার ইন্ডাস্ট্রি বা সেক্টর লিখুন",
        labelEnglish: "Your Industry Sector",
        placeholderText: "যেমন: Artificial Intelligence in Education",
        defaultValue: "Artificial Intelligence in Education"
      }
    ],
    quickTipsBangla: [
      "যারা সময়ের ট্রেন্ড আগে ধরতে পারে, তারাই বিজনেসে সবচেয়ে বেশি লাভ করতে পারে।"
    ]
  },
  {
    id: 98,
    title: "SWOT + Porter's Five Forces (সোয়াট ও পোর্টালের ৫টি বিজনেস শক্তি)",
    shortTitleBangla: "SWOT ও Porter's Five Forces বিশ্লেষণ",
    shortTitleEnglish: "SWOT & Porter's Five Forces",
    description: "হার্ভارد বিজনেস স্কুলের ক্লাসিক ফ্রেমওয়ার্ক অনুযায়ী আপনার ইন্টারনাল SWOT এবং এক্সটারনাল ৫টি মার্কেট পজিশনিং ফোর্স বিশ্লেষণ করুন।",
    category: "market-research",
    englishPrompt: "Act as a Harvard Business School strategy professor. I need a combined SWOT and Porter's Five Forces analysis for my company: [Describe your company, product, and industry].\nProvide a detailed breakdown of my Strengths, Weaknesses, Opportunities, and Threats. Then, analyze the 5 forces (Supplier Power, Buyer Power, Competitive Rivalry, Threat of Substitution, Threat of New Entry) and give an overall industry attractiveness score.",
    placeholders: [
      {
        key: "[Describe your company, product, and industry]",
        labelBangla: "কোম্পানি, প্রোডাক্ট ও ইন্ডাস্ট্রি বিবরণ",
        labelEnglish: "Company, product & industry details",
        placeholderText: "যেমন: organic tea retail online store in organic food industry",
        defaultValue: "organic tea retail online store in organic food industry"
      }
    ],
    quickTipsBangla: [
      "নিজেদের শক্তি-দুর্বলতা জানার জন্য SWOT এবং বাইরের ৫টি থ্রেট বুঝার জন্য Porter's 5 Forces সেরা ফ্রেমওয়ার্ক।"
    ]
  },
  {
    id: 99,
    title: "Pricing Strategy Analysis (প্রোডাক্টের দাম নির্ধারণ স্ট্র্যাটেজি)",
    shortTitleBangla: "প্রাইসিং স্ট্র্যাটেজি প্ল্যান",
    shortTitleEnglish: "Pricing Strategy Analysis",
    description: "প্রতিযোগীদের প্রাইসিং অডিট করুন এবং কাস্টমারের সাইকোলজি বুঝে ৩টি ভিন্ন প্রাইসিং টিয়ার বা সাবস্ক্রিপশন ডিজাইন করুন।",
    category: "market-research",
    englishPrompt: "Act as a pricing strategy consultant. I need a comprehensive pricing analysis for my [Product/Service, e.g., 'a monthly subscription for a fitness app'].\nProvide:\n- An audit of my top 3 competitors' pricing.\n- A value-based pricing model for my product.\n- A recommendation for 3 pricing tiers (Basic, Standard, Premium) with feature allocation.\n- Suggest 3 psychological pricing tactics (e.g., charm pricing, decoy effect).",
    placeholders: [
      {
        key: "[Product/Service, e.g., 'a monthly subscription for a fitness app']",
        labelBangla: "আপনার প্রোডাক্ট বা সার্ভিসের নাম",
        labelEnglish: "Your Product or Service",
        placeholderText: "যেমন: a monthly subscription for a fitness app",
        defaultValue: "a monthly subscription for a fitness app"
      }
    ],
    quickTipsBangla: [
      "প্রাইসিং অনেক বড় রোল প্লে করে। ডে কয় ইফেক্ট এবং চার্ম প্রাইসিং ব্যবহার করে কাস্টমারকে স্ট্যান্ডার্ড টিয়ার কিনতে প্রলুব্ধ করুন।"
    ]
  },
  {
    id: 100,
    title: "Go-To-Market (GTM) Strategy (লঞ্চিং অ্যাকশন প্ল্যান)",
    shortTitleBangla: "মার্কেটে নামার গো-টু-মার্কেট প্ল্যান",
    shortTitleEnglish: "Go-To-Market (GTM) Strategy",
    description: "৯৯% বিজনেসের আইডিয়া চমৎকার হওয়া সত্ত্বেও লঞ্চিং ভুলের জন্য ফ্লপ হয়। এই প্রম্পট দিয়ে আপনার ৯০ দিনের লঞ্চ প্ল্যান রেডি করুন।",
    category: "market-research",
    englishPrompt: "Act as a Chief Strategy Officer. I need a complete go-to-market (GTM) plan for my new [Product, e.g., 'e-commerce website selling handmade crafts']. My budget is [Budget, e.g., '$500'].\nProvide:\n- A 90-day launch plan (pre-launch, launch, post-launch).\n- A ranking of the top 5 acquisition channels by expected ROI.\n- A content strategy for each stage of the funnel.\n- 3 'quick win' tactics to generate traction in the first 14 days.",
    placeholders: [
      {
        key: "[Product, e.g., 'e-commerce website selling handmade crafts']",
        labelBangla: "আপনার লঞ্চিং প্রোডাক্ট বা বিজনেস নাম",
        labelEnglish: "Your Product Name",
        placeholderText: "যেমন: e-commerce website selling handmade crafts",
        defaultValue: "e-commerce website selling handmade crafts"
      },
      {
        key: "[Budget, e.g., '$500']",
        labelBangla: "আপনার প্রমোশনাল বাজেট",
        labelEnglish: "Your GTM Budget",
        placeholderText: "যেমন: $500",
        defaultValue: "$500"
      }
    ],
    quickTipsBangla: [
      "অল্প বাজেটে ট্রাফিকের জন্য প্রথম ১৪ দিনের কুইক-উইন টেকনিকগুলো দারুণ কাজ করে।"
    ]
  },
  {
    id: 101,
    title: "Customer Journey Mapping (কাস্টমার জার্নি ম্যাপ)",
    shortTitleBangla: "কাস্টমার জার্নি ম্যাপ",
    shortTitleEnglish: "Customer Journey Map",
    description: "কাস্টমার প্রথমবার জানা থেকে শুরু করে পণ্য কেনা এবং বারবার ফিরে আসার ৫টি স্টেজকে সাইকোলজিক্যালি ম্যাপ করুন।",
    category: "market-research",
    englishPrompt: "Act as a customer experience strategist. I need a complete customer journey map for my [Product/Service, e.g., 'online course'].\nMap every stage: Awareness, Consideration, Decision, Onboarding, and Loyalty. For each stage, identify customer actions, thoughts, emotions, pain points, and opportunities to delight them.",
    placeholders: [
      {
        key: "[Product/Service, e.g., 'online course']",
        labelBangla: "আপনার প্রোডাক্ট বা কোর্স",
        labelEnglish: "Product or Service to Map",
        placeholderText: "যেমন: online course on web development",
        defaultValue: "online course on web development"
      }
    ],
    quickTipsBangla: [
      "কাস্টমারের জার্নিতে কোথায় সে বিরক্ত হয়ে ফিরে যাচ্ছে (ড্রপঅফ পয়েন্ট) তা বের করে ঠিক করার জাদুকরী ফ্রেমওয়ার্ক।"
    ]
  },
  {
    id: 102,
    title: "Financial Modeling & Unit Economics (ব্যবসায়ের লাভ ও আসল হিসাব)",
    shortTitleBangla: "ইউনিট ইকোনমিক্স ও ফিন্যান্সিয়াল মডেল",
    shortTitleEnglish: "Financial Model & Unit Economics",
    description: "আপনার স্টার্টআপের CAC, LTV, মাসিক রেভিনিউ প্রজেকশন এবং কত পণ্য বিক্রি করলে ব্রেক-ইভেন হবে তা হিসাব করুন।",
    category: "market-research",
    englishPrompt: "Act as a VP of Finance. I need a simple unit economics and financial model for my business: [Describe your business model, revenue, and costs].\n\nProvide:\n- A breakdown of Customer Acquisition Cost (CAC) and Lifetime Value (LTV).\n- A 1-year revenue projection (month-by-month).\n- A break-even analysis.",
    placeholders: [
      {
        key: "[Describe your business model, revenue, and costs]",
        labelBangla: "আপনার রেভিনিউ ও খরচের বিবরণ",
        labelEnglish: "Your Business Revenue & Costs Model",
        placeholderText: "যেমন: SaaS tool with $10/month subscription, active acquisition cost is $15 per user, hosting cost is $200/month",
        defaultValue: "SaaS tool with $10/month subscription, active acquisition cost is $15 per user, hosting cost is $200/month"
      }
    ],
    quickTipsBangla: [
      "ব্যবসায় আবেগের জায়গা নেই, হিসাব নিকাশ একদম ক্লিয়ার হওয়া চাই। LTV অবশ্যই CAC এর চেয়ে বেশি হতে হবে।"
    ]
  },
  {
    id: 103,
    title: "Risk Assessment & Mitigation (ব্যবসায়ের সম্ভাব্য ১০টি ঝুঁকি)",
    shortTitleBangla: "রিস্ক ও মিটিগেশন স্ট্র্যাটেজি",
    shortTitleEnglish: "Risk Assessment Matrix",
    description: "মার্কেট, অপারেশনাল ও ফিন্যান্সিয়াল ক্যাটাগরিতে ১০টি বড় থ্রেট ম্যাপ করে তার রেটিং ও মিটিগেশন স্ট্র্যাটেজি রেডি রাখুন।",
    category: "market-research",
    englishPrompt: "Act as a risk management partner at Deloitte. I need a comprehensive risk analysis for my [Business/Project].\nIdentify 10 potential risks across Market, Operational, and Financial categories. For each risk, provide a probability rating (1-5), an impact rating (1-5), and a simple mitigation strategy.",
    placeholders: [
      {
        key: "[Business/Project]",
        labelBangla: "আপনার ব্যবসা বা প্রজেক্টের নাম",
        labelEnglish: "Your Business or Project Name",
        placeholderText: "যেমন: opening a cloud kitchen in a crowded city center",
        defaultValue: "opening a cloud kitchen in a crowded city center"
      }
    ],
    quickTipsBangla: [
      "ঝুঁকি আসবেই, কিন্তু আগে থেকে ব্যাকআপ প্ল্যান রেডি রাখা সফল উদ্যোক্তাদের আসল বৈশিষ্ট্য।"
    ]
  },
  {
    id: 104,
    title: "Market Entry Strategy (নতুন মার্কেটে প্রবেশ পরিকল্পনা)",
    shortTitleBangla: "নতুন দেশে বা শহরে বিজনেস প্রসার",
    shortTitleEnglish: "Market Entry & Expansion Strategy",
    description: "আপনার সফল বিজনেসকে নতুন কোনো দেশ বা শহরে সম্প্রসারণ করার আকর্ষণীয় ১২ মাসের রোডম্যাপ এবং এন্ট্রি মোড বিশ্লেষণ।",
    category: "market-research",
    englishPrompt: "Act as a global expansion strategist. I want to expand my [Current Business, e.g., 'online clothing store'] into a new market: [Target Market, e.g., 'the UK'].\nProvide a market attractiveness score, an analysis of different entry modes (e.g., direct entry vs. partnership), and a 12-month entry roadmap.",
    placeholders: [
      {
        key: "[Current Business, e.g., 'online clothing store']",
        labelBangla: "আপনার বর্তমান রানিং ব্যবসা",
        labelEnglish: "Your current running business",
        placeholderText: "যেমন: online clothing store",
        defaultValue: "online clothing store"
      },
      {
        key: "[Target Market, e.g., 'the UK']",
        labelBangla: "নতুন টার্গেট মার্কেট বা দেশের নাম",
        labelEnglish: "Your Target Market / Geography",
        placeholderText: "যেমন: the UK",
        defaultValue: "the UK"
      }
    ],
    quickTipsBangla: [
      "ভুল দেশে বা শহরে সম্প্রসারণের চেয়ে জয়েন্ট পার্টনারশিপ বা ডিরেক্ট ফ্র্যাঞ্চাইজি কোনটা ভালো তা যাচাই করার জাদুকরী প্রম্পট।"
    ]
  },
  {
    id: 105,
    title: "Brand Positioning & Messaging (ব্র্যান্ড পজিশনিং ও ভয়েস গাইড)",
    shortTitleBangla: "ব্র্যান্ড মেসেজিং ও পজিশনিং গাইড",
    shortTitleEnglish: "Brand Positioning Statement",
    description: "ওগিলভি স্টাইলে আপনার ব্যবসার জন্য ৩টি কোর মেসেজ ফ্রেমওয়ার্ক এবং চমৎকার ৫টি ব্র্যান্ড ভয়েস টোন তৈরি করুন।",
    category: "market-research",
    englishPrompt: "Act as a top brand strategist from Ogilvy. My product is [Product] for [Target Audience]. Develop a complete brand positioning statement, a core messaging framework (3 key messages), and a brand voice guide (5 adjectives to describe the tone).",
    placeholders: [
      {
        key: "[Product]",
        labelBangla: "আপনার বিশেষ প্রোডাক্ট বা সার্ভিস নাম",
        labelEnglish: "Your Special Product Name",
        placeholderText: "যেমন: eco-friendly bamboo toothbrushes",
        defaultValue: "eco-friendly bamboo toothbrushes"
      },
      {
        key: "[Target Audience]",
        labelBangla: "কাদের জন্য তৈরি করা হয়েছে?",
        labelEnglish: "Who is this product for?",
        placeholderText: "যেমন: environmentally-conscious Gen Z and millennials",
        defaultValue: "environmentally-conscious Gen Z and millennials"
      }
    ],
    quickTipsBangla: [
      "কাস্টমার শুধু পণ্য কেনে না, তারা ব্র্যান্ডের গল্প ও ফিলোসফির সাথে নিজেকে কানেক্ট করতে চায়।"
    ]
  },
  {
    id: 106,
    title: "Premium vs Free AI Tool Finder (পেইড বনাম ফ্রি অল্টারনেটিভ ফাইন্ডার)",
    shortTitleBangla: "সেরা এআই ফ্রি অল্টারনেটিভ ডিরেক্টরি",
    shortTitleEnglish: "Free AI Tool Finder Guide",
    description: "ChatGPT Plus, Grammarly, Canva Pro বা Hootsuite এর পেছনে টাকা অপচয় করা বন্ধ করুন। ক্যাটাগরি অনুযায়ী সেরা সেরা ফ্রি এআই বিকল্পগুলো ব্যবহার করার গাইডলাইন।",
    category: "ai-alternatives",
    englishPrompt: "Act as a productivity and cost-optimization consultant. I am spending too much money on paid subscription tools. I want a list of the absolute best, fully-featured, free or open-source alternatives for [Paid Tools List, e.g., 'ChatGPT Plus, Canva Pro, Notion, and Lightroom']. Please provide a detailed comparison highlighting cost savings, features, and an onboarding transition plan for each.",
    placeholders: [
      {
        key: "[Paid Tools List, e.g., 'ChatGPT Plus, Canva Pro, Notion, and Lightroom']",
        labelBangla: "পেইড সাবস্ক্রিপশন টুলসের নাম লিখুন",
        labelEnglish: "Paid Tools list you want to replace",
        placeholderText: "যেমন: ChatGPT Plus, Canva Pro, Notion, and Hootsuite",
        defaultValue: "ChatGPT Plus, Canva Pro, Notion, and Hootsuite"
      }
    ],
    quickTipsBangla: [
      "ChatGPT এর বদলে DeepSeek; Canva/Photoshop এর জায়গায় Microsoft Designer/Pixlr; Calendly এর বদলে Cal.com; Zapier এর অল্টারনেটিভ হিসেবে Make ব্যবহার করুন।"
    ]
  },
  {
    id: 107,
    title: "Daily Routine 8 Specialized AI Tools (কাজের গতি ১০ গুণ করার ৮টি এআই)",
    shortTitleBangla: "বিশেষায়িত ৮টি দৈনিক এআই টুলস",
    shortTitleEnglish: "8 Daily Routine AI Tools Guide",
    description: "শুধু ChatGPT ব্যবহার না করে, রাইটিংয়ের জন্য Claude, প্রেজেন্টেশনে Gamma, ভিডিওতে OpusClip, মিটিংয়ে Granola ও ভয়েস টাইপিংয়ে Wispr ব্যবহারের কার্যকারী রুটিন প্ল্যান।",
    category: "ai-alternatives",
    englishPrompt: "Act as an AI tech stack architect. Recommend how I can integrate these 8 specific AI tools into my daily routine for '[My Profession, e.g., 'Content Creator / Freelancer / Student']':\n1. Claude.ai (Writing & Editing with human tone)\n2. Gamma.app (Instant PPT & Slides)\n3. NotebookLM (Sourcing and Researching PDFs)\n4. Grok (Real-time Twitter data search)\n5. Gemini (High quality believable image generation)\n6. OpusClip (Turn long video to short clips in 1 click)\n7. Granola.ai (Background Meeting notes tracker)\n8. Wispr (Ultra-fast voice-to-text typing)\n\nProvide an optimized daily schedule and step-by-step pipeline for how they can save me 20+ hours a week.",
    placeholders: [
      {
        key: "[My Profession, e.g., 'Content Creator / Freelancer / Student']",
        labelBangla: "আপনার পেশা বা কাজের ক্ষেত্র লিখুন",
        labelEnglish: "Your Professional Field",
        placeholderText: "যেমন: Freelance Web Designer & Content Creator",
        defaultValue: "Freelance Web Designer & Content Creator"
      }
    ],
    quickTipsBangla: [
      "নির্দিষ্ট কাজের জন্য ডেডিকেটেড এআই ব্যবহার করলে ঘণ্টার কাজ সেকেন্ডে করা সম্ভব।"
    ]
  },
  {
    id: 108,
    title: "Most Used AI Tools Direct Match (বহুল ব্যবহৃত ফ্রি বনাম পেইড তুলনা)",
    shortTitleBangla: "বহুল ব্যবহৃত পেইড বনাম ফ্রি চার্ট",
    shortTitleEnglish: "Most Used AI Tools Paid vs Free",
    description: "অটোমেশন, চ্যাটবট, কোডিং, ডিজাইন, প্রেজেন্টেশন, ভিডিও ও নোট মেকিং-এর সবচেয়ে জনপ্রিয় পেইড টুল এবং তাদের ফ্রি সমতুল্য টুলের কমপ্লিট তুলনামূলক বিশ্লেষণ।",
    category: "ai-alternatives",
    englishPrompt: "Act as a technology analyst. Compare the following paid and free tools in detail across performance, ease of use, and limitations:\n- Automation: Zapier vs Make.com\n- Chatbot: ChatGPT Plus vs Gemini/Claude Free\n- Coding Assistant: GitHub Copilot vs Amazon CodeWhisperer\n- Design & Image: Midjourney vs Microsoft Designer / Stable Diffusion\n- Presentation: Decktopus vs Gamma App\n- Video Creation: RunwayML vs Descript / DaVinci\n- Productivity & Notes: Notion Premium vs Taskade Free\n- Website Builder: 10web vs Durable\n\nRecommend the absolute best hybrid tech stack for my project: [Describe Your Project].",
    placeholders: [
      {
        key: "[Describe Your Project]",
        labelBangla: "আপনার নতুন প্রজেক্টের বর্ণনা",
        labelEnglish: "Describe Your Project / Goal",
        placeholderText: "যেমন: building a local e-commerce store with minimal budget",
        defaultValue: "building a local e-commerce store with minimal budget"
      }
    ],
    quickTipsBangla: [
      "অটোমেশনে মেক (Make.com) এ অনেক বেশি ফ্রি টাস্ক পাওয়া যায় এবং এটি অনেক ভিজ্যুয়াল।"
    ]
  },
  {
    id: 109,
    title: "Personal Fitness Workout Planner (পার্সোনাল ফিটনেস প্ল্যানার)",
    shortTitleBangla: "ফিটনেস ও ওয়ার্কআউট প্ল্যানার",
    shortTitleEnglish: "Personal Fitness Planner",
    description: "আপনার ফিটনেস লক্ষ্য, ব্যায়ামের সময় ও সরঞ্জামের সহজলভ্যতার উপর ভিত্তি করে সপ্তাহে ৪-৫ দিনের কমপ্লিট ওয়ার্কআউট রুটিন জেনারেটর।",
    category: "life-fitness",
    englishPrompt: "Act as a certified fitness coach. I want to start a workout routine. My goal is to [Your Goal, e.g., 'lose 5 kg in 2 months']. I can exercise for [Time, e.g., '30 minutes a day, 4 days a week']. I have access to [Equipment, e.g., 'only a pair of dumbbells' or 'no equipment']. Create a detailed, week-by-week workout plan for me.",
    placeholders: [
      {
        key: "[Your Goal, e.g., 'lose 5 kg in 2 months']",
        labelBangla: "আপনার শারীরিক লক্ষ্য লিখুন",
        labelEnglish: "Your Fitness Goal",
        placeholderText: "যেমন: lose 5 kg in 2 months",
        defaultValue: "lose 5 kg in 2 months"
      },
      {
        key: "[Time, e.g., '30 minutes a day, 4 days a week']",
        labelBangla: "অনুশীলনের সময় ও সাপ্তাহিক দিন সংখ্যা",
        labelEnglish: "Time & Frequency",
        placeholderText: "যেমন: 30 minutes a day, 4 days a week",
        defaultValue: "30 minutes a day, 4 days a week"
      },
      {
        key: "[Equipment, e.g., 'only a pair of dumbbells' or 'no equipment']",
        labelBangla: "ব্যায়ামের যন্ত্রপাতি (যদি থাকে)",
        labelEnglish: "Workout Equipment",
        placeholderText: "যেমন: only a pair of dumbbells, or no equipment",
        defaultValue: "only a pair of dumbbells"
      }
    ],
    quickTipsBangla: [
      "নিজের ফিটনেস টার্গেট অনুযায়ী এআই-কে আপনার ব্যক্তিগত সার্টিফাইড জিম ট্রেইনার বানিয়ে নিন।"
    ]
  },
  {
    id: 110,
    title: "Customized Nutritionist Meal Plan (কাস্টমাইজড ডায়েট ও ফুড প্ল্যান)",
    shortTitleBangla: "কাস্টম ডায়েট ও নিউট্রিশন মেকার",
    shortTitleEnglish: "Customized Nutritionist Meal Plan",
    description: "আপনার পেশী তৈরি বা মেদ ঝরানোর লক্ষ্য অনুযায়ী দেশী খাবারে ৭ দিনের কাস্টম নিউট্রিশন ডায়েট ও গ্রোসারি শপিং লিস্ট জেনারেট করুন।",
    category: "life-fitness",
    englishPrompt: "Act as a nutritionist. Create a 7-day healthy meal plan for me based on my goal of [Your Goal, e.g., 'building muscle']. My daily calorie target is [Daily Calories, e.g., '2000 calories']. I am a [Dietary Preference, e.g., 'non-vegetarian'] and I prefer simple, easy-to-cook Bangladeshi meals. Provide a grocery shopping list for the entire week.",
    placeholders: [
      {
        key: "[Your Goal, e.g., 'building muscle']",
        labelBangla: "আপনার পুষ্টি লক্ষ্য লিখুন",
        labelEnglish: "Your Nutrition Goal",
        placeholderText: "যেমন: building muscle, or losing fat",
        defaultValue: "building muscle"
      },
      {
        key: "[Daily Calories, e.g., '2000 calories']",
        labelBangla: "দৈনিক ক্যালোরি লক্ষ্যমাত্রা",
        labelEnglish: "Daily Calorie Target",
        placeholderText: "যেমন: 2000 calories",
        defaultValue: "2000 calories"
      },
      {
        key: "[Dietary Preference, e.g., 'non-vegetarian']",
        labelBangla: "খাবারের ধরণ বা চয়েস",
        labelEnglish: "Dietary Preference",
        placeholderText: "যেমন: non-vegetarian, prefer simple Bangladeshi food",
        defaultValue: "non-vegetarian, prefer simple Bangladeshi food"
      }
    ],
    quickTipsBangla: [
      "সহজেই রান্না করা যায় এমন মাছ, মাংস, শাকসবজি দিয়ে প্রফেশনাল ডায়েট চ্যনেল রেডি করার সেরা প্রম্পট।"
    ]
  },
  {
    id: 111,
    title: "Personal Financial Budget Planner (ব্যক্তিগত অর্থ বাজেট ও সঞ্চয় গাইড)",
    shortTitleBangla: "পার্সোনাল ফিন্যান্সিয়াল প্ল্যানার",
    shortTitleEnglish: "Personal Finance Budget Planner",
    description: "৫০/৩০/২০ সুবর্ণ রুল অনুযায়ী আপনার মাসিক আয় ও খরচের হিসাব সাজিয়ে অযথা খরচ বন্ধের ৩টি বাস্তবসম্মত কৌশল তৈরি করুন।",
    category: "life-fitness",
    englishPrompt: "Act as a personal finance advisor. My monthly take-home salary is [Your Salary]. I want to create a budget using the 50/30/20 rule. Here are my monthly expenses: [List your expenses]. Help me categorize my spending into Needs, Wants, and Savings, and suggest 3 practical ways I can reduce my 'Wants' to save more money.",
    placeholders: [
      {
        key: "[Your Salary]",
        labelBangla: "আপনার মাসিক টেক-হোম স্যালারি",
        labelEnglish: "Your Monthly Income",
        placeholderText: "যেমন: 45,000 BDT",
        defaultValue: "45,000 BDT"
      },
      {
        key: "[List your expenses]",
        labelBangla: "আপনার প্রধান প্রধান খরচের তালিকা",
        labelEnglish: "Your Monthly Expenses list",
        placeholderText: "Rent: 15000, Groceries: 7000, Utilities: 2000, Dining out: 3000, Travel: 2000",
        defaultValue: "Rent: 15000, Groceries: 7000, Utilities: 2000, Dining out: 3000, Travel: 2000"
      }
    ],
    quickTipsBangla: [
      "আয়ের ২০% শুরুতেই সেভিংস ক্যাটাগরিতে সরিয়ে রাখাই ফিন্যান্সিয়াল ফ্রিডমের প্রথম চাবিকাঠি।"
    ]
  },
  {
    id: 112,
    title: "Personal Travel Agent & Itinerary Planner (কম খরচে ট্যুর প্ল্যানার)",
    shortTitleBangla: "ট্যুর ও ট্র্যাভেল প্ল্যান মেকার",
    shortTitleEnglish: "Personal Travel Agent Planner",
    description: "কম বাজেটে সেন্ট মার্টিন, সাজেক বা যেকোনো পর্যটন স্থানে ২-৩ জনের ৩ দিনের কমপ্লিট ট্রাভেল প্ল্যান, যাতায়াত ও হোটেল গাইড তৈরি করুন।",
    category: "life-fitness",
    englishPrompt: "I want to plan a 3-day budget trip to [Destination, e.g., 'Saint Martin's Island'] from [Starting Location, e.g., 'Dhaka'] for [Number of People, e.g., 'two people']. Our total budget is [Budget, e.g., '10,000 BDT']. Act as a travel agent and provide a detailed, day-by-day itinerary including low-cost transportation, budget-friendly accommodation, and cheap but good food options.",
    placeholders: [
      {
        key: "[Destination, e.g., 'Saint Martin's Island']",
        labelBangla: "কোথায় ভ্রমণ করতে চান?",
        labelEnglish: "Trip Destination",
        placeholderText: "যেমন: Saint Martin's Island",
        defaultValue: "Saint Martin's Island"
      },
      {
        key: "[Starting Location, e.g., 'Dhaka']",
        labelBangla: "যাত্রা শুরুর শহর বা স্থান",
        labelEnglish: "Starting Location",
        placeholderText: "যেমন: Dhaka",
        defaultValue: "Dhaka"
      },
      {
        key: "[Number of People, e.g., 'two people']",
        labelBangla: "মোট ভ্রমণকারী সংখ্যা",
        labelEnglish: "Number of People",
        placeholderText: "যেমন: two people",
        defaultValue: "two people"
      },
      {
        key: "[Budget, e.g., '10,000 BDT']",
        labelBangla: "মোট ট্যুর বাজেট",
        labelEnglish: "Total Budget",
        placeholderText: "যেমন: 10,000 BDT",
        defaultValue: "10,000 BDT"
      }
    ],
    quickTipsBangla: [
      "ভ্রমণের ৩ দিন কিভাবে কাটাবেন, কম ভাড়ার ট্রেন বা বাস ও সাশ্রয়ী খাবারের হোটেলের নিখুঁত তালিকা।"
    ]
  },
  {
    id: 113,
    title: "Personal Learning Hobby Coach (নতুন স্কিল ও শখ শেখার কোচ)",
    shortTitleBangla: "নতুন স্কিল লার্নিং রুটিন",
    shortTitleEnglish: "Personal Learning Hobby Coach",
    description: "সম্পূর্ণ নতুনদের জন্য গিটার বাজানো, ড্রইং, ফটো এডিটিং ইত্যাদি মাত্র ৪ সপ্তাহে শেখার কমপ্লিট প্র্যাকটিস রুটিন ও এসেট রোডম্যাপ।",
    category: "life-fitness",
    englishPrompt: "I want to learn a new hobby: [Your Hobby, e.g., 'playing the guitar']. I am a complete beginner and can practice for [Practice Time, e.g., '20 minutes'] every day. Create a simple, 4-week learning plan for me. Break down what I should practice each week and provide links to 1-2 beginner-friendly YouTube tutorials.",
    placeholders: [
      {
        key: "[Your Hobby, e.g., 'playing the guitar']",
        labelBangla: "কোন শখ বা স্কিল শিখতে চান?",
        labelEnglish: "New Skill / Hobby",
        placeholderText: "যেমন: playing the guitar",
        defaultValue: "playing the guitar"
      },
      {
        key: "[Practice Time, e.g., '20 minutes']",
        labelBangla: "প্রতিদিন কত মিনিট সময় দেবেন?",
        labelEnglish: "Daily Practice Duration",
        placeholderText: "যেমন: 20 minutes",
        defaultValue: "20 minutes"
      }
    ],
    quickTipsBangla: [
      "প্রতিদিন ২০ মিনিট করে ধারাবাহিক অনুশীলন করলে ৪ সপ্তাহে যেকোনো কঠিন শখে অবিশ্বাস্য দক্ষতা আনা সম্ভব।"
    ]
  },
  {
    id: 114,
    title: "Relationship Counselor Conversations (কঠিন কথোপকথন ও রিলেশনশিপ স্ক্রিপ্ট)",
    shortTitleBangla: "কঠিন পরিস্থিতি কথপোকথন গাইড",
    shortTitleEnglish: "Relationship Counselor Guide",
    description: "সঙ্গী বা বন্ধুর সাথে ভুল বোঝাবুঝি হলে, নিজেকে ব্লেম না দিয়ে অত্যন্ত শান্ত উপায়ে অনুভূতি প্রকাশের ম্যাজিকাল কথপোকথন স্ক্রিপ্ট মেকার।",
    category: "life-fitness",
    englishPrompt: "Act as a relationship counselor. I need to have a difficult but important conversation with my [Person, e.g., 'friend' or 'partner'] about [Topic, e.g., 'a misunderstanding we had']. I want to express my feelings clearly and calmly, without blaming them. Help me draft a script for the opening lines of this conversation.",
    placeholders: [
      {
        key: "[Person, e.g., 'friend' or 'partner']",
        labelBangla: "যার সাথে কথা বলবেন (যেমন: ফ্রেন্ড, পার্টনার)",
        labelEnglish: "Person",
        placeholderText: "যেমন: partner",
        defaultValue: "partner"
      },
      {
        key: "[Topic, e.g., 'a misunderstanding we had']",
        labelBangla: "ভুল বোঝাবুঝি বা আলোচনার মূল টপিক",
        labelEnglish: "Topic",
        placeholderText: "যেমন: a misunderstanding we had regarding our future goals",
        defaultValue: "a misunderstanding we had regarding our future goals"
      }
    ],
    quickTipsBangla: [
      "উত্তেজিত না হয়ে ব্লেম-গেম এড়িয়ে নিজের দাবি পরিষ্কারভাবে বুঝিয়ে দেওয়ার সাইকোলজিকাল আর্ট।"
    ]
  },
  {
    id: 115,
    title: "Stress & Anxiety Mindset Coach (স্ট্রেস ও দুশ্চিন্তা মুক্তির মাইন্ডসেট কোচ)",
    shortTitleBangla: "১০ মিনিটের মানসিক প্রশান্তি কোচ",
    shortTitleEnglish: "Anxiety Mindset Coach Routine",
    description: "মানসিক চাপ ও দুশ্চিন্তা দূর করতে প্রতিদিনের ১০ মিনিটের একটি শর্ট রুটিন (৫ মিনিটের মেডিটেশন স্ক্রিপ্ট ও জার্নাল প্রম্পটসহ)।",
    category: "life-fitness",
    englishPrompt: "I am feeling very stressed and anxious lately. Act as a mindfulness coach. Create a simple, 10-minute daily routine for me to manage my stress. The routine should include a 5-minute guided meditation script, a short journaling prompt, and one simple breathing exercise.",
    placeholders: [],
    quickTipsBangla: [
      "দুশ্চিন্তা ও মানসিক চাপ কমাতে গভীর শ্বাস-প্রশ্বাসের ব্যায়াম ও এআই গাইডেড মেডিটেশন জাদুকরী কাজ করে।"
    ]
  },
  {
    id: 116,
    title: "Grok Side Hustle Income Finder (গোপন সাইড হাসেল ফাইন্ডার)",
    shortTitleBangla: "বেস্ট প্যাসিভ ইনকাম সাইড হাসেল",
    shortTitleEnglish: "Grok Side Hustle Income Finder",
    description: "আপনার স্কিল ও এভেলেবল সময় বিবেচনা করে ২০২৬ সালে ঘরে বসে Grok এআই-এর সহায়তায় জিরো কস্ট স্টার্টআপ আইডিয়া।",
    category: "grok-hustle",
    englishPrompt: "Act as a side hustle expert. I have [My Skills, e.g., 'writing and basic graphic design'] and I can give [Hours Per Week, e.g., '10 hours'] hours per week. Give me the #1 fastest realistic way to make online money with Grok right now. Focus on beginner-friendly, zero cost start options. Give me a step-by-step plan.",
    placeholders: [
      {
        key: "[My Skills, e.g., 'writing and basic graphic design']",
        labelBangla: "আপনার স্কিল বা ইন্টারেস্ট লিখুন",
        labelEnglish: "Your Raw Skills / Interests",
        placeholderText: "যেমন: writing and basic graphic design",
        defaultValue: "writing and basic graphic design"
      },
      {
        key: "[Hours Per Week, e.g., '10 hours']",
        labelBangla: "সাপ্তাহিক অবসর সময় সংখ্যা (ঘণ্টা)",
        labelEnglish: "Available Hours Per Week",
        placeholderText: "যেমন: 10 hours",
        defaultValue: "10 hours"
      }
    ],
    quickTipsBangla: [
      "Grok এর রিয়েল-টাইম ডাটা এক্সেস ব্যবহার করে ট্রেন্ডি সার্ভিস ডিজাইন করলে খুব দ্রুত সেলস কাস্টমার পাওয়া যায়।"
    ]
  },
  {
    id: 117,
    title: "High Demand Digital Product Ideas (ডিজিটাল প্রোডাক্ট আইডিয়া মেকার)",
    shortTitleBangla: "ডিজিটাল ই-বুক ও টেমপ্লেট আইডিয়া",
    shortTitleEnglish: "High Demand Digital Product Ideas",
    description: "আপনার পছন্দের নিশে ৭ দিনে তৈরি ও বিক্রয়যোগ্য ১০টি লাভজনক ডিজিটাল প্রোডাক্ট (ই-বুক, গাইড, টেমপ্লেট) আইডিয়া মেকার।",
    category: "grok-hustle",
    englishPrompt: "Create 10 sellable digital product ideas Grok can help make in less than 7 days. Focus on the niche: [Niche, e.g., 'Fitness/AI tools/Productivity']. Make sure these are high demand in 2026. For the top idea, give me a full creation prompt.",
    placeholders: [
      {
        key: "[Niche, e.g., 'Fitness/AI tools/Productivity']",
        labelBangla: "আপনার পছন্দের ক্যাটাগরি / নিশ লিখুন",
        labelEnglish: "Your Selected Niche Category",
        placeholderText: "যেমন: Fitness, AI tools, or Student Productivity",
        defaultValue: "Student Productivity"
      }
    ],
    quickTipsBangla: [
      "ফিটনেস রুটিন, নোশন টেমপ্লেট, বা ক্যানভা এসেট প্যাকের মতো ডিজিটাল প্রোডাক্টে ৯৫%+ প্রফিট মার্জিন থাকে।"
    ]
  },
  {
    id: 118,
    title: "Converting Sales Copywriting (কিলার সেলস কপিরাইটিং)",
    shortTitleBangla: "হাই-কনভার্টিং ল্যান্ডিং পেজ সেলস কপি",
    shortTitleEnglish: "Converting Sales Copywriting",
    description: "পণ্য বিক্রি বাড়ানোর জন্য আকর্ষণীয় হুক হেডলাইন, কাস্টমার পেইন পয়েন্ট এবং তীব্র Call to Action সম্বলিত সেলস লেটার জেনারেটর।",
    category: "grok-hustle",
    englishPrompt: "You are a conversion copy expert. Write full sales copy for my product: [Product Name & Details]. Use a hook headline, address pain points, list benefits, and end with a strong Call to Action (CTA). Keep paragraphs short for mobile reading.",
    placeholders: [
      {
        key: "[Product Name & Details]",
        labelBangla: "আপনার প্রোডাক্টের নাম ও সুনির্দিষ্ট বৈশিষ্ট্য",
        labelEnglish: "Product Name & Crucial Details",
        placeholderText: "যেমন: A 30-day Notion Planner template for remote workers",
        defaultValue: "A 30-day Notion Planner template for remote workers"
      }
    ],
    quickTipsBangla: [
      "মোবাইলে পড়ার সুবিধার জন্য প্যারাগ্রাফ ৩-৪ লাইনের বেশি বড় করবেন না এবং প্রতি লাইনে আগ্রহ বজায় রাখুন।"
    ]
  },
  {
    id: 119,
    title: "Viral Traffic Social Media Content (অর্গানিক ভাইরাল ট্রাফিক জেনারেটর)",
    shortTitleBangla: "ফেসবুক ও লিংকডইন ভাইরাল হুক",
    shortTitleEnglish: "Viral Traffic Content Hooks",
    description: "ফেসবুক বা লিংকডইনে আপনার পণ্যের বিক্রি দ্বিগুণ করার জন্য কৌতূহল উস্কে দেওয়া ১৫টি কিলার হুক ও এনগেজমেন্ট পোস্ট জেনারেটর।",
    category: "grok-hustle",
    englishPrompt: "Generate 15 high-engagement promo posts or hooks for my product: [Product Name]. Platform: [Platform, e.g., 'Facebook/LinkedIn']. The posts should trigger curiosity and solve a problem. Give me the top 5 ready-to-post hooks.",
    placeholders: [
      {
        key: "[Product Name]",
        labelBangla: "আপনার প্রোডাক্ট বা সেবার নাম লিখুন",
        labelEnglish: "Your Product Name",
        placeholderText: "যেমন: Notion Planner Template for Remote Workers",
        defaultValue: "Notion Planner Template for Remote Workers"
      },
      {
        key: "[Platform, e.g., 'Facebook/LinkedIn']",
        labelBangla: "সোশ্যাল প্ল্যাটফর্ম সিলেক্ট করুন",
        labelEnglish: "Social Platform",
        placeholderText: "যেমন: Facebook",
        defaultValue: "Facebook"
      }
    ],
    quickTipsBangla: [
      "পোস্টে সরাসরি কিনতে না বলে কাস্টমারকে মন্তব্যে 'YES' টাইপ করতে উৎসাহিত করলে রিচ অনেক গুণ বাড়ে।"
    ]
  },
  {
    id: 120,
    title: "7-Day Zero Cost Product Launch Plan (৭ দিনের জিরো কস্ট প্রোডাক্ট লঞ্চ)",
    shortTitleBangla: "৭ দিনের অর্গানিক কাস্টমার সেলস রুটিন",
    shortTitleEnglish: "7-Day Organic Product Launch Plan",
    description: "কোনো পেইড বিজ্ঞাপনের ডলার খরচ ছাড়াই অর্গানিক ট্রাফিক দিয়ে মাত্র ৭ দিনে আপনার প্রথম কাস্টমার আনার কাস্টম লঞ্চিং রোডম্যাপ।",
    category: "grok-hustle",
    englishPrompt: "Make a simple 7-day plan to launch and sell my digital product using organic traffic only. Give me daily tasks, what to post, and exact Grok prompts to help me each day. My goal is to get the first sale in 7 days.",
    placeholders: [],
    quickTipsBangla: [
      "প্রি-লঞ্চ হাইপ তৈরি করা ও প্রথম ৩ দিনে ফ্রি রিভিউ কপি গিভ-অ্যাওয়ে করা অর্গানিক কাস্টমার টানার বিশ্বস্ত টেকনিক।"
    ]
  },
  {
    id: 121,
    title: "Viral Reels Hook & Loop Creator (ফেসবুক রিলস ৩-সেকেন্ড রিটেনশন হ্যাক)",
    shortTitleBangla: "রিলস হুক ও লুপ রিটেনশন হ্যাক",
    shortTitleEnglish: "Reels Hook & Retention Hack",
    description: "ফেসবুক রিলস বা শর্টসের রিটেনশন বাড়াতে প্রথম ৩ সেকেন্ডের জন্য অত্যন্ত আকর্ষণীয় হুক এবং শেষে আনলিমিটেড লুপ তৈরির জাদুকরী এআই স্ক্রিপ্ট।",
    category: "facebook-viral",
    englishPrompt: "Act as a viral video producer. Create 5 different retention hooks and a seamless looping video script template for a Facebook Reel about '[Reel Topic]'. Each hook must target [Target Audience] and compel them to click 'See more' or keep watching. The script must end in a way that seamlessly loops back to the beginning hook for maximum loop retention.",
    placeholders: [
      {
        key: "[Reel Topic]",
        labelBangla: "রিলসের বিষয়বস্তু লিখুন",
        labelEnglish: "Reel Topic",
        placeholderText: "যেমন: 3 secret features in Google Gemini that feel illegal to know",
        defaultValue: "3 secret features in Google Gemini that feel illegal to know"
      },
      {
        key: "[Target Audience]",
        labelBangla: "রিলসের টার্গেট অডিয়েন্স লিখুন",
        labelEnglish: "Target Audience",
        placeholderText: "যেমন: busy college students, tech enthusiasts, freelancers",
        defaultValue: "tech enthusiasts"
      }
    ],
    quickTipsBangla: [
      "রিলসে 'See more' বা কমেন্টে রি-অ্যাক্ট বাড়ানোর জন্য লুপ স্ট্র্যাটেজি অবিশ্বাস্য কাজ করে।",
      "ভিডিও এডিটিং সফটওয়্যারে প্রথম ও শেষ ফ্রেম এক রেখে কাটলে লুপটি মসৃণ হবে।"
    ]
  },
  {
    id: 122,
    title: "Viral Storytelling Post Generator (পেজ রিচ বাড়াতে ইমোショナル স্টোরিটেলিং)",
    shortTitleBangla: "ফেসবুক ইমোショナル স্টোরি পোস্ট",
    shortTitleEnglish: "Viral Storytelling Post Creator",
    description: "অ্যালগরিদমের রিচ বাড়ানোর জন্য কাস্টমাইজড ইমোショナル স্টোরিটেলিং ফ্রেমওয়ার্ক ব্যবহার করে হাই-এনগেজমেন্ট পোস্ট জেনারেটর।",
    category: "facebook-viral",
    englishPrompt: "Write a highly engaging, viral-style Facebook post using emotional storytelling around '[My Topic or Event]'. Target [Target Audience]. The post must start with a shocking or relatable headline, build tension through short paragraphs, share a vulnerable realization, and end with a conversational question to boost the comment section.",
    placeholders: [
      {
        key: "[My Topic or Event]",
        labelBangla: "আপনার গল্প বা ঘটনাটি লিখুন",
        labelEnglish: "Your Story Niche",
        placeholderText: "যেমন: failing my first university exam but graduating as a top coder",
        defaultValue: "failing my first university exam but graduating as a top coder"
      },
      {
        key: "[Target Audience]",
        labelBangla: "আপনার পেজের টার্গেট অডিয়েন্স কারা?",
        labelEnglish: "Target Audience",
        placeholderText: "যেমন: young dreamers, students, or entrepreneurs",
        defaultValue: "young dreamers"
      }
    ],
    quickTipsBangla: [
      "ফেসবুকে মানুষ তথ্যের চেয়ে আবেগ ও সম্পর্কের গল্পের সাথে বেশি কানেক্ট করে।",
      "পোস্ট পাবলিশ করার পর কমেন্ট বক্সে নিজে গিয়ে প্রথম কয়েকটি উত্তরের রিপ্লাই করুন রিচ বুস্ট হবে।"
    ]
  },
  {
    id: 123,
    title: "Hormozi $100M Grand Slam Offer Architect (অপ্রতিরোধ্য কিলার সেলস অফার মেকার)",
    shortTitleBangla: "গ্র্যান্ড স্ল্যাম অফার জেনারেটর",
    shortTitleEnglish: "Grand Slam Offer Creator",
    description: "Alex Hormozi এর $100M Offers বইয়ের ফ্রেমওয়ার্ক অনুসরণ করে আপনার যেকোনো সাধারণ প্রোডাক্টের জন্য একটি অপ্রতিরোধ্য অফার তৈরি করুন।",
    category: "alex-hormozi",
    englishPrompt: "Act as Alex Hormozi. Take my basic product: [Product Name & Service] and architect a $100M Grand Slam Offer. Build out: 1. The Dream Outcome, 2. The Obstacles & Solutions Matrix, 3. The Value Stack (what bonuses to add), 4. The Urgency & Scarcity boosters, and 5. A risk-reversal guarantee that makes it impossible for customers to say no.",
    placeholders: [
      {
        key: "[Product Name & Service]",
        labelBangla: "আপনার প্রোডাক্ট বা সার্ভিসের বিবরণ",
        labelEnglish: "Product/Service Details",
        placeholderText: "যেমন: weight loss coaching, or web development services for small businesses",
        defaultValue: "web development services for small businesses"
      }
    ],
    quickTipsBangla: [
      "গ্র্যান্ড স্ল্যাম অফারের মূল লক্ষ্য হলো আপনার সার্ভিসটিকে অনন্য করে তোলা যেন কাস্টমার মূল্যের সাথে তুলনা করতে না পারে।",
      "সবচেয়ে বড় বাধাগুলো চিহ্নিত করে সেগুলোকে বোনাস হিসেবে সমাধান করুন।"
    ]
  },
  {
    id: 124,
    title: "Hormozi Value Equation Maximizer (অফারের পারসিভড ভ্যালু বৃদ্ধির সমীকরণ)",
    shortTitleBangla: "ভ্যালু ইকুয়েশন ম্যাক্সিমাইজার",
    shortTitleEnglish: "Hormozi Value Equation Builder",
    description: "আপনার অফারের ভ্যালু ইকুয়েশনের লজিক্যাল সমীকরণ ব্যবহার করে কাস্টমারের চোখ ফাঁকি দিয়ে পণ্যের দাম ৪ গুণ বাড়ানোর টেকনিক।",
    category: "alex-hormozi",
    englishPrompt: "Analyze my offer '[My Offer Name]' using Alex Hormozi's Value Equation: (Dream Outcome * Perceived Likelihood of Achievement) / (Time Delay * Effort & Sacrifice). Show me 3 highly specific ways to maximize the top factors (Dream & Likelihood) and 3 ways to drastically minimize the bottom factors (Time & Effort) to make my offer feel incredibly valuable.",
    placeholders: [
      {
        key: "[My Offer Name]",
        labelBangla: "আপনার বর্তমান অফারের নাম লিখুন",
        labelEnglish: "Your Current Offer Name",
        placeholderText: "যেমন: 3-month coding boot-camp, or organic skincare kit",
        defaultValue: "3-month coding boot-camp"
      }
    ],
    quickTipsBangla: [
      "কাস্টমার সবসময় কম সময়ে ও কম পরিশ্রমে নিজের কাঙ্ক্ষিত লক্ষ্যে পৌঁছাতে চায়।",
      "সাফল্যের সম্ভাবনা বাড়ানোর জন্য প্রশংসাপত্র বা কেস স্টাডি যুক্ত করুন।"
    ]
  },
  {
    id: 125,
    title: "Directory of 20+ Extremely Useful Free AI Websites (২০+ জাদুকরী ফ্রি এআই টুল কালেকশন)",
    shortTitleBangla: "২০+ অত্যন্ত কাজের ফ্রি এআই ওয়েবসাইট",
    shortTitleEnglish: "20+ Essential Free AI Tools List",
    description: "গান তৈরি, ইমেজ ও ভিডিও এডিট, নোট মেকিং, এবং ৩D মডেলিংয়ের সেরা সেরা ২০+ ফ্রি ওয়েবসাইট ও ডিরেক্টরি।",
    category: "ai-tools-list",
    englishPrompt: "Act as an AI resource curator. Compile a highly organized directory of 20+ extremely useful, modern, free AI websites across these categories: 1. Music and Audio generation (Suno, Udio, etc.), 2. Image, Vector & Art Editing (Photoroom, Microsoft Designer, Vectorizer.ai), 3. Productivity & Smart Notes (NotebookLM, Taskade, Notion Free), 4. AI Video and Animation creators (Luma Dream Machine, Kling AI, Pika), and 5. UI/UX design & Prototyping (v0.dev, Relume). Provide a brief description of what makes each site unique and how to use them for [My Goal].",
    placeholders: [
      {
        key: "[My Goal]",
        labelBangla: "আপনার প্রধান উদ্দেশ্য বা প্রজেক্টটি লিখুন",
        labelEnglish: "Your Main Project Goal",
        placeholderText: "যেমন: launching an independent clothing brand with zero initial budget",
        defaultValue: "launching an independent clothing brand with zero initial budget"
      }
    ],
    quickTipsBangla: [
      "সব এআই পেইড নয়, v0 বা NotebookLM এর মতো টুলস ফ্রিতেই অসাধারণ প্রোডাক্টিভিটি দেয়।",
      "এই ওয়েবসাইটগুলোর ডিরেক্টরি বুকমার্ক করে রাখুন।"
    ]
  },
  {
    id: 126,
    title: "AI Music & SFX Creation Guide (ফ্রিতে হাই-কোয়ালিটি ব্যাকগ্রাউন্ড মিউজিক ও সাউন্ড ইফেক্ট)",
    shortTitleBangla: "এআই মিউজিক ও সাউন্ড ইফেক্ট মেকার",
    shortTitleEnglish: "AI Music & Audio Creation Guide",
    description: "কোনো কপিরাইট ঝামেলা ছাড়াই সুনো বা উডিও এআই দিয়ে নিজের ভিডিওর জন্য প্রফেশনাল ব্যাকগ্রাউন্ড মিউজিক তৈরির ট্রিক।",
    category: "ai-tools-list",
    englishPrompt: "Explain how to utilize Suno.com and Udio.com to generate high-quality, royalty-free background music and sound effects (SFX) for my video content about [Video Niche]. Provide 5 precise prompt styles (including genres, instruments, and mood pacing) to get the best instrumental tracks.",
    placeholders: [
      {
        key: "[Video Niche]",
        labelBangla: "আপনার ভিডিও বা কন্টেন্টের ধরণ লিখুন",
        labelEnglish: "Video Content Niche",
        placeholderText: "যেমন: cinematic travel vlogs, or futuristic tech reviews",
        defaultValue: "cinematic travel vlogs"
      }
    ],
    quickTipsBangla: [
      "এআই দিয়ে মিউজিক তৈরির সময় জেনরা (যেমন: Lofi, Synthwave, Cinematic) উল্লেখ করা বাধ্যতামূলক।",
      "লাইসেন্স ও ব্যবহারের নিয়মগুলো ক্লিয়ার রাখুন।"
    ]
  }
];
