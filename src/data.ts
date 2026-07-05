/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CategoryInfo, PromptItem } from "./types";

export const categories: CategoryInfo[] = [
  {
    id: "fundamental-logic",
    titleBangla: "১. মৌলিক বিশ্লেষণ ও চিন্তন",
    titleEnglish: "Fundamental Logic & Reasoning",
    descriptionBangla: "সমস্যার একদম গভীর থেকে বিশ্লেষণ করার জন্য ও মৌলিক ধারণাসমূহ গঠনের টুলস",
    descriptionEnglish: "Tools for analyzing problems from their core and establishing fundamental concepts.",
    iconName: "Brain"
  },
  {
    id: "decision-risk",
    titleBangla: "২. ধারণা ও ঝুঁকি মূল্যায়ন",
    titleEnglish: "Assumption & Risk Assessment",
    descriptionBangla: "আপনার নিজের বা অন্যের যুক্তি ও ধারণাসমূহের দুর্বলতা বা পক্ষপাতিত্ব খুঁজে বের করার টুলস",
    descriptionEnglish: "Tools for finding weaknesses or biases in your own or others' assumptions and arguments.",
    iconName: "ShieldAlert"
  },
  {
    id: "problem-innovation",
    titleBangla: "৩. সমস্যা সমাধান ও ইনোভেশন",
    titleEnglish: "Problem Solving & Innovation",
    descriptionBangla: "অস্পষ্ট লক্ষ্য দূর করে ইনোভেশন ও ভিন্নধর্মী দৃষ্টিভঙ্গি তৈরির টুলস",
    descriptionEnglish: "Tools for removing ambiguous goals to generate innovation and alternative viewpoints.",
    iconName: "Lightbulb"
  },
  {
    id: "debate-perspectives",
    titleBangla: "৪. বহুমাত্রিক দৃষ্টিকোণ ও বিতর্ক",
    titleEnglish: "Multidimensional Perspectives",
    descriptionBangla: "একই সমস্যার একাধিক দিক থেকে এবং অন্যান্য মানুষের চোখ দিয়ে মূল্যায়নের প্রম্পটস",
    descriptionEnglish: "Prompts for evaluating the same problem from multiple angles and through others' eyes.",
    iconName: "MessageSquareDiff"
  },
  {
    id: "elite-mindset",
    titleBangla: "৫. অপ্রতিরোধ্য মাইন্ডসেট ও লাইফ গ্রোথ",
    titleEnglish: "High-Performance & Elite Mindset",
    descriptionBangla: "আপনার অবচেতন সম্ভাবনা এবং ব্যক্তিগত বৃদ্ধির গতি বহুগুণ বাড়িয়ে দেওয়ার ৭টি অবিশ্বাস্য শক্তিশালী প্রম্পট",
    descriptionEnglish: "7 incredibly powerful prompts to multiply your subconscious potential and personal growth rate.",
    iconName: "Zap"
  },
  {
    id: "english-learning",
    titleBangla: "৬. ইংরেজি শেখার বৈপ্লবিক টুলস",
    titleEnglish: "Revolutionary English Learning",
    descriptionBangla: "Duolingo-এর বিকল্প হিসেবে Google Gemini বা ChatGPT-কে আপনার ব্যক্তিগত ইংরেজি শিক্ষক বানানোর ১০টি প্রম্পট",
    descriptionEnglish: "10 prompts to turn Google Gemini or ChatGPT into your personal English tutor as a Duolingo alternative.",
    iconName: "Languages"
  },
  {
    id: "excel-mastery",
    titleBangla: "৭. চাকরির জন্য এক্সেল মাস্টারি",
    titleEnglish: "Job-Ready Excel Mastery",
    descriptionBangla: "৯ দিনে অফিস ফোকাসড এক্সেল ফর্মুলা, ডাটা অ্যানালাইসিস এবং রিপোর্টিং শেখার ২০টি অতি প্রয়োজনীয় প্রম্পট",
    descriptionEnglish: "20 essential prompts to master office-focused Excel formulas, data analysis, and reporting in 9 days.",
    iconName: "FileSpreadsheet"
  },
  {
    id: "marketing-seo",
    titleBangla: "৮. ফ্রি অর্গানিক মার্কেটিং",
    titleEnglish: "Free Organic Marketing",
    descriptionBangla: "টাকা দিয়ে বিজ্ঞাপন ছাড়া AI কে আপনার মার্কেটিং টিম বানিয়ে অর্গানিক গ্রোথ নিশ্চিত করার ১৩টি সেরা প্রম্পট",
    descriptionEnglish: "13 best prompts to turn AI into your marketing team and ensure organic growth without paid ads.",
    iconName: "TrendingUp"
  },
  {
    id: "home-income",
    titleBangla: "৯. ঘরে বসে আয় ও সাইড হাসল",
    titleEnglish: "Home Income & Side Hustles",
    descriptionBangla: "২০২৬ সালে ঘরে বসে উচ্চ চাহিদাসম্পন্ন কাজ বা সাইড হাসল শুরু করে আয় বাড়ানোর ১০টি বৈপ্লবিক প্রম্পট",
    descriptionEnglish: "10 revolutionary prompts to start high-demand home-based work or side hustles to increase your income in 2026.",
    iconName: "Briefcase"
  },
  {
    id: "ai-seo-tools",
    titleBangla: "১০. ফ্রি AI-Driven SEO টুলস",
    titleEnglish: "Free AI-Driven SEO Tools",
    descriptionBangla: "২০২৬ সালের আধুনিক AI-driven SEO করার জন্য ৯টি অত্যন্ত কার্যকরী ফ্রি ওয়েবসাইট ও প্ল্যাটফর্ম",
    descriptionEnglish: "9 highly effective free websites and platforms for modern AI-driven SEO in 2026.",
    iconName: "Link2"
  },
  {
    id: "tools-resume",
    titleBangla: "১১. সিভি ও রেজিউমি টুলস",
    titleEnglish: "Resume & CV Builders",
    descriptionBangla: "মিনিটের মধ্যেই ATS-friendly এবং অত্যন্ত প্রফেশনাল রেজিউমি বানানোর ৯টি ফ্রি AI টুলস",
    descriptionEnglish: "9 free AI tools to build ATS-friendly and highly professional resumes within minutes.",
    iconName: "FileText"
  },
  {
    id: "ai-tools-list",
    titleBangla: "১২. কাজের এআই ওয়েবসাইট",
    titleEnglish: "Useful AI Websites",
    descriptionBangla: "আপনার দৈনন্দিন কাজ এবং ভিডিও প্রসেসিং সহজ করতে কার্যকরী এআই ওয়েবসাইটসমূহ",
    descriptionEnglish: "Effective AI websites to simplify your daily work and video processing tasks.",
    iconName: "Link2"
  },
  {
    id: "text-optimization",
    titleBangla: "১৩. রাইটিং ও টেক্সট অপটিমাইজেশন",
    titleEnglish: "Writing & Text Optimization",
    descriptionBangla: "আপনার লেখাকে আরও প্রফেশনাল, আকর্ষণীয় ও পড়তে সহজ করার জন্য ১০টি বৈপ্লবিক প্রম্পট",
    descriptionEnglish: "10 revolutionary prompts to make your writing more professional, engaging, and easy to read.",
    iconName: "FileText"
  }
];

export const promptsData: PromptItem[] = [
  {
    id: 1,
    title: "First-Principles Thinking",
    shortTitleBangla: "১। First-Principles Thinking (একদম গোড়া থেকে ভাবুন)!",
    shortTitleEnglish: "First-Principles Thinking",
    description: "যেকোনো জটিল সমস্যাকে এর মৌলিক অংশে ভেঙে ফেলুন, তারপর সেখান থেকে সমাধান তৈরি করুন।",
    category: "fundamental-logic",
    englishPrompt: "Act as a first-principles analyst. I want to solve the problem of [Your Problem]. Deconstruct this problem into its most fundamental truths and assumptions. What are the core principles of managing [Your Problem] effectively? From these basics, help me rebuild a completely new and effective strategy for myself.",
    placeholders: [
      {
        key: "[Your Problem]",
        labelBangla: "আপনার সমস্যা (বাংলা বা ইংরেজিতে লিখুন)",
        labelEnglish: "Your Problem",
        placeholderText: "e.g., improving my time management skills",
        defaultValue: "improving my time management skills"
      }
    ],
    quickTipsBangla: [
      "আপনার যেকোনো সাধারণ সমস্যাকে মৌলিক উপাদানে ভাঙার জন্য এটি অত্যন্ত কার্যকরী।",
      "সমাধান পুনরায় চিন্তা করার জন্য কোনো প্রচলিত ধারণার উপর নির্ভর না করে সরাসরি মৌলিক সত্য থেকে শুরু করুন।"
    ]
  },
  {
    id: 2,
    title: "Assumption Audit",
    shortTitleBangla: "২। Assumption Audit (নিজের ধারণাগুলো যাচাই করুন)!",
    shortTitleEnglish: "Assumption Audit",
    description: "আপনার যেকোনো সিদ্ধান্ত বা বিশ্বাসের পেছনে থাকা ধারণাগুলোকে খুঁজে বের করুন এবং সেগুলোকে চ্যালেঞ্জ করুন।",
    category: "decision-risk",
    englishPrompt: "I'm making a decision about [Your Topic]. List every single assumption I am making about this. For each assumption, explain how I could test if it's true or false, and rank them by which ones are the most risky to ignore.",
    placeholders: [
      {
        key: "[Your Topic]",
        labelBangla: "আপনার সিদ্ধান্ত বা বিষয়",
        labelEnglish: "Your Topic",
        placeholderText: "e.g., quitting my job to start a business",
        defaultValue: "quitting my job to start a business"
      }
    ],
    quickTipsBangla: [
      "গুরুত্বপূর্ণ লাইফ ডিসিশন বা ব্যবসায়িক সিদ্ধান্তের পূর্বে এই অডিট করা জরুরি।",
      "সবচেয়ে ঝুঁকিপূর্ণ ধারণা বা অনুমানগুলোকে আগে টেস্ট করার চেষ্টা করুন।"
    ]
  },
  {
    id: 3,
    title: "Socratic Deep Dive",
    shortTitleBangla: "৩। Socratic Deep Dive (সক্রেটিসের মতো গভীরে যান)!",
    shortTitleEnglish: "Socratic Deep Dive",
    description: "যেকোনো বিষয়ের মূল কারণ খুঁজে বের করার জন্য পরপর 'কেন' বা 'কীভাবে' প্রশ্ন করতে থাকুন।",
    category: "fundamental-logic",
    englishPrompt: "Act as a Socratic mentor. My current belief is [Your Belief]. Starting from this claim, ask me five consecutive 'why' or 'how' questions that force me to dig deeper, challenge my own premise, and uncover the root truth behind my belief.",
    placeholders: [
      {
        key: "[Your Belief]",
        labelBangla: "আপনার বিশ্বাস বা ধারণা",
        labelEnglish: "Your Belief",
        placeholderText: "e.g., that social media is bad for productivity",
        defaultValue: "that social media is bad for productivity"
      }
    ],
    quickTipsBangla: [
      "কোনো বদ্ধমূল ধারণাকে চ্যালেঞ্জ করার জন্য এটি সেরা একটি উপায়।",
      "সক্রেটিক ডায়ালগের মাধ্যমে নিজের চিন্তার অন্ধবিন্দু (blind spots) খুঁজে পাওয়া যায়।"
    ]
  },
  {
    id: 4,
    title: "Steelman Challenge",
    shortTitleBangla: "৪। Steelman Challenge (বিপরীত মতকে শক্তিশালী করুন)!",
    shortTitleEnglish: "Steelman Challenge",
    description: "আপনার যুক্তির বিপক্ষে থাকা সবচেয়ে শক্তিশালী যুক্তিটি কী হতে পারে, তা খুঁজে বের করুন।",
    category: "decision-risk",
    englishPrompt: "Act as an impartial philosopher. My position is [Your Position]. Build the strongest, smartest, and most logical version of the argument AGAINST my position. Then, help me revise my original view to address these powerful objections.",
    placeholders: [
      {
        key: "[Your Position]",
        labelBangla: "আপনার অবস্থান বা যুক্তি",
        labelEnglish: "Your Position",
        placeholderText: "e.g., that remote work is more productive than office work",
        defaultValue: "that remote work is more productive than office work"
      }
    ],
    quickTipsBangla: [
      "স্ট্র ম্যানিং (দুর্বল যুক্তি বানিয়ে আক্রমণ) এর পরিবর্তে স্টিল ম্যানিং আপনার যুক্তির গভীরতা বহু গুণ বাড়িয়ে দেয়।",
      "অন্যের শক্তিশালী আর্গুমেন্ট মোকাবেলা করতে শিখলে আপনার মূল সিদ্ধান্তটি বুলেটপ্রুফ হবে।"
    ]
  },
  {
    id: 5,
    title: "Devil's Proof Test",
    shortTitleBangla: "৫। Devil's Proof Test (নিজের আইডিয়াকে ভুল প্রমাণের চেষ্টা করুন)!",
    shortTitleEnglish: "Devil's Proof Test",
    description: "ভাবুন, আপনার আইডিয়াটা ভুল এবং আপনাকে সেটাই প্রমাণ করতে হবে। এর দুর্বলতাগুলো খুঁজে বের করুন।",
    category: "decision-risk",
    englishPrompt: "Imagine you are my biggest critic. My idea for [Your Goal] needs to be stress-tested. Your goal is to prove that this idea is completely wrong. List all the potential flaws, logical contradictions, or missing evidence that would completely destroy my project.",
    placeholders: [
      {
        key: "[Your Goal]",
        labelBangla: "আপনার প্রজেক্ট বা আইডিয়া",
        labelEnglish: "Your Goal",
        placeholderText: "e.g., launching a new fitness app",
        defaultValue: "launching a new fitness app"
      }
    ],
    quickTipsBangla: [
      "নিজের আইডিয়া বা প্রজেক্ট নিয়ে অতি-আত্মবিশ্বাসী হওয়া এড়াতে এটি ব্যবহার করুন।",
      "সমালোচকের চোখ দিয়ে দেখলে আইডিয়ার আসল দুর্বলতাগুলো দ্রুত চোখে পড়বে।"
    ]
  },
  {
    id: 6,
    title: "Counterfactual Mirror",
    shortTitleBangla: "৬। Counterfactual Mirror (\"যদি এমন হতো?\")!",
    shortTitleEnglish: "Counterfactual Mirror",
    description: "অতীতে ঘটে যাওয়া কোনো ঘটনার ক্ষেত্রে যদি কিছু একটা ভিন্ন হতো, তাহলে ফলাফল কী হতে পারতো তা বিশ্লেষণ করুন।",
    category: "problem-innovation",
    englishPrompt: "Analyze a recent outcome in my life: [Event or Outcome]. Describe the minimal changes in our choices or the conditions that would have completely reversed this outcome and led to success. What lessons do these counterfactuals reveal for future decisions?",
    placeholders: [
      {
        key: "[Event or Outcome]",
        labelBangla: "অতীতের ঘটনা বা ফলাফল",
        labelEnglish: "Event or Outcome",
        placeholderText: "e.g., Our last marketing campaign failed",
        defaultValue: "Our last marketing campaign failed"
      }
    ],
    quickTipsBangla: [
      "ইতিবাচক বা নেতিবাচক যেকোনো অতীত ঘটনা থেকে শিক্ষা নেওয়ার দারুণ পদ্ধতি।",
      "কী পরিবর্তন করলে ভিন্ন রেজাল্ট আসত তা খুঁজে বের করে ভবিষ্যতের সিদ্ধান্তে কাজে লাগান।"
    ]
  },
  {
    id: 7,
    title: "Bayesian Mindset",
    shortTitleBangla: "৭। Bayesian Mindset (নতুন তথ্যে বিশ্বাস বদলান)!",
    shortTitleEnglish: "Bayesian Mindset",
    description: "নতুন তথ্য পাওয়ার সাথে সাথে কীভাবে আপনার পুরনো বিশ্বাস বা ধারণা পরিবর্তন হওয়া উচিত, তা বিশ্লেষণ করুন।",
    category: "fundamental-logic",
    englishPrompt: "Act as a Bayesian reasoner. My current belief about [Topic] is [Your Belief]. Now, I have new evidence: [New Evidence]. Estimate the prior and posterior probabilities of my belief being correct. Show me how my belief should logically update based on this new information.",
    placeholders: [
      {
        key: "[Topic]",
        labelBangla: "মূল বিষয়",
        labelEnglish: "Topic",
        placeholderText: "e.g., the stock market",
        defaultValue: "the stock market"
      },
      {
        key: "[Your Belief]",
        labelBangla: "বর্তমান বিশ্বাস বা ধারণা",
        labelEnglish: "Your Belief",
        placeholderText: "e.g., that tech stocks will keep rising",
        defaultValue: "that tech stocks will keep rising"
      },
      {
        key: "[New Evidence]",
        labelBangla: "নতুন তথ্য বা প্রমাণ",
        labelEnglish: "New Evidence",
        placeholderText: "e.g., a major tech company just announced record losses",
        defaultValue: "a major tech company just announced record losses"
      }
    ],
    quickTipsBangla: [
      "নতুন তথ্যের উপস্থিতিতে নিজের জেদ ধরে না রেখে যৌক্তিকভাবে বিশ্বাস আপডেট করার কৌশল।",
      "ইনভেস্টমেন্ট, রিসার্চ বা যেকোনো ডাইনামিক ফিল্ডে এই দৃষ্টিভঙ্গি অপরিহার্য।"
    ]
  },
  {
    id: 8,
    title: "Bias & Logic Checker",
    shortTitleBangla: "৮। Bias & Logic Checker (নিজের আবেগ ও ভুল যুক্তি ধরুন)!",
    shortTitleEnglish: "Bias & Logic Checker",
    description: "আপনার যুক্তির মধ্যে কোথায় আবেগ বা লজিক্যাল ফ্যালাসি (fallacy) লুকিয়ে আছে, তা খুঁজে বের করুন।",
    category: "decision-risk",
    englishPrompt: "Act as a cognitive bias auditor. Review my argument on [Subject]. Analyze my reasoning for emotional biases like confirmation bias, logical fallacies, and overconfidence. Label each bias you find and suggest a more rational correction.",
    placeholders: [
      {
        key: "[Subject]",
        labelBangla: "আপনার যুক্তি বা মতামত",
        labelEnglish: "Subject",
        placeholderText: "e.g., why I think my favorite political candidate is the best",
        defaultValue: "why I think my favorite political candidate is the best"
      }
    ],
    quickTipsBangla: [
      "পছন্দের মানুষ, রাজনৈতিক বা আদর্শিক বিশ্বাসের ক্ষেত্রে আমাদের মনে নানা পক্ষপাত থাকে।",
      "এই প্রম্পট ব্যবহারে আপনি নিজের চিন্তার ভুলগুলো নিরপেক্ষভাবে ধরতে পারবেন।"
    ]
  },
  {
    id: 9,
    title: "Comparative Lens",
    shortTitleBangla: "৯। Comparative Lens (বিভিন্ন দৃষ্টিকোণ থেকে দেখুন)!",
    shortTitleEnglish: "Comparative Lens",
    description: "একই সমস্যাকে একাধিক ফ্রেমওয়ার্ক বা মডেল দিয়ে বিশ্লেষণ করে দেখুন।",
    category: "debate-perspectives",
    englishPrompt: "I need to approach a problem: [Your Problem]. Compare and contrast three different analytical frameworks for solving this: a cost-benefit analysis, a systems thinking approach, and an ethical reasoning framework. Show what each framework reveals, where they fall short, and how to synthesize the insights.",
    placeholders: [
      {
        key: "[Your Problem]",
        labelBangla: "আপনার সমস্যা",
        labelEnglish: "Your Problem",
        placeholderText: "e.g., how to increase sales in my online store",
        defaultValue: "how to increase sales in my online store"
      }
    ],
    quickTipsBangla: [
      "যেকোনো ব্যবসায়িক বা ব্যক্তিগত জটিল সমস্যার বহুমাত্রিক সমাধান পাওয়ার জন্য কার্যকরী।",
      "ফ্রেমওয়ার্কগুলোর সীমাবদ্ধতা জানা থাকলে ভুল সিদ্ধান্ত নেওয়ার সম্ভাবনা অনেক কমে যায়।"
    ]
  },
  {
    id: 10,
    title: "Inversion Strategy",
    shortTitleBangla: "১০। Inversion Strategy (ব্যর্থতাকে উল্টে দিন)!",
    shortTitleEnglish: "Inversion Strategy",
    description: "সফল হওয়ার কথা না ভেবে, ভাবুন কীভাবে নিশ্চিতভাবে ব্যর্থ হওয়া যায়। সেই ভুলগুলো এড়িয়ে চললেই সফল হবেন।",
    category: "problem-innovation",
    englishPrompt: "My objective is [Your Objective]. Instead of planning for success, help me achieve the opposite: 'How could we absolutely guarantee that this launch fails?' List the 5 most destructive behaviors or blind spots we could have. Then, let's invert each one into a preventive rule for success.",
    placeholders: [
      {
        key: "[Your Objective]",
        labelBangla: "আপনার মূল লক্ষ্য",
        labelEnglish: "Your Objective",
        placeholderText: "e.g., to have a successful product launch",
        defaultValue: "to have a successful product launch"
      }
    ],
    quickTipsBangla: [
      "চার্লি মাঙ্গারের প্রিয় মানসিক মডেল এটি; সফলতার চেয়ে ব্যর্থতা এড়ানো অনেক সহজ।",
      "সবচেয়ে ধ্বংসাত্মক ৫টি কাজের তালিকা তৈরি করে সেগুলোর উল্টো নিয়ম বানিয়ে ফেলুন।"
    ]
  },
  {
    id: 11,
    title: "Problem Refiner",
    shortTitleBangla: "১১। Problem Refiner (অস্পষ্ট লক্ষ্যকে স্পষ্ট করুন)!",
    shortTitleEnglish: "Problem Refiner",
    description: "আপনার একটি অস্পষ্ট লক্ষ্যকে নির্দিষ্ট, পরিমাপযোগ্য এবং অর্জনযোগ্য একটি লক্ষ্যে পরিণত করুন।",
    category: "problem-innovation",
    englishPrompt: "Take my vague goal: '[My Vague Goal]'. Rewrite it into a clear, measurable, and falsifiable problem statement. It should include defined stakeholders (me), success metrics (e.g., 'lose 5 kg in 3 months'), and clear criteria for success.",
    placeholders: [
      {
        key: "[My Vague Goal]",
        labelBangla: "অস্পষ্ট বা সাধারণ লক্ষ্য",
        labelEnglish: "My Vague Goal",
        placeholderText: "e.g., I want to be healthier",
        defaultValue: "I want to be healthier"
      }
    ],
    quickTipsBangla: [
      "অস্পষ্ট লক্ষ্য নিয়ে কাজ শুরু করলে মোটিভেশন ধরে রাখা যায় না।",
      "নির্দিষ্ট পরিমাপযোগ্য বা falsifiable লক্ষ্য আপনাকে দ্রুত সঠিক ট্র্যাকে নিয়ে আসবে।"
    ]
  },
  {
    id: 12,
    title: "Pre-Mortem Scan",
    shortTitleBangla: "১২। Pre-Mortem Scan (ব্যর্থতা ঘটার আগেই খুঁজে বের করুন)!",
    shortTitleEnglish: "Pre-Mortem Scan",
    description: "ভাবুন আপনার প্রজেক্টটি ভবিষ্যতে ব্যর্থ হয়েছে। এখন অতীতে ফিরে এসে খুঁজে বের করুন, কী কী কারণে এমনটা হলো।",
    category: "problem-innovation",
    englishPrompt: "Assume my project, [Project Name], fails completely 12 months from now. Identify 10 plausible failure modes or reasons for this disaster. For each reason, suggest an early warning signal we could look for and a mitigation tactic to prevent that outcome.",
    placeholders: [
      {
        key: "[Project Name]",
        labelBangla: "প্রজেক্টের নাম বা বিবরণ",
        labelEnglish: "Project Name",
        placeholderText: "e.g., building a new website",
        defaultValue: "building a new website"
      }
    ],
    quickTipsBangla: [
      "প্রজেক্ট শুরুর পূর্বে এই প্রি-মর্টেম স্ক্যান আপনার টিমের বড় বিপর্যয়গুলো এড়াতে সাহায্য করবে।",
      "আগাম সতর্ক সংকেতগুলো (early warning signals) নির্দিষ্ট করুন যাতে সময় থাকতে পদক্ষেপ নেওয়া যায়।"
    ]
  },
  {
    id: 13,
    title: "Causal Mapping",
    shortTitleBangla: "১৩। Causal Mapping (কারণ ও ফলাফলের সম্পর্ক বুঝুন)!",
    shortTitleEnglish: "Causal Mapping",
    description: "যেকোনো পরিস্থিতির পেছনের কারণ এবং তার ফলাফলের মধ্যেকার জটিল সম্পর্কগুলো ম্যাপ করুন।",
    category: "fundamental-logic",
    englishPrompt: "Create a cause-and-effect map for the situation: [Situation]. Identify upstream drivers (root causes), feedback loops (cycles), and leverage points where small interventions could yield outsized positive results.",
    placeholders: [
      {
        key: "[Situation]",
        labelBangla: "আপনার পরিস্থিতি বা সমস্যা",
        labelEnglish: "Situation",
        placeholderText: "e.g., low employee morale in my team",
        defaultValue: "low employee morale in my team"
      }
    ],
    quickTipsBangla: [
      "সাময়িক সমাধান (patching symptoms) এর বদলে স্থায়ী সমাধানের জন্য আসল কারণ খুঁজে বের করুন।",
      "চক্রাকার জটিল সম্পর্কগুলো (feedback loops) বুঝতে পারলে ছোট পরিবর্তনেই বড় প্রভাব ফেলা যায়।"
    ]
  },
  {
    id: 14,
    title: "Evidence Hierarchy",
    shortTitleBangla: "১৪। Evidence Hierarchy (প্রমাণের গুণমান যাচাই করুন)!",
    shortTitleEnglish: "Evidence Hierarchy",
    description: "আপনার দাবির পক্ষে থাকা প্রমাণগুলোকে (opinion, data, experiment) গুণমান অনুযায়ী র্যাঙ্ক করুন।",
    category: "debate-perspectives",
    englishPrompt: "My claim is [Your Claim]. List all the sources and types of evidence supporting this claim. Rank each piece of evidence by its strength (e.g., from scientific study to personal anecdote). Explain what new data would most significantly raise my confidence in this claim.",
    placeholders: [
      {
        key: "[Your Claim]",
        labelBangla: "আপনার দাবি বা থিওরি",
        labelEnglish: "Your Claim",
        placeholderText: "e.g., that intermittent fasting is the best way to lose weight",
        defaultValue: "that intermittent fasting is the best way to lose weight"
      }
    ],
    quickTipsBangla: [
      "নিজের বিশ্বাসের সপক্ষে থাকা প্রমাণের সত্যতা ও গভীরতা যাচাই করার দারুণ উপায়।",
      "ব্যক্তিগত গল্প (anecdote) এবং বৈজ্ঞানিক গবেষণার পার্থক্য পরিষ্কারভাবে বুঝুন।"
    ]
  },
  {
    id: 15,
    title: "Ethical Compass",
    shortTitleBangla: "১৫। Ethical Compass (নৈতিকতার দিকে নজর দিন)!",
    shortTitleEnglish: "Ethical Compass",
    description: "যেকোনো সিদ্ধান্তের সাথে জড়িত নৈতিক ঝুঁকি এবং সম্ভাব্য ফলাফলগুলো বিশ্লেষণ করুন।",
    category: "debate-perspectives",
    englishPrompt: "Analyze my upcoming decision: [Decision]. Use an ethical reasoning framework to identify all stakeholders, potential harms, and value conflicts. Suggest transparent mitigation strategies and define the 'go/no-go' thresholds for this decision.",
    placeholders: [
      {
        key: "[Decision]",
        labelBangla: "আপনার সিদ্ধান্ত",
        labelEnglish: "Decision",
        placeholderText: "e.g., to use AI to automate some jobs in my company",
        defaultValue: "to use AI to automate some jobs in my company"
      }
    ],
    quickTipsBangla: [
      "ব্যবসায়িক সিদ্ধান্ত গ্রহণের পূর্বে এর মানবিক ও সামাজিক প্রভাব মূল্যায়নের ফ্রেমওয়ার্ক।",
      "অংশীজন বা স্টেকহোল্ডারদের স্বার্থ এবং নৈতিক সীমানা নির্ধারণ করতে সাহায্য করে।"
    ]
  },
  {
    id: 16,
    title: "Role Rotation",
    shortTitleBangla: "১৬। Role Rotation !",
    shortTitleEnglish: "Role Rotation",
    description: "একই চ্যালেঞ্জকে ভিন্ন ভিন্ন পেশার মানুষের দৃষ্টিকোণ থেকে দেখুন।",
    category: "debate-perspectives",
    englishPrompt: "Evaluate my current challenge: [Challenge]. Analyze this challenge from the roles of five different experts: an economist, an engineer, a psychologist, an ethicist, and an operator. Summarize how each would define success and risk, and then merge their insights into one balanced plan.",
    placeholders: [
      {
        key: "[Challenge]",
        labelBangla: "আপনার চ্যালেঞ্জ বা প্রজেক্ট",
        labelEnglish: "Challenge",
        placeholderText: "e.g., launching a new tech product for students",
        defaultValue: "launching a new tech product for students"
      }
    ],
    quickTipsBangla: [
      "একমুখী চিন্তা দূর করে বহুমুখী সমাধান বের করতে এটি অবিশ্বাস্য কাজ করে।",
      "অর্থনীতিবিদ, প্রকৌশলী, মনস্তত্ত্ববিদ সহ অন্যান্য বিশেষজ্ঞদের চিন্তার মিশ্রণ চমৎকার রেজাল্ট দেয়।"
    ]
  },
  {
    id: 17,
    title: "Contrarian Filter",
    shortTitleBangla: "১৭। Contrarian Filter (ইচ্ছাকৃতভাবে ভিন্নমত পোষণ করুন)!",
    shortTitleEnglish: "Contrarian Filter",
    description: "কোনো বিষয়ে সত্য খুঁজে বের করার জন্য ইচ্ছাকৃতভাবে তার বিপরীত দৃষ্টিভঙ্গি গ্রহণ করুন।",
    category: "debate-perspectives",
    englishPrompt: "Act as an intelligent contrarian. My perspective on [Topic] is [Your Perspective]. Critique my perspective from the complete opposite angle, using strong logic and data. Highlight where the dissenting might actually be right and I might be wrong.",
    placeholders: [
      {
        key: "[Topic]",
        labelBangla: "মূল বিষয়",
        labelEnglish: "Topic",
        placeholderText: "e.g., the future of education",
        defaultValue: "the future of education"
      },
      {
        key: "[Your Perspective]",
        labelBangla: "আপনার দৃষ্টিভঙ্গি বা মতামত",
        labelEnglish: "Your Perspective",
        placeholderText: "e.g., online learning will replace physical classrooms",
        defaultValue: "online learning will replace physical classrooms"
      }
    ],
    quickTipsBangla: [
      "সবাই যেদিকে যাচ্ছে সেদিকে না গিয়ে উল্টো দিক থেকে চিন্তা করার সাহস তৈরি করে।",
      "ভিন্ন মতাবলম্বী ব্যক্তিরা কোথায় সঠিক হতে পারে তা বোঝা ভালো সমালোচক হওয়ার প্রথম ধাপ।"
    ]
  },
  {
    id: 18,
    title: "Ladder of Abstraction",
    shortTitleBangla: "১৮। Ladder of Abstraction (বড় ছবি ও ছোট ডিটেইলস)!",
    shortTitleEnglish: "Ladder of Abstraction",
    description: "যেকোনো আইডিয়াকে হাই-লেভেল ভিশন থেকে শুরু করে একদম গ্রাউন্ড-লেভেলের কাজে রূপান্তর করুন।",
    category: "fundamental-logic",
    englishPrompt: "Take my core concept: [Concept or Idea]. Translate this concept across five levels of abstraction, from the highest-level vision down to a concrete example:\n1. Vision (The 'why')\n2. Strategy (The 'how')\n3. Process (The steps)\n4. Behavior (The actions)\n5. Example (A specific instance)",
    placeholders: [
      {
        key: "[Concept or Idea]",
        labelBangla: "মূল আইডিয়া বা কনসেপ্ট",
        labelEnglish: "Concept or Idea",
        placeholderText: "e.g., creating a sustainable community garden",
        defaultValue: "creating a sustainable community garden"
      }
    ],
    quickTipsBangla: [
      "বড় পরিকল্পনাকে বাস্তবসম্মত বা প্রাত্যহিক আচরণে রূপ দিতে এই লেডার সাহায্য করে।",
      "ভিশন এবং প্রতিদিনের কাজের মধ্যে যোগসূত্র তৈরি করুন।"
    ]
  },
  {
    id: 19,
    title: "Dual Debate",
    shortTitleBangla: "১৯। Dual Debate (দুই পক্ষের হয়েই যুক্তি দিন)!",
    shortTitleEnglish: "Dual Debate",
    description: "একটি বিতর্কের দুই পক্ষের হয়েই যুক্তি দিন, এবং দেখুন কোন সত্যটি দুই যুক্তির পরেও টিকে থাকে।",
    category: "debate-perspectives",
    englishPrompt: "Present the best possible argument FOR and AGAINST the belief that [Belief]. After presenting both sides, identify what core insight or truth remains valid from both perspectives, even amidst the disagreement.",
    placeholders: [
      {
        key: "[Belief]",
        labelBangla: "বিতর্কিত বিশ্বাস বা ধারণা",
        labelEnglish: "Belief",
        placeholderText: "e.g., failure is essential for success",
        defaultValue: "failure is essential for success"
      }
    ],
    quickTipsBangla: [
      "একই সাথে কোনো ধারণার পক্ষে এবং বিপক্ষে সেরা আর্গুমেন্ট দাঁড় করালে মনের গভীরতা বাড়ে।",
      "উভয় পক্ষের বিতর্কের পরেও টিকে থাকা ধ্রুব সত্যটি খুঁজে নিন।"
    ]
  },
  {
    id: 20,
    title: "Meta-Reflection",
    shortTitleBangla: "২০। Meta-Reflection (নিজের চিন্তাকে নিয়ে ভাবুন)!",
    shortTitleEnglish: "Meta-Reflection",
    description: "আপনার পুরো চিন্তা-প্রক্রিয়াকে রিভিউ করুন এবং দেখুন কোথায় আপনি ভুল প্রশ্ন করছেন বা কী এড়িয়ে যাচ্ছেন।",
    category: "decision-risk",
    englishPrompt: "Review my entire reasoning process about [Situation]. What critical question am I not asking myself? What unexamined assumption am I holding? And how could that missing question or assumption completely change my final conclusion?",
    placeholders: [
      {
        key: "[Situation]",
        labelBangla: "আপনার পরিস্থিতি বা চিন্তার বিষয়",
        labelEnglish: "Situation",
        placeholderText: "e.g., my decision to invest in a certain stock",
        defaultValue: "my decision to invest in a certain stock"
      }
    ],
    quickTipsBangla: [
      "নিজের চিন্তা করার ধরন নিয়ে নিজের চিন্তাই হলো মেটা রিফ্লেকশন।",
      "আমাদের সিদ্ধান্ত নেওয়ার ধরণ নিখুঁত করতে এবং ভবিষ্যতে ভুল এড়াতে এটি সবচেয়ে শক্তিশালী টুল।"
    ]
  },
  {
    id: 21,
    title: "Teach Me What I’ve Ignored for Too Long",
    shortTitleBangla: "২১। Teach Me What I’ve Ignored for Too Long (জীবন পরিবর্তনকারী সত্য)",
    shortTitleEnglish: "Teach Me What I’ve Ignored for Too Long",
    description: "আপনার জীবনের সেই বিষয়গুলো দেখাবে যেগুলো আপনি অবচেতনভাবে এড়িয়ে যাচ্ছেন এবং যা আপনার অগ্রগতিকে থামিয়ে রেখেছে।",
    category: "elite-mindset",
    englishPrompt: "Act like a brutally honest life strategist with 20+ years of experience in mindset transformation, performance optimization, and existential clarity. Your task is to identify and teach me the critical lessons, skills, and mental frameworks I’ve likely ignored or avoided for too long - things that silently limit potential, success, and fulfillment.",
    placeholders: [],
    quickTipsBangla: [
      "এটি অবচেতন মনের ভয় ও আলসেমি কাটিয়ে বাস্তব সত্যের মুখোমুখি হতে সাহায্য করে।",
      "চ্যাটজিপিটি আপনাকে যে ক্ষেত্রগুলোর নির্দেশনা দিবে, সেগুলোতে নিজেকে প্রশ্ন করুন।"
    ]
  },
  {
    id: 22,
    title: "Collapse a Year of Wisdom Into an Hour",
    shortTitleBangla: "২২। Collapse a Year of Wisdom Into an Hour (এক বছরের জ্ঞান এক ঘণ্টায়)",
    shortTitleEnglish: "Collapse a Year of Wisdom Into an Hour",
    description: "মাত্র এক ঘণ্টায় পুরো এক বছরের গভীর অন্তর্দৃষ্টি, বৃদ্ধি এবং রূপান্তরের সারাংশ পেতে পারেন।",
    category: "elite-mindset",
    englishPrompt: "You are a master curator of high-leverage life and business wisdom. Your job is to compress 12 months of deep insights, growth, and transformation into a single, hyper-focused 60-minute breakdown.",
    placeholders: [],
    quickTipsBangla: [
      "কম সময়ে সর্বাধিক কার্যকর এবং হাই-লেভারেজ নলেজ অর্জনের জন্য এটি অনন্য।",
      "ফলাফল পাওয়ার পর এটিকে ধাপে ধাপে নিজের জীবনে প্রয়োগ করুন।"
    ]
  },
  {
    id: 23,
    title: "Show Me What School Never Did",
    shortTitleBangla: "২৩। Show Me What School Never Did (জীবনমুখী শিক্ষা)",
    shortTitleEnglish: "Show Me What School Never Did",
    description: "স্কুল বা প্রচলিত শিক্ষা ব্যবস্থা যেসব অতি প্রয়োজনীয় জীবনদক্ষতা এবং সাফল্যের আসল শিক্ষা শেখায়নি, তা জানুন।",
    category: "elite-mindset",
    englishPrompt: "Act like a revolutionary educator who builds minds, not just careers. Your mission is to re-educate me on the things school systematically failed to teach, the real curriculum for life success, meaning, and autonomy.",
    placeholders: [],
    quickTipsBangla: [
      "প্রচলিত অ্যাকাডেমিক শিক্ষার বাইরে বাস্তব জীবনযুদ্ধে সফল হওয়ার বৈপ্লবিক শিক্ষা অর্জন করুন।"
    ]
  },
  {
    id: 24,
    title: "Decode How People Become Unstoppable",
    shortTitleBangla: "২৪। Decode How People Become Unstoppable (অপ্রতিরোধ্য মাইন্ডসেট)",
    shortTitleEnglish: "Decode How People Become Unstoppable",
    description: "মানসিকভাবে অপ্রতিরোধ্য হওয়া এবং সফল ব্যক্তিদের মনস্তত্ত্ব, আচরণ ও অভ্যাস গভীরভাবে বোঝার কৌশল।",
    category: "elite-mindset",
    englishPrompt: "Imagine you’re a peak performance psychologist mixed with a Navy SEAL mentor and world-class strategist. Your task: break down the psychology, behaviors, and rituals behind people who become ‘unstoppable.’",
    placeholders: [],
    quickTipsBangla: [
      "কঠিন পরিস্থিতি মোকাবেলা এবং নিজের কাজের প্রতি সম্পূর্ণ নিবেদিত থাকার জন্য এটি আপনাকে Navy SEAL ও বিশ্বমানের সাইকোলজিস্টের মিশ্রিত গাইডলাইন দিবে।"
    ]
  },
  {
    id: 25,
    title: "Teach Me Like I’m Building a Legacy",
    shortTitleBangla: "২৫। Teach Me Like I’m Building a Legacy (দীর্ঘমেয়াদী প্রভাব)",
    shortTitleEnglish: "Teach Me Like I’m Building a Legacy",
    description: "কীভাবে এমন কোনো কাজ বা উদ্যোগ গড়ে তুলবেন যা দীর্ঘমেয়াদে টিকে থাকবে এবং অন্যদের অনুপ্রাণিত করবে।",
    category: "elite-mindset",
    englishPrompt: "You are a legacy architect, someone who advises world-shapers and generational thinkers. Teach me how to build not just for success, but for legacy - something that outlives me and elevates others.",
    placeholders: [],
    quickTipsBangla: [
      "ক্ষণস্থায়ী আনন্দের বদলে দীর্ঘস্থায়ী ও অর্থপূর্ণ অবদান তৈরির জন্য এই প্রম্পট উপযুক্ত।"
    ]
  },
  {
    id: 26,
    title: "Create Mental Models I Can’t See",
    shortTitleBangla: "২৬। Create Mental Models I Can’t See (অদৃশ্য চিন্তা কাঠামো)",
    shortTitleEnglish: "Create Mental Models I Can’t See",
    description: "অভিজাত চিন্তাবিদদের অদৃশ্য চিন্তা কাঠামো তৈরি করা যা আপনাকে সিদ্ধান্ত নিতে সাহায্য করবে।",
    category: "elite-mindset",
    englishPrompt: "Act like a cognitive strategist trained in systems thinking, first-principles reasoning, and decision theory. Your mission: design mental models I don’t currently use or know I’m missing, the invisible tools elite thinkers use unconsciously.",
    placeholders: [],
    quickTipsBangla: [
      "অদৃশ্য জটিলতাগুলো দেখতে সিস্টেমেটিক থিংকিং ব্যবহার করে সম্পূর্ণ নতুন মেন্টাল মডেল ডিজাইন করতে এটি সাহায্য করে।"
    ]
  },
  {
    id: 27,
    title: "Train Me to Be Future-Proof",
    shortTitleBangla: "২৭। Train Me to Be Future-Proof (ভবিষ্যতের জন্য প্রস্তুতি)",
    shortTitleEnglish: "Train Me to Be Future-Proof",
    description: "ভবিষ্যতের যেকোনো দ্রুত পরিবর্তনশীল পরিস্থিতির সাথে মানিয়ে চলতে এবং প্রাসঙ্গিক থাকতে নিজেকে গড়ে তোলার প্রম্পট।",
    category: "elite-mindset",
    englishPrompt: "You’re a foresight expert who prepares high-performers to thrive in a rapidly changing world. Train me to become ‘future-proof’, adaptable, relevant, and unshakable over the next 20+ years.",
    placeholders: [],
    quickTipsBangla: [
      "আগামী ২০ বছরের প্রযুক্তিগত বা বৈশ্বিক পরিবর্তনের মধ্যেও যেন আপনি সবচেয়ে এগিয়ে থাকতে পারেন, তার প্রস্তুতি নিন।"
    ]
  },
  {
    id: 28,
    title: "Daily Study Plan",
    shortTitleBangla: "২৮। Daily Study Plan (৭ দিনের স্টাডি প্ল্যান)",
    shortTitleEnglish: "Daily Study Plan",
    description: "প্রতিদিন ৩০ মিনিটের স্পিকিং, লিসেনিং, রিডিং এবং রাইটিং সহ নতুনদের জন্য একটি ৭ দিনের ইংরেজি শেখার প্ল্যান তৈরি করুন।",
    category: "english-learning",
    englishPrompt: "Create a 7-day English learning plan for beginners, with 30 minutes of structured study per day. Include speaking, listening, reading, and writing practice.",
    placeholders: [],
    quickTipsBangla: [
      "প্রতিদিনের পড়া এবং প্র্যাকটিস সেশনগুলো নির্দিষ্ট সময়ে করার চেষ্টা করুন।",
      "যেকোনো নতুন ভাষার ক্ষেত্রে ধারাবাহিকতা বজায় রাখা সফলতার মূল চাবিকাঠি।"
    ]
  },
  {
    id: 29,
    title: "Essential Vocabulary List",
    shortTitleBangla: "২৯। Essential Vocabulary List (প্রয়োজনীয় শব্দভাণ্ডার)",
    shortTitleEnglish: "Essential Vocabulary List",
    description: "দৈনন্দিন জীবনের জন্য ১০০টি অত্যন্ত গুরুত্বপূর্ণ ইংরেজি শব্দ ক্যাটাগরি অনুযায়ী সাজিয়ে শিখুন।",
    category: "english-learning",
    englishPrompt: "Give me a list of 100 must-know English words for everyday life, grouped by categories like food, travel, and conversation.",
    placeholders: [],
    quickTipsBangla: [
      "প্রতিটি ক্যাটাগরির শব্দগুলো দিয়ে ছোট ছোট বাক্য তৈরি করার চেষ্টা করুন।",
      "শব্দগুলো মুখস্থ করার পাশাপাশি নিয়মিত কথা বলা বা লেখায় ব্যবহার করুন।"
    ]
  },
  {
    id: 30,
    title: "Conversation Practice",
    shortTitleBangla: "৩০। Conversation Practice (কথোপকথনের প্র্যাকটিস)",
    shortTitleEnglish: "Conversation Practice",
    description: "চ্যাটজিপিটি বা জেমিনিকে একজন নেティブ স্পিকার বানিয়ে ক্যাজুয়াল চ্যাট করুন এবং সাথে সাথে নিজের ভুলগুলো সংশোধন করুন।",
    category: "english-learning",
    englishPrompt: "Act as a native English speaker and chat with me casually for 5 minutes. Correct my mistakes as we talk.",
    placeholders: [],
    quickTipsBangla: [
      "ভুল করতে ভয় পাবেন না; AI আপনার প্রতিটি ভুল সংশোধন করে বুঝিয়ে দেবে।",
      "এটি নিয়মিত প্র্যাকটিস করলে কথা বলার জড়তা দূর হবে।"
    ]
  },
  {
    id: 31,
    title: "Quick Grammar Class",
    shortTitleBangla: "৩১। Quick Grammar Class (সহজ গ্রামার ক্লাস)",
    shortTitleEnglish: "Quick Grammar Class",
    description: "Tense, Subject-Verb Agreement এবং বাক্য গঠনের মতো গ্রামারের মূল নিয়মগুলো সহজ উদাহরণের মাধ্যমে শিখুন।",
    category: "english-learning",
    englishPrompt: "Explain basic English grammar rules with examples, focusing on tenses, subject verb agreement, and sentence structure.",
    placeholders: [],
    quickTipsBangla: [
      "নিয়মগুলো মুখস্থ না করে উদাহরণগুলো বেশি করে অনুশীলন করুন।",
      "প্রতিটি নিয়মের অধীনে নিজের মতো করে ২-৩টি বাক্য বানানোর চেষ্টা করুন।"
    ]
  },
  {
    id: 32,
    title: "Real-Life Scenarios",
    shortTitleBangla: "৩২। Real-Life Scenarios (বাস্তব জীবনের কথোপকথন)",
    shortTitleEnglish: "Real-Life Scenarios",
    description: "খাবার অর্ডার করা, দিকনির্দেশনা চাওয়া এবং শপিং করার মতো দৈনন্দিন সাধারণ পরিস্থিতিগুলো ইংরেজিতে সামলানোর কৌশল।",
    category: "english-learning",
    englishPrompt: "Teach me how to handle common real-life situations in English, like ordering food, asking for directions, and shopping.",
    placeholders: [],
    quickTipsBangla: [
      "এই বাক্যগুলো আয়নার সামনে দাঁড়িয়ে জোরে জোরে বলুন, এতে বাস্তব আত্মবিশ্বাস বাড়বে।",
      "বাস্তবে কোনো শপে বা রেস্তোরাঁয় গেলে মনে মনে এই বাক্যগুলো আওড়ান।"
    ]
  },
  {
    id: 33,
    title: "Listening Practice",
    shortTitleBangla: "৩৩। Listening Practice (শোনার দক্ষতা বৃদ্ধি)",
    shortTitleEnglish: "Listening Practice",
    description: "নতুনদের জন্য ফ্রী ইংরেজি অডিও বা ভিডিও সাজেস্ট করবে এবং আপনার বোঝার দক্ষতা যাচাই করার জন্য প্রশ্ন তৈরি করবে।",
    category: "english-learning",
    englishPrompt: "Recommend free English audio or video content for beginners, then create 5 questions from each video to test my understanding.",
    placeholders: [],
    quickTipsBangla: [
      "প্রথমে সাবটাইটেল ছাড়া শোনার চেষ্টা করুন, এরপর প্রশ্নের উত্তর দেওয়ার মাধ্যমে নিজের লেভেল পরীক্ষা করুন।",
      "পডকাস্ট বা ইউটিউব ভিডিও শোনার সময় উচ্চারণের টোন লক্ষ্য করুন।"
    ]
  },
  {
    id: 34,
    title: "Pronunciation Coach",
    shortTitleBangla: "৩৪। Pronunciation Coach (উচ্চারণ সংশোধনকারী)",
    shortTitleEnglish: "Pronunciation Coach",
    description: "আপনার উচ্চারণ উন্নত করতে জোরে জোরে পড়ার জন্য সহজ বাক্য দিবে এবং কীভাবে আরও ন্যাচারাল শোনানো যায় তার গাইড করবে।",
    category: "english-learning",
    englishPrompt: "Help me improve my pronunciation. Give me simple sentences to read aloud and point out how I can sound more natural.",
    placeholders: [],
    quickTipsBangla: [
      "AI এর উচ্চারণ মনোযোগ দিয়ে শুনুন এবং তা নকল (mimic) করার প্র্যাকটিস করুন।",
      "কথা বলার গতি খুব দ্রুত না করে স্পষ্ট উচ্চারণের দিকে মনোযোগ দিন।"
    ]
  },
  {
    id: 35,
    title: "Writing Booster",
    shortTitleBangla: "৩৫। Writing Booster (রাইটিং স্কিল উন্নয়ন)",
    shortTitleEnglish: "Writing Booster",
    description: "নিজের পরিচয় দেওয়া, সারাদিনের কাজ বর্ণনা করা বা সহজ ইমেইল লেখার মতো ছোট ছোট রাইটিং টাস্ক অনুশীলন এবং ভুল সংশোধন।",
    category: "english-learning",
    englishPrompt: "Give me short writing tasks for beginners, such as introducing myself, describing my day, or writing a simple email. Correct and improve my writing.",
    placeholders: [],
    quickTipsBangla: [
      "প্রতিদিন অন্তত একটি করে ছোট প্যারাগ্রাফ বা ইমেইল লিখে AI দিয়ে চেক করিয়ে নিন।",
      "যেকোনো লেখার সময় ছোট এবং স্পষ্ট বাক্য ব্যবহারের চেষ্টা করুন।"
    ]
  },
  {
    id: 36,
    title: "Common Mistakes Fixer",
    shortTitleBangla: "৩৬। Common Mistakes Fixer (ভুল সংশোধন গাইড)",
    shortTitleEnglish: "Common Mistakes Fixer",
    description: "ইংরেজি শেখার সময় সাধারণ শিক্ষার্থীরা দ্বারা সবচেয়ে বেশি করা ভুলগুলো চিহ্নিত করে তা সংশোধন ও এড়ানোর উপায়।",
    category: "english-learning",
    englishPrompt: "List the most common mistakes learners make in English, explain why they happen, and show me how to avoid them.",
    placeholders: [],
    quickTipsBangla: [
      "এই ভুলগুলো হয়তো আপনিও করেন; তালিকাটি একবার দেখে নিয়ে মনে রাখার চেষ্টা করুন।",
      "ভুলগুলো লিখে রেখে সচেতনভাবে এড়িয়ে চলার অভ্যাস করুন।"
    ]
  },
  {
    id: 37,
    title: "Confidence Trainer",
    shortTitleBangla: "৩৭। Confidence Trainer (আত্মবিশ্বাস বৃদ্ধির সেশন)",
    shortTitleEnglish: "Confidence Trainer",
    description: "পার্টনার ছাড়াই একা একা ৩ মিনিট কথা বলার মাধ্যমে স্পিকিং কনফিডেন্স বাড়াতে সাহায্য করার জন্য প্রতিদিনের স্পিকিং চ্যালেঞ্জ।",
    category: "english-learning",
    englishPrompt: "Give me daily speaking challenges I can practice alone for 3 minutes to build confidence, even without a partner.",
    placeholders: [],
    quickTipsBangla: [
      "মোবাইলে নিজের ভয়েস রেকর্ড করে নিজে শুনে দেখতে পারেন কোথায় উন্নতি করা দরকার।",
      "ভুল হলেও না থেমে ফ্লুয়েন্সি বজায় রেখে কথা বলার চেষ্টা করুন।"
    ]
  },
  {
    id: 38,
    title: "9-Day Excel Learning Plan",
    shortTitleBangla: "৩৮। 9-Day Excel Learning Plan (৯ দিনের Excel লার্নিং প্ল্যান)",
    shortTitleEnglish: "9-Day Excel Learning Plan",
    description: "অফিস ফোকাসড দ্রুত Excel শেখার জন্য ফর্মুলা, ডাটা অ্যানালাইসিস এবং রিপোর্টিং-এর ওপর একটি ৯ দিনের লার্নিং প্ল্যান তৈরি করুন।",
    category: "excel-mastery",
    englishPrompt: "Create a 9-day Excel learning plan for job purposes, focusing on formulas, data analysis, and reporting. Each day should have 30 minutes of structured practice.",
    placeholders: [],
    quickTipsBangla: [
      "প্রতিদিন ৩০ মিনিট করে একদম নির্দিষ্ট মনোযোগ দিয়ে প্র্যাকটিস করুন।",
      "এই ৯ দিনের রোডম্যাপ আপনার অফিস রিলেটেড বেসিক এবং ইন্টারমিডিয়েট স্কিল তৈরি করবে।"
    ]
  },
  {
    id: 39,
    title: "Essential Excel Formulas",
    shortTitleBangla: "৩৯। Essential Excel Formulas (গুরুত্বপূর্ণ Excel ফাংশন)",
    shortTitleEnglish: "Essential Excel Formulas",
    description: "ফাইন্যান্স, এইচআর এবং ডাটা ম্যানেজমেন্ট ক্যাটাগরির অফিসের কাজে সবচেয়ে বেশি ব্যবহৃত ৫০টি এক্সেল ফর্মুলা শিখুন।",
    category: "excel-mastery",
    englishPrompt: "Give me a list of 50 must-know Excel formulas for office work, grouped by categories like finance, HR, and data management.",
    placeholders: [],
    quickTipsBangla: [
      "সব ফর্মুলা একসাথে মুখস্থ করার দরকার নেই; ক্যাটাগরি ধরে প্রয়োজন অনুযায়ী শিখুন।",
      "প্রতিটি ফর্মুলার বাস্তব ব্যবহারের সিনারিও মনোযোগ দিয়ে বুঝুন।"
    ]
  },
  {
    id: 40,
    title: "Real Life Job Scenario",
    shortTitleBangla: "৪০। Real Life Job Scenario (রিয়েল লাইফ জব সিনারিও)",
    shortTitleEnglish: "Real Life Job Scenario",
    description: "উপস্থিতি ট্র্যাকিং, সেলস রিপোর্টিং এবং বাজেটিং-এর মতো অফিসের আসল কাজগুলো ধাপে ধাপে সম্পন্ন করার গাইড।",
    category: "excel-mastery",
    englishPrompt: "Teach me how to handle real job-related Excel tasks like attendance tracking, sales reporting, and budgeting with step-by-step guidance.",
    placeholders: [],
    quickTipsBangla: [
      "অফিসে সরাসরি যে ধরনের কাজ আসে, এগুলোর বাস্তব অনুশীলনের চমৎকার উপায় এটি।",
      "AI যেভাবে গাইড করে, সে অনুযায়ী নিজে একটি ব্ল্যাঙ্ক শিট নিয়ে প্র্যাকটিস করুন।"
    ]
  },
  {
    id: 41,
    title: "Data Cleaning Practice",
    shortTitleBangla: "৪১। Data Cleaning Practice (ডাটা ক্লিনিং প্র্যাকটিস)",
    shortTitleEnglish: "Data Cleaning Practice",
    description: "TRIM, CLEAN এবং Text-to-Columns এর মতো ফাংশনগুলো ব্যবহার করে এলোমেলো ডাটা সাজানোর প্র্যাকটিস এক্সারসাইজ।",
    category: "excel-mastery",
    englishPrompt: "Create a practice exercise where I need to clean and organize messy data using Excel functions like TRIM, CLEAN, and Text-to-Columns.",
    placeholders: [],
    quickTipsBangla: [
      "অফিসের বড় অংশের সময় নষ্ট হয় মেসি বা এলোমেলো ডাটা পরিষ্কার করতে।",
      "ডাটা ক্লিনিং টেকনিক জানলে কাজ দ্রুত ও ত্রুটিমুক্ত হয়।"
    ]
  },
  {
    id: 42,
    title: "Charts & Reporting",
    shortTitleBangla: "৪২। Charts & Reporting (চার্ট ও রিপোর্টিং)",
    shortTitleEnglish: "Charts & Reporting",
    description: "সেলস বা পারফরম্যান্স রিপোর্টের জন্য প্রফেশনাল এক্সেল চার্ট এবং ড্যাশবোর্ড তৈরি করার এবং সেগুলোকে সুন্দর করার গাইড।",
    category: "excel-mastery",
    englishPrompt: "Explain how to create professional Excel charts and dashboards for presenting sales or performance reports. Include tips for making them visually clear.",
    placeholders: [],
    quickTipsBangla: [
      "যেকোনো প্রেজেন্টেশনের জন্য ভিজ্যুয়াল চার্ট তৈরি করা অত্যন্ত গুরুত্বপূর্ণ।",
      "অপ্রয়োজনীয় কালার ও গ্রিডলাইন এড়িয়ে পরিষ্কার ও আধুনিক ডিজাইনে ফোকাস করুন।"
    ]
  },
  {
    id: 43,
    title: "Error Checker",
    shortTitleBangla: "৪৩। Error Checker (ভুল চেকার ও অপ্টিমাইজেশন)",
    shortTitleEnglish: "Error Checker",
    description: "আপনার এক্সেল ফর্মুলা বা শিটের ভুল ধরতে এবং সেটিকে আরও নির্ভুল ও দ্রুত করতে সাহায্য করবে।",
    category: "excel-mastery",
    englishPrompt: "Review my Excel formula or worksheet: [Your Formula/Worksheet]. Identify mistakes and suggest improvements to make it more accurate and efficient.",
    placeholders: [
      {
        key: "[Your Formula/Worksheet]",
        labelBangla: "আপনার ফর্মুলা বা শিটের বিবরণ",
        labelEnglish: "Your Formula or Worksheet Description",
        placeholderText: "e.g., =VLOOKUP(A2, B:D, 4, FALSE)",
        defaultValue: "=VLOOKUP(A2, B:D, 4, FALSE)"
      }
    ],
    quickTipsBangla: [
      "আপনার ফর্মুলাতে কোনো এরর আসলে সেটি এখানে পেস্ট করে দ্রুত সমাধান পেতে পারেন।",
      "AI আপনাকে ভুল সমাধানের পাশাপাশি এটি আরও সহজ করার টিপস দেবে।"
    ]
  },
  {
    id: 44,
    title: "Shortcut Master",
    shortTitleBangla: "৪৪। Shortcut Master (শর্টকাট মাস্টার)",
    shortTitleEnglish: "Shortcut Master",
    description: "নেভিগেশন, ফরম্যাটিং এবং ডাটা ম্যানেজমেন্টের জন্য ৩০টি অতি প্রয়োজনীয় এক্সেল কিবোর্ড শর্টকাট।",
    category: "excel-mastery",
    englishPrompt: "Give me a list of 30 essential Excel keyboard shortcuts for faster work, categorized by navigation, formatting, and data management.",
    placeholders: [],
    quickTipsBangla: [
      "মাউসের ব্যবহার কমিয়ে কিবোর্ড শর্টকাট শিখলে কাজের গতি ৩ গুণ বৃদ্ধি পায়।",
      "প্রতিদিন কয়েকটি করে শর্টকাট আয়ত্ত করার চেষ্টা করুন।"
    ]
  },
  {
    id: 45,
    title: "Pivot Table Guide",
    shortTitleBangla: "৪৫। Pivot Table Guide (Pivot Table শেখানো)",
    shortTitleEnglish: "Pivot Table Guide",
    description: "বড় ডাটাসেট থেকে কয়েক সেকেন্ডে এইচআর, ফাইন্যান্স বা সেলসের প্রয়োজনীয় সামারি বা রিপোর্ট তৈরির গাইড।",
    category: "excel-mastery",
    englishPrompt: "Teach me how to create and use Pivot Tables for summarizing large datasets. Include examples for HR, finance, and sales data.",
    placeholders: [],
    quickTipsBangla: [
      "Pivot Table হলো এক্সেলের অন্যতম শক্তিশালী ডাটা সামারাইজিং টুল।",
      "সহজ উদাহরণের মাধ্যমে এটি একবার শিখে নিলে হাজার হাজার লাইনের ডাটা সেকেন্ডে সাজাতে পারবেন।"
    ]
  },
  {
    id: 46,
    title: "Conditional Formatting",
    shortTitleBangla: "৪৬। Conditional Formatting (Conditional Formatting গাইড)",
    shortTitleEnglish: "Conditional Formatting",
    description: "ডাটার মধ্যকার ট্রেন্ড, ভুল, ডুপ্লিকেট ভ্যালু এবং কেপিআই (KPIs) হাইলাইট করতে Conditional Formatting ব্যবহারের নিয়ম।",
    category: "excel-mastery",
    englishPrompt: "Explain how to use Conditional Formatting to highlight trends, errors, duplicates, and KPIs in Excel.",
    placeholders: [],
    quickTipsBangla: [
      "ডানাকে দেখামাত্রই সহজে রিডেবল করতে কালার বা কন্ডিশনাল হাইলাইটিং দারুণ কার্যকরী।",
      "অতিরক্ত কালার ব্যবহার না করে শুধুমাত্র গুরুত্বপূর্ণ ইনফরমেশন হাইলাইট করুন।"
    ]
  },
  {
    id: 47,
    title: "VLOOKUP vs XLOOKUP",
    shortTitleBangla: "৪৭। VLOOKUP vs XLOOKUP (লুকআপ ফর্মুলা তুলনা)",
    shortTitleEnglish: "VLOOKUP vs XLOOKUP",
    description: "VLOOKUP, HLOOKUP, INDEX-MATCH এবং XLOOKUP-এর বাস্তব উদাহরণসহ তুলনা এবং কোনটি কখন ব্যবহার করবেন তা বুঝুন।",
    category: "excel-mastery",
    englishPrompt: "Compare VLOOKUP, HLOOKUP, INDEX-MATCH, and XLOOKUP with examples. Show when to use which one.",
    placeholders: [],
    quickTipsBangla: [
      "আধুনিক এক্সেলে XLOOKUP ব্যবহার করা আগের চেয়ে অনেক সহজ এবং শক্তিশালী।",
      "কোন ফর্মুলার সীমাবদ্ধতা কী, তা বুঝে সঠিক সময়ে সঠিক টুল সিলেক্ট করুন।"
    ]
  },
  {
    id: 48,
    title: "Dashboard Mini-Project",
    shortTitleBangla: "৪৮। Dashboard Mini-Project (ড্যাশবোর্ড মিনি-প্রজেক্ট)",
    shortTitleEnglish: "Dashboard Mini-Project",
    description: "গোল, প্রয়োজনীয় পদক্ষেপ, ডেমো ডাটা এবং কাঙ্ক্ষিত আউটপুট সহ নিজেই একটি ড্যাশবোর্ড বানানোর প্রজেক্ট।",
    category: "excel-mastery",
    englishPrompt: "Create a mini dashboard project for me with goals, steps, sample data, and expected output.",
    placeholders: [],
    quickTipsBangla: [
      "নিজে প্রজেক্ট করার মাধ্যমে শেখার গতি বাড়ে এবং পোর্টফোলিও তৈরি হয়।",
      "আউটপুট দেখে নিজের করা ফাইলের সাথে মিলিয়ে নিয়ে নিজেকে যাচাই করুন।"
    ]
  },
  {
    id: 49,
    title: "Data Validation Practice",
    shortTitleBangla: "৪৯। Data Validation Practice (Data Validation প্র্যাকটিস)",
    shortTitleEnglish: "Data Validation Practice",
    description: "ডাটা ইনপুট কন্ট্রোল, ড্রপডাউন লিস্ট তৈরি এবং ভুল ডাটা প্রবেশে অ্যালার্ট সেট করার প্র্যাকটিস সেশন।",
    category: "excel-mastery",
    englishPrompt: "Give me exercises to practice Data Validation, drop-down lists, and error alerts in Excel.",
    placeholders: [],
    quickTipsBangla: [
      "ভুল ডাটা এন্ট্রি এড়ানোর জন্য Data Validation অত্যন্ত দরকারি।",
      "ড্রপডাউন লিস্ট তৈরির মাধ্যমে ইউজারদের সঠিক ইনফরমেশন ইনপুট দিতে বাধ্য করতে পারেন।"
    ]
  },
  {
    id: 50,
    title: "Advance Filter Practice",
    shortTitleBangla: "৫০। Advance Filter Practice (অ্যাডভান্স ফিল্টার প্র্যাকটিস)",
    shortTitleEnglish: "Advance Filter Practice",
    description: "বাস্তব অফিস ডেটা নিয়ে জটিল সব কন্ডিশন বা শর্ত অনুযায়ী নিখুঁতভাবে ডাটা ফিল্টার করার নিয়ম।",
    category: "excel-mastery",
    englishPrompt: "Teach me how to use Advanced Filter and Custom Filter with real-world office examples.",
    placeholders: [],
    quickTipsBangla: [
      "সাধারণ ফিল্টারের চেয়ে অ্যাডভান্স ফিল্টারে একাধিক ক্রাইটেরিয়া নিয়ে নিখুঁত ফলাফল পাওয়া যায়।",
      "অফিস রিপোর্টিংয়ে নির্দিষ্ট কন্ডিশনে ডাটা শর্ট করতে এটি জাদুকরী কাজ করে।"
    ]
  },
  {
    id: 51,
    title: "IF & Nested IF Mastery",
    shortTitleBangla: "৫১। IF & Nested IF Mastery (IF ও Nested IF মাস্টারি)",
    shortTitleEnglish: "IF & Nested IF Mastery",
    description: "১৫টি বাস্তব অফিস সিনারিওর মাধ্যমে IF, AND, OR এবং Nested IF-এর মতো ডিসিশন-মেকিং ফর্মুলাগুলোর অনুশীলন।",
    category: "excel-mastery",
    englishPrompt: "Give me 15 practical office scenarios to practice IF, AND, OR, and Nested IF formulas.",
    placeholders: [],
    quickTipsBangla: [
      "লজিক্যাল ফর্মুলাগুলোর মাধ্যমে আপনি এক্সেলে স্বয়ংক্রিয়ভাবে ডিসিশন জেনারেট করতে পারবেন।",
      "জটিল কন্ডিশন সামলাতে Nested IF-এর বিকল্প নেই।"
    ]
  },
  {
    id: 52,
    title: "Excel Automation",
    shortTitleBangla: "৫২। Excel Automation (কোড ছাড়া অটোমেশন)",
    shortTitleEnglish: "Excel Automation",
    description: "কোনো প্রকার কোডিং ছাড়াই সহজ Macros এবং রেকর্ডিং টুলস ব্যবহার করে আপনার বারবার করতে হওয়া একই কাজ স্বয়ংক্রিয় করুন।",
    category: "excel-mastery",
    englishPrompt: "Show me how to automate repetitive Excel tasks using simple Macros and recording tools. No coding required.",
    placeholders: [],
    quickTipsBangla: [
      "প্রতিদিন করতে হয় এমন সাধারণ বা বোরিং কাজগুলো এক ক্লিকের অটোমেশনে রূপান্তর করুন।",
      "কোনো কঠিন কোডিং বা VBA ছাড়াই কেবল স্ক্রিন রেকর্ড করার মাধ্যমে ম্যাক্রো শিখুন।"
    ]
  },
  {
    id: 53,
    title: "Practice Dataset Generator",
    shortTitleBangla: "৫৩। Practice Dataset Generator (প্র্যাকটিস ডাটাসেট জেনারেটর)",
    shortTitleEnglish: "Practice Dataset Generator",
    description: "প্র্যাকটিসের জন্য একদম আসল অফিসের কাজের মতো বা ডেমো ডাটা (হাজিরা, বিক্রয়, কর্মী রেকর্ড বা ইনভেন্টরি) জেনারেট করুন।",
    category: "excel-mastery",
    englishPrompt: "Generate a realistic dataset for me ([Dataset Type]) so I can practice Excel analysis.",
    placeholders: [
      {
        key: "[Dataset Type]",
        labelBangla: "ডাটা ক্যাটাগরি বা বিষয় (যেমন: attendance, sales, employee records, inventory)",
        labelEnglish: "Dataset Type",
        placeholderText: "e.g., sales data of an electronics store",
        defaultValue: "sales data of an electronics store"
      }
    ],
    quickTipsBangla: [
      "বাস্তবমুখী ডাটাসেট ছাড়া এক্সেল এনালাইসিস শেখা অসম্ভব।",
      "এই প্রম্পট থেকে পাওয়া ডাটাগুলো আপনার এক্সেলে কপি-পেস্ট করে অনুশীলন করুন।"
    ]
  },
  {
    id: 54,
    title: "Error Handling in Excel",
    shortTitleBangla: "৫৪। Error Handling in Excel (ভুল হ্যান্ডেল করা)",
    shortTitleEnglish: "Error Handling in Excel",
    description: "এক্সেলে সচরাচর দেখা যাওয়া ভুলগুলো যেমন #N/A, #VALUE!, #DIV/0! বোঝার ও এগুলো দূর করার সমাধান গাইড।",
    category: "excel-mastery",
    englishPrompt: "Explain how to handle common Excel errors like #N/A, #VALUE!, #DIV/0!, and show how to fix or avoid them.",
    placeholders: [],
    quickTipsBangla: [
      "হঠাৎ কোনো এরর চলে আসলে ঘাবড়াবেন না; প্রতিটি এররের নির্দিষ্ট কারণ ও সমাধান রয়েছে।",
      "IFERROR ফাংশন ব্যবহার করে কীভাবে এররগুলোকে সুন্দর টেক্সটে রিপ্লেস করা যায় তা জানুন।"
    ]
  },
  {
    id: 55,
    title: "Excel Formatting Rules",
    shortTitleBangla: "৫৫। Excel Formatting Rules (প্রফেশনাল শিট ফরম্যাটিং)",
    shortTitleEnglish: "Excel Formatting Rules",
    description: "শিটের লেখাগুলোর অ্যালাইনমেন্ট, বর্ডার, নাম্বার ফরম্যাট, টেবিল স্টাইল এবং নিখুঁত লেআউট টিপস ব্যবহার করে রিপোর্ট সাজানো।",
    category: "excel-mastery",
    englishPrompt: "Teach me how to format Excel sheets professionally - alignment, borders, number formats, table styles, and layout tips.",
    placeholders: [],
    quickTipsBangla: [
      "অগোছালো রিপোর্টের চেয়ে চমৎকারভাবে ফরম্যাট করা রিপোর্টের গ্রহণযোগ্যতা বস বা ক্লায়েন্টের কাছে বেশি।",
      "ফন্টের সাইজ, কালার কন্ট্রাস্ট এবং গ্রিডের সঠিক সমন্বয় বজায় রাখুন।"
    ]
  },
  {
    id: 56,
    title: "Print-Ready Report Preparation",
    shortTitleBangla: "৫৬। Print-Ready Report Preparation (প্রিন্ট-রেডি রিপোর্ট তৈরি)",
    shortTitleEnglish: "Print-Ready Report Preparation",
    description: "রিপোর্ট প্রিন্ট করার পর সেটি যেন মার্জিন, হেডার, ফুটার, স্কেলিং ও সঠিক লেআউটসহ সুন্দর দেখায় তার সেটআপ গাইড।",
    category: "excel-mastery",
    englishPrompt: "Explain how to prepare a print-ready Excel report with proper margins, headers, footers, scaling, and page layout settings.",
    placeholders: [],
    quickTipsBangla: [
      "অনেক সময় প্রিন্ট করার পর ডানের কলাম বা নিচের ডাটা কেটে যায়; সঠিক প্রিন্ট প্রিপারেশন তা এড়াবে।",
      "প্রিন্ট প্রিভিউ অপশন ব্যবহার করে স্কেলিং ফিট করার কৌশল শিখুন।"
    ]
  },
  {
    id: 57,
    title: "Speed Optimization Tips",
    shortTitleBangla: "৫৭। Speed Optimization Tips (গতি অপ্টিমাইজেশন টিপস)",
    shortTitleEnglish: "Speed Optimization Tips",
    description: "বড় সাইজের ফাইলের ক্ষেত্রে এক্সেলের কার্যক্ষমতা বাড়ানো এবং ফর্মুলা বা ফাইলের স্পিড বাড়ানোর ছোট ট্রিকস।",
    category: "excel-mastery",
    englishPrompt: "Give me tips to improve Excel performance when working with large files - formulas, structure, and best practices.",
    placeholders: [],
    quickTipsBangla: [
      "বড় সাইজের ডাটা ফাইল বারবার হ্যাং বা ধীরগতিতে কাজ করা রোধ করতে এটি অত্যন্ত দরকারি।",
      "অপ্রয়োজনীয় ফরম্যাটিং ডিলিট করা ও অপ্টিমাইজড ফর্মুলা ব্যবহারের টিপস জানুন।"
    ]
  },
  {
    id: 58,
    title: "Content Idea Generator",
    shortTitleBangla: "৫৮। Content Idea Generator (কনটেন্ট আইডিয়া জেনারেটর)",
    shortTitleEnglish: "Content Idea Generator",
    description: "আপনার কোনো নির্দিষ্ট প্রোডাক্ট বা নিশের জন্য ৩০টি ফ্রি এবং অর্গানিক কনটেন্ট আইডিয়া জেনারেট করুন যা ফেসবুক, ইনস্টাগ্রাম ও টিকটকে মানানসই।",
    category: "marketing-seo",
    englishPrompt: "As a content strategist, list 30 organic content ideas for [niche/product] that fit FB, IG & TikTok.",
    placeholders: [
      {
        key: "[niche/product]",
        labelBangla: "আপনার প্রোডাক্ট বা নিশের নাম",
        labelEnglish: "Your niche or product name",
        placeholderText: "e.g., eco-friendly skin care products",
        defaultValue: "eco-friendly skin care products"
      }
    ],
    quickTipsBangla: [
      "ভিডিও, ইমেজ বা পোস্টের মাধ্যমে অর্গানিক রিচ বাড়াতে এই আইডিয়াগুলো ব্যবহার করুন।",
      "আপনার প্রোডাক্ট বা নিশের নাম লিখে প্রম্পটটি রান করলেই আকর্ষণীয় আইডিয়া পেয়ে যাবেন।"
    ]
  },
  {
    id: 59,
    title: "Repurpose Copy",
    shortTitleBangla: "৫৯। Repurpose Copy (কনটেন্ট রূপান্তর গাইড)",
    shortTitleEnglish: "Repurpose Copy",
    description: "যেকোনো ১টি বড় আর্টিকেল বা ব্লগ পোস্ট থেকে ৫টি ভিন্ন সোশ্যাল মিডিয়া পোস্ট বা কন্টেন্ট তৈরি করুন।",
    category: "marketing-seo",
    englishPrompt: "You are a social media manager, show how to repurpose 1 article/blog into 5 different social media posts.",
    placeholders: [],
    quickTipsBangla: [
      "একটি ভালো টপিককে মাল্টিপল পোস্ট হিসেবে রি-ইউজ করলে সময় ও পরিশ্রম দুটিই বাঁচে।",
      "সহজ ক্যারাউজেল, শর্ট টুইট বা ক্যাপশন ফরমেটে কনভার্ট করতে পারবেন।"
    ]
  },
  {
    id: 60,
    title: "Community Engagement Copy",
    shortTitleBangla: "৬০। Community Engagement Copy (অডিয়েন্স এনগেজমেন্ট রিপ্লাই)",
    shortTitleEnglish: "Community Engagement Copy",
    description: "আপনার সোশ্যাল মিডিয়ার কমেন্ট বা ইনবক্সে ব্যবহারের জন্য ৫টি ফ্রেন্ডলি এবং বিশ্বাসযোগ্য ছোট রিপ্লাই জেনারেট করুন।",
    category: "marketing-seo",
    englishPrompt: "As an engagement expert, write 5 short replies for comments/DMs that feel friendly and build trust with the audience.",
    placeholders: [],
    quickTipsBangla: [
      "অডিয়েন্সের সাথে সুসম্পর্ক তৈরি করতে পার্সোনালাইজড রিপ্লাই খুবই গুরুত্বপূর্ণ।",
      "এটি আপনার ব্র্যান্ডের প্রতি বিশ্বস্ততা বাড়াবে।"
    ]
  },
  {
    id: 61,
    title: "Collaboration Outreach",
    shortTitleBangla: "৬১। Collaboration Outreach (পার্টনারশিপ বা কোলাব মেসেজ)",
    shortTitleEnglish: "Collaboration Outreach",
    description: "অন্যান্য ক্রিয়েটর বা কমিউনিটির সাথে অর্গানিক কোলাবোরেশন বা পার্টনারশিপ করার জন্য ৩টি প্রফেশনাল ও সহজ আউটরিচ মেসেজ।",
    category: "marketing-seo",
    englishPrompt: "Act as a PR strategist, write 3 short messages to approach other creators/communities for organic collaboration.",
    placeholders: [],
    quickTipsBangla: [
      "পারস্পরিক উপকারের বিষয়গুলো মেসেজে স্পষ্টভাবে ফুটিয়ে তোলার চেষ্টা করুন।",
      "মেসেজগুলো ছোট ও টু-দ্য-পয়েন্ট রাখলে রেসপন্স পাওয়ার সম্ভাবনা বাড়ে।"
    ]
  },
  {
    id: 62,
    title: "SEO-Friendly Caption",
    shortTitleBangla: "৬২। SEO-Friendly Caption (এসইও-বান্ধব ক্যাপশন)",
    shortTitleEnglish: "SEO-Friendly Caption",
    description: "আপনার প্রোডাক্ট বা সার্ভিসের অর্গানিক রিচ ও সার্চ ভিজিবিলিটি বাড়াতে ৫টি এসইও-বান্ধব ক্যাপশন তৈরি করুন।",
    category: "marketing-seo",
    englishPrompt: "You are an SEO copywriter, write 5 social media captions for [product/service] with organic keywords to increase discoverability.",
    placeholders: [
      {
        key: "[product/service]",
        labelBangla: "আপনার প্রোডাক্ট বা সার্ভিস",
        labelEnglish: "Your product or service",
        placeholderText: "e.g., premium leather wallets",
        defaultValue: "premium leather wallets"
      }
    ],
    quickTipsBangla: [
      "অর্গানিক কিওয়ার্ড ব্যবহারের ফলে মানুষ সার্চ করলে সহজেই আপনার পোস্ট খুঁজে পাবে।",
      "হ্যাশট্যাগ এবং কী-ওয়ার্ডের চমৎকার ভারসাম্য বজায় রাখুন।"
    ]
  },
  {
    id: 63,
    title: "Value-First Post",
    shortTitleBangla: "৬৩। Value-First Post (ভ্যালু-ফার্স্ট পোস্ট)",
    shortTitleEnglish: "Value-First Post",
    description: "অডিয়েন্সদের জন্য শেয়ার করার মতো দরকারী ৩টি টিপস বা শিক্ষামূলক পোস্ট জেনারেট করুন, যেখানে পরোক্ষভাবে আপনার প্রোডাক্ট বা সার্ভিস প্রমোট হবে।",
    category: "marketing-seo",
    englishPrompt: "As a content creator, create 3 examples of tips/educational posts that the audience can share, while softly selling [product/service].",
    placeholders: [
      {
        key: "[product/service]",
        labelBangla: "আপনার প্রোডাক্ট বা সার্ভিস",
        labelEnglish: "Your product or service",
        placeholderText: "e.g., custom web development courses",
        defaultValue: "custom web development courses"
      }
    ],
    quickTipsBangla: [
      "সরাসরি বিজ্ঞাপন না দিয়ে আগে অডিয়েন্সকে ভ্যালু দিন, তারা স্বতঃস্ফূর্তভাবে আপনার প্রোডাক্ট কিনতে আগ্রহী হবে।",
      "সবচেয়ে বেশি শেয়ার হওয়া কন্টেন্টগুলো হলো ইনফরমে티브 এবং শিক্ষণীয় পোস্ট।"
    ]
  },
  {
    id: 64,
    title: "Best Work-from-Home Ideas",
    shortTitleBangla: "৬৪। Work-from-Home Ideas (সেরা ওয়ার্ক-ফ্রম-হোম আইডিয়া)",
    shortTitleEnglish: "Best Work-from-Home Ideas",
    description: "২০২৬ সালে ঘরে বসে কোন কাজগুলো সবচেয়ে বেশি চাহিদা ও আয় দেবে তার তালিকা ও বিশ্লেষণ পান।",
    category: "home-income",
    englishPrompt: "List 10 realistic and high-demand ways to make money from home in 2026.",
    placeholders: [],
    quickTipsBangla: [
      "২০২৬ সালের ট্রেন্ড অনুযায়ী এই কাজগুলো আপনাকে দীর্ঘমেয়াদে ভালো ক্যারিয়ার ও আয়ের পথ দেবে।",
      "যেকোনো একটি স্কিলকে গভীরভাবে শিখে নিজেকে অন্যদের চেয়ে এগিয়ে রাখুন।"
    ]
  },
  {
    id: 65,
    title: "Pick the Right Side Hustle",
    shortTitleBangla: "৬৫। Pick the Right Side Hustle (সঠিক সাইড হাসল নির্বাচন)",
    shortTitleEnglish: "Pick the Right Side Hustle",
    description: "নিজের আগ্রহ ও স্কিল অনুযায়ী কোন অনলাইন কাজ আপনার জন্য সবচেয়ে লাভজনক হবে তা বেছে নিন।",
    category: "home-income",
    englishPrompt: "Based on my interests in [topics], suggest 5 online side hustles with the highest income potential.",
    placeholders: [
      {
        key: "[topics]",
        labelBangla: "আপনার আগ্রহের বিষয়সমূহ (যেমন: writing, graphic design, tutoring)",
        labelEnglish: "Your interests",
        placeholderText: "e.g., photography, video editing, social media marketing",
        defaultValue: "photography, video editing, social media marketing"
      }
    ],
    quickTipsBangla: [
      "আগ্রহের জায়গায় কাজ করলে বোরিং লাগবে না এবং সহজে সফল হতে পারবেন।",
      "AI আপনাকে এই বিষয়গুলোর আয়ের সম্ভাবনা ও শুরু করার রূপরেখাও দেখাবে।"
    ]
  },
  {
    id: 66,
    title: "Home Income System Setup",
    shortTitleBangla: "৬৬। Home Income System Setup (সিস্টেম সেটআপ চেকলিস্ট)",
    shortTitleEnglish: "Home Income System Setup",
    description: "খুব সামান্য বা কম খরচে ঘরে বসে নির্দিষ্ট সাইড হাসল শুরু করার একটি পূর্ণাঙ্গ সেটআপ চেকলিস্ট।",
    category: "home-income",
    englishPrompt: "Create a simple setup checklist to start [side hustle] from home with low investment.",
    placeholders: [
      {
        key: "[side hustle]",
        labelBangla: "আপনার পছন্দের সাইড হাসল (যেমন: blogging, virtual assistant)",
        labelEnglish: "Your side hustle",
        placeholderText: "e.g., freelance transcription or translation",
        defaultValue: "freelance transcription or translation"
      }
    ],
    quickTipsBangla: [
      "অহেতুক বেশি টাকা খরচ না করে ন্যূনতম প্রয়োজনীয় রিসোর্স দিয়ে শুরু করুন।",
      "এই চেকলিস্ট অনুযায়ী প্রতিদিনের প্রগ্রেস ট্র্যাক করুন।"
    ]
  },
  {
    id: 67,
    title: "Create Digital Products",
    shortTitleBangla: "৬৭। Create Digital Products (ডিজিটাল প্রোডাক্ট তৈরি)",
    shortTitleEnglish: "Create Digital Products",
    description: "নির্দিষ্ট নিশের ট্রেন্ডিং সমস্যাগুলো সমাধান করে অনলাইনে বিক্রি করার মতো চমৎকার ডিজিটাল প্রোডাক্টের আইডিয়া জেনারেট করুন।",
    category: "home-income",
    englishPrompt: "Generate ideas for a digital product I can sell online based on trending problems in [niche].",
    placeholders: [
      {
        key: "[niche]",
        labelBangla: "আপনার নিশ বা ক্ষেত্র (যেমন: cooking, productivity, digital art)",
        labelEnglish: "Your niche",
        placeholderText: "e.g., time management for remote workers",
        defaultValue: "time management for remote workers"
      }
    ],
    quickTipsBangla: [
      "ডিজিটাল প্রোডাক্ট (যেমন- ইবুক, টেমপ্লেট বা মিনি-কোর্স) একবার বানিয়ে আজীবন প্যাসিভ ইনকাম করা সম্ভব।",
      "অডিয়েন্সের সবচেয়ে বড় বা কমন সমস্যাটির সহজ সমাধান দিতে পারে এমন আইডিয়াগুলো বেছে নিন।"
    ]
  },
  {
    id: 68,
    title: "AI-Powered Online Store",
    shortTitleBangla: "৬৮। AI-Powered Online Store (AI দিয়ে ই-কমার্স স্টোর)",
    shortTitleEnglish: "AI-Powered Online Store",
    description: "AI টুলস ব্যবহার করে প্রোডাক্ট রিসার্চ, স্টোর ডিজাইন ও অটোমেটেড মার্কেটিং সহ একটি পূর্ণাঙ্গ অনলাইন ই-কমার্স বিজনেস শুরুর প্ল্যান।",
    category: "home-income",
    englishPrompt: "Help me set up an eCommerce store using AI tools to handle product research, design, and marketing.",
    placeholders: [],
    quickTipsBangla: [
      "বর্তমান সময়ে AI ব্যবহার করে ম্যানুফ্যাকচারিং এবং ড্রপশিপিংয়ের মতো স্টোর খুব সহজেই ডিজাইন করা যায়।",
      "প্রডাক্ট রিসার্চ এবং ডেসক্রিপশন রাইটিংয়ে AI আপনাকে ব্যাপক সময় বাঁচিয়ে দেবে।"
    ]
  },
  {
    id: 69,
    title: "Faceless YouTube Channel",
    shortTitleBangla: "৬৯। Faceless YouTube Channel (মুখ না দেখিয়ে ইউটিউব)",
    shortTitleEnglish: "Faceless YouTube Channel",
    description: "নিজের মুখ বা পরিচয় না দেখিয়ে ঘরে বসে কীভাবে ইউটিউব চ্যানেল পরিচালনা করবেন, তার কনটেন্ট আইডিয়া ও মানিটাইজেশন স্ট্র্যাটেজি।",
    category: "home-income",
    englishPrompt: "Plan a YouTube channel I can run anonymously from home, including content ideas and monetization strategy.",
    placeholders: [],
    quickTipsBangla: [
      "এটি ক্যামেরার সামনে আসার জড়তা এড়াতে এবং প্রাইভেসি বজায় রেখে কন্টেন্ট ক্রিয়েশনের সেরা উপায়।",
      "স্ক্রিন রেকর্ডিং, স্টক ফুটেজ এবং চমৎকার ভয়েসওভার বা AI ভয়েসের মাধ্যমে আকর্ষণীয় ভিডিও তৈরি করতে পারেন।"
    ]
  },
  {
    id: 70,
    title: "Freelancing Skills Monetization",
    shortTitleBangla: "৭০। Freelancing Skills Monetization (ফ্রিল্যান্সিং দিয়ে আয়)",
    shortTitleEnglish: "Freelancing Skills Monetization",
    description: "আপনার বর্তমান স্কিল অনুযায়ী কোন কোন ফ্রিল্যান্সিং মার্কেটপ্লেসে কোন কোন সার্ভিস দিলে ভালো আয় করা সম্ভব তা চিহ্নিত করুন।",
    category: "home-income",
    englishPrompt: "Identify the best freelancing platforms and services I can offer from home based on my skills in [skillset].",
    placeholders: [
      {
        key: "[skillset]",
        labelBangla: "আপনার স্কিল বা দক্ষতা (যেমন: writing, data entry, Figma design)",
        labelEnglish: "Your skillset",
        placeholderText: "e.g., basic photo editing and social media management",
        defaultValue: "basic photo editing and social media management"
      }
    ],
    quickTipsBangla: [
      "নির্দিষ্ট একটি বা দুটি দক্ষতা নিয়ে ফ্রিল্যান্সিং শুরু করলে ক্লায়েন্ট পাওয়ার সুযোগ বাড়ে।",
      "আপনার স্কিলগুলো পেস্ট করে মার্কেটপ্লেসের গাইডলাইন ও পপুলার কিকগুলোর ধারণা নিন।"
    ]
  },
  {
    id: 71,
    title: "Affiliate Marketing Roadmap",
    shortTitleBangla: "৭১। Affiliate Marketing Roadmap (অ্যাফিলিয়েট মার্কেটিং গাইড)",
    shortTitleEnglish: "Affiliate Marketing Roadmap",
    description: "নির্দিষ্ট নিশের প্রোডাক্ট প্রমোট করে ঘরে বসে অ্যাফিলিয়েট কমিশন পাওয়ার ধাপে ধাপে রূপরেখা বা প্ল্যান তৈরি করুন।",
    category: "home-income",
    englishPrompt: "Generate a step-by-step plan to earn affiliate commissions from home by promoting [niche] products.",
    placeholders: [
      {
        key: "[niche]",
        labelBangla: "প্রোডাক্টের নিশ বা ক্যাটাগরি (যেমন: fitness gears, tech gadgets, cooking utensils)",
        labelEnglish: "Affiliate niche",
        placeholderText: "e.g., budget-friendly home office furniture",
        defaultValue: "budget-friendly home office furniture"
      }
    ],
    quickTipsBangla: [
      "অ্যাফিলিয়েটে সফল হতে হলে শুধু লিঙ্ক শেয়ার না করে, প্রোডাক্টের সত্যিকার ভালো-মন্দ অডিয়েন্সকে জানান।",
      "প্রথমে ফ্রি সোশ্যাল মিডিয়া ট্রাফিক বা ব্লগের মাধ্যমে শুরু করতে পারেন।"
    ]
  },
  {
    id: 72,
    title: "Run Everything on Autopilot",
    shortTitleBangla: "৭২। Run Everything on Autopilot (AI দিয়ে ব্যবসা অটোমেশন)",
    shortTitleEnglish: "Run Everything on Autopilot",
    description: "আপনার কন্টেন্ট ক্রিয়েশন, ইমেইল, সেলস ফানেল এবং কাস্টমার সাপোর্ট পুরোপুরি অটোমেট করার জন্য সেরা AI টুলসের তালিকা।",
    category: "home-income",
    englishPrompt: "List AI tools that automate content creation, emails, sales, and customer support for my home-based business.",
    placeholders: [],
    quickTipsBangla: [
      "সব কাজ একা না করে AI টুলগুলোর ওপর ভরসা করলে আপনি নতুন বিজনেস আইডিয়া বা গ্রোথে ফোকাস করতে পারবেন।",
      "অটোমেশন আপনার সার্ভিস বা ব্যবসাকে ২৪ ঘণ্টা অ্যাক্টিভ রাখবে।"
    ]
  },
  {
    id: 73,
    title: "Scale to 1 Lakh Taka/month",
    shortTitleBangla: "৭৩। Scale to 1 Lakh Taka/month (১ লাখ টাকার রোডম্যাপ)",
    shortTitleEnglish: "Scale to 1 Lakh/month",
    description: "খুব সীমিত সময়ের প্রতিশ্রুতি দিয়েও ঘরে বসে আয়ের ব্যবস্থা শূন্য থেকে ১ লাখ টাকা প্রতি মাসে নিয়ে যাওয়ার বাস্তব রোডম্যাপ।",
    category: "home-income",
    englishPrompt: "Build a roadmap to grow my home income from scratch to 1 Lakh/month, with minimal time commitment.",
    placeholders: [],
    quickTipsBangla: [
      "এটি কোনো জাদুকরী রাতারাতি বড়লোক হওয়ার উপায় নয়, বরং ধৈর্যের সাথে লেগে থেকে পর্যায়ক্রমে আয়ের ধারা বড় করার মেথড।",
      "শুরুতেই বড় লক্ষ্য না রেখে প্রথমে ১০ হাজার, তারপর ৫০ হাজার এবং ধাপে ধাপে ১ লাখের প্রজেকশন ঠিক করুন।"
    ]
  },
  {
    id: 74,
    title: "NeuronWriter",
    shortTitleBangla: "৭৪। NeuronWriter (ফ্রি প্ল্যান)",
    shortTitleEnglish: "NeuronWriter",
    description: "SEO + Content Optimization — একসাথে করে দেয় পুরো ব্লগ অপটিমাইজ।",
    category: "ai-seo-tools",
    englishPrompt: "Link (NeuronWriter): https://neuronwriter.com\nNeuronWriter offers AI-driven content optimization and NLP-based SEO recommendations to rank higher on search engines.",
    placeholders: [],
    quickTipsBangla: [
      "২০২৬ সালের আধুনিক SEO এর অন্যতম শক্তিশালী একটি NLP বেসড রাইটিং টুল।",
      "এটি দিয়ে খুব দ্রুত কন্টেন্টের রিডেবিলিটি ও এসইও স্কোর অপটিমাইজ করা যায়।"
    ]
  },
  {
    id: 75,
    title: "SEOWriting.ai",
    shortTitleBangla: "৭৫। SEOWriting.ai (ফ্রি ট্রায়াল)",
    shortTitleEnglish: "SEOWriting.ai",
    description: "এক ক্লিকেই SEO-অপটিমাইজড ব্লগ, হেডলাইন, আর মেটা ডিসক্রিপশন লিখে দেয়।",
    category: "ai-seo-tools",
    englishPrompt: "Link (SEOWriting.ai): https://seowriting.ai\nSEOWriting.ai is an advanced AI copywriter designed specifically to generate high-ranking articles in one click.",
    placeholders: [],
    quickTipsBangla: [
      "কম সময়ে বাল্ক বা বড় কন্টেন্ট লিখে ব্লগে ট্রাফিক বাড়ানোর জন্য এটি অত্যন্ত দরকারী।",
      "সার্চ ইঞ্জিন ফ্রেন্ডলি মেটা ডাটা এবং এফএকিউ (FAQ) সেকশন সহজেই তৈরি করতে পারবেন।"
    ]
  },
  {
    id: 76,
    title: "Surfer SEO",
    shortTitleBangla: "৭৬। Surfer SEO (ফ্রি ট্রায়াল)",
    shortTitleEnglish: "Surfer SEO",
    description: "AI দিয়ে Content Score, Keyword Map আর Optimization Guide বানায়।",
    category: "ai-seo-tools",
    englishPrompt: "Link (Surfer SEO): https://surferseo.com\nSurfer SEO guides you on how to optimize your blog post using precise, real-time keyword densities and structures.",
    placeholders: [],
    quickTipsBangla: [
      "গুগলের প্রথম পেজের ওয়েবসাইটগুলোর ডাটা বিশ্লেষণ করে এটি অপটিমাইজেশন গাইড দেয়।",
      "টুলের কন্টেন্ট স্কোর (Content Score) ৮০ এর উপর রাখার চেষ্টা করলে রেংক করার সম্ভাবনা বাড়ে।"
    ]
  },
  {
    id: 77,
    title: "Frase.io",
    shortTitleBangla: "৭৭। Frase.io (ফ্রি ট্রায়াল)",
    shortTitleEnglish: "Frase.io",
    description: "AI নিজেই প্রশ্ন করে, SEO outline বানায়, আর কনটেন্ট অপটিমাইজ করে দেয়।",
    category: "ai-seo-tools",
    englishPrompt: "Link (Frase.io): https://frase.io\nFrase.io uses intelligent AI algorithms to research, write, and optimize SEO content briefs and outlines.",
    placeholders: [],
    quickTipsBangla: [
      "কম্পিটিটর অ্যানালাইসিস করে খুব নিখুঁত কন্টেন্ট আউটলাইন (Content Outline) তৈরি করতে এটি সেরা।",
      "অডিয়েন্স গুগলে কী কী প্রশ্ন লিখে সার্চ করে, তা খুঁজে বের করতে এটি অনেক সাহায্য করে।"
    ]
  },
  {
    id: 78,
    title: "Keywordtool.io",
    shortTitleBangla: "৭৮। Keywordtool.io (ফ্রি সংস্করণ)",
    shortTitleEnglish: "Keywordtool.io",
    description: "Google, YouTube, Instagram, Amazon — সব প্ল্যাটফর্মের রিয়েল সার্চ কীওয়ার্ড দেয়।",
    category: "ai-seo-tools",
    englishPrompt: "Link (Keywordtool.io): https://keywordtool.io\nKeywordtool.io is a popular keyword research tool that generates thousands of search terms from search autocomplete engines.",
    placeholders: [],
    quickTipsBangla: [
      "শুধুমাত্র গুগল নয়, ইউটিউব এবং সোশ্যাল মিডিয়া সার্চ ট্রেন্ড বোঝার জন্য এটি চমৎকার।",
      "লং-টেইল এবং কোশ্চেন-বেসড কীওয়ার্ড খুঁজে পেতে সাহায্য করে।"
    ]
  },
  {
    id: 79,
    title: "LowFruits.io",
    shortTitleBangla: "৭৯। LowFruits.io (ফ্রি ক্রেডিট)",
    shortTitleEnglish: "LowFruits.io",
    description: "লং-টেইল কীওয়ার্ড রিসার্চের জন্য দুর্দান্ত। কম প্রতিযোগিতার SEO সুযোগ দেখায়।",
    category: "ai-seo-tools",
    englishPrompt: "Link (LowFruits.io): https://lowfruits.io\nLowFruits helps you analyze search engine results (SERPs) to find low-competition keywords dominated by forums and weak sites.",
    placeholders: [],
    quickTipsBangla: [
      "নতুন ব্লগ সাইটের জন্য কম কম্পিটিশনের কীওয়ার্ড খুঁজে বের করার জন্য এটি একটি জাদুকরী টুল।",
      "এটি দিয়ে খুব সহজেই নিশ্চিত রেংকিং পাওয়ার মতো সুবর্ণ সুযোগগুলো চেনা যায়।"
    ]
  },
  {
    id: 80,
    title: "Detailed SEO Extension",
    shortTitleBangla: "৮০। Detailed SEO Extension (ফ্রি)",
    shortTitleEnglish: "Detailed SEO Extension",
    description: "Chrome এক্সটেনশন — এক ক্লিকে যে কোনো ওয়েবসাইটের SEO বিশ্লেষণ।",
    category: "ai-seo-tools",
    englishPrompt: "Link (Detailed SEO): https://detailed.com/\nDetailed SEO Extension brings rich, structural SEO metrics of any website directly to your Chrome browser header.",
    placeholders: [],
    quickTipsBangla: [
      "প্রতিযোগীদের ওয়েবসাইটের স্ট্রাকচার, হেডিং ট্যাগ এবং ক্যানোনিকাল ট্যাগ দেখতে এটি অত্যন্ত সাহায্য করে।",
      "একটি সিঙ্গেল ক্লিকেই পুরো পেজের অন-পেজ এসইও ওভারভিউ পাওয়া যায়।"
    ]
  },
  {
    id: 81,
    title: "Outranking.io",
    shortTitleBangla: "৮১। Outranking.io (ফ্রি টিয়ার)",
    shortTitleEnglish: "Outranking.io",
    description: "AI SEO Assistant যা আপনার ব্লগকে Google Rank-এর জন্য সাজিয়ে দেয়।",
    category: "ai-seo-tools",
    englishPrompt: "Link (Outranking.io): https://outranking.io\nOutranking is an advanced AI assistant that handles content strategy, planning, and optimization dynamically.",
    placeholders: [],
    quickTipsBangla: [
      "সার্চ ইনটেন্ট অনুযায়ী কন্টেন্ট স্ট্রাকচার করতে এটি চমৎকার ডাটা-ড্রিভেন গাইডলাইন দেয়।",
      "আপনার কম্পিটিটরদের চেয়ে এক কদম এগিয়ে থাকতে এই টুলটি খুবই উপকারী।"
    ]
  },
  {
    id: 82,
    title: "Ahrefs Webmaster Tools",
    shortTitleBangla: "৮২। Ahrefs Webmaster Tools (ফ্রি)",
    shortTitleEnglish: "Ahrefs Webmaster Tools",
    description: "ফ্রি ভার্সনেই ওয়েবসাইট অ্যানালাইসিস, ব্যাকলিংক চেক আর কীওয়ার্ড ইনসাইটস।",
    category: "ai-seo-tools",
    englishPrompt: "Link (Ahrefs Webmaster): https://ahrefs.com/webmaster-tools\nAhrefs Webmaster Tools allows website owners to monitor health, audit backlinks, and find search engine traffic opportunities for free.",
    placeholders: [],
    quickTipsBangla: [
      "গুগল সার্চ কনসোলের সাথে এটি কানেক্ট করে সাইটের টেকনিক্যাল এসইও ভুলগুলো চেনা যায়।",
      "আপনার কোন কোন পোস্টে কীওয়ার্ডের রেংক কমছে বা বাড়ছে, তা ট্র্যাক করার জন্য এটি সেরা ফ্রি অপশন।"
    ]
  },
  {
    id: 83,
    title: "Unwatermark.ai",
    shortTitleBangla: "৮৩। Unwatermark.ai (ভিডিও ওয়াটারমার্ক রিমুভার)",
    shortTitleEnglish: "Unwatermark.ai Video Watermark Remover",
    description: "কোনো সাইন-আপ ছাড়াই যেকোনো ভিডিও থেকে নিখুঁতভাবে ওয়াটারমার্ক মুছে ফেলার অত্যন্ত সহজ এআই টুল।",
    category: "ai-tools-list",
    englishPrompt: "Link (Unwatermark.ai): https://unwatermark.ai/video-watermark-remover/\nUnwatermark.ai offers a completely free, no-signup-required utility to erase text, logos, or watermarks from any uploaded video.",
    placeholders: [],
    quickTipsBangla: [
      "১. Brush-এর সাইজ প্রয়োজন অনুযায়ী ছোট করুন।",
      "২. Watermark বা লোগোর জায়গাটি নিখুঁতভাবে সিলেক্ট করুন।",
      "৩. Erase বাটনে চাপুন এবং প্রসেস শেষ হলে ভিডিওটি ডাউনলোড করে নিন।"
    ]
  },
  {
    id: 84,
    title: "FlowCV",
    shortTitleBangla: "৮৪। FlowCV (এআই রেজিউমি মেকার)",
    shortTitleEnglish: "FlowCV Resume Builder",
    description: "একদম ফ্রি, মিনিমাল ডিজাইনসহ অত্যন্ত সুন্দর ও প্রফেশনাল Resume বানান আর ডাউনলোড করুন PDF আকারে।",
    category: "tools-resume",
    englishPrompt: "Link (FlowCV): https://flowcv.io\nFlowCV is a clean, minimal, and highly customizable modern resume builder designed to help job seekers stand out.",
    placeholders: [],
    quickTipsBangla: [
      "মিনিমালিস্ট ও চমৎকার ইন্টারফেসের সাহায্যে মাত্র কয়েক মিনিটে আকর্ষণীয় সিভি বানাতে পারবেন।",
      "সম্পূর্ণ বিনামূল্যে পিডিএফ (PDF) ফরম্যাটে ডাউনলোড করার সুবিধা রয়েছে।"
    ]
  },
  {
    id: 85,
    title: "Kickresume",
    shortTitleBangla: "৮৫। Kickresume (এআই রাইটার সহ)",
    shortTitleEnglish: "Kickresume Builder",
    description: "AI আপনার প্রোফাইল বুঝে চমৎকার Resume লিখে দেয় এবং অনেক প্রিমিয়াম ডিজাইন টেমপ্লেটও ফ্রিতে ব্যবহার করা যায়।",
    category: "tools-resume",
    englishPrompt: "Link (Kickresume): https://kickresume.com\nKickresume uses advanced AI models to generate structured resume bullets, summaries, and cover letters matched to industry standards.",
    placeholders: [],
    quickTipsBangla: [
      "AI কপিলটের মাধ্যমে নিজের স্কিল এবং এক্সপেরিয়েন্সকে প্রফেশনাল কথায় ফুটিয়ে তুলুন।",
      "বহু প্রিমিয়াম এবং চাকরিদাতার দৃষ্টি আকর্ষণ করার মতো টেমপ্লেট ফ্রিতে ব্যবহার করতে পারবেন।"
    ]
  },
  {
    id: 86,
    title: "Resume.io",
    shortTitleBangla: "৮৬। Resume.io (সহজ ও দ্রুত)",
    shortTitleEnglish: "Resume.io Builder",
    description: "সহজ এবং সাবলীল ইন্টারফেসে মাত্র কয়েক মিনিটে বানান আকর্ষণীয় Resume এবং ফ্রিতে ডাউনলোড করুন বেসিক ফরম্যাটে।",
    category: "tools-resume",
    englishPrompt: "Link (Resume.io): https://resume.io\nResume.io offers a simple drag-and-drop wizard to quickly create a professionally formatted CV.",
    placeholders: [],
    quickTipsBangla: [
      "ইউজার-ফ্রেন্ডলি ইন্টারফেস থাকায় নতুনদের জন্য এটি অত্যন্ত সহজ।",
      "বেসিক বা টেক্সট ভার্সনে রেজিউমি একদম ফ্রিতে ডাউনলোড করার সুযোগ রয়েছে।"
    ]
  },
  {
    id: 87,
    title: "Teal HQ",
    shortTitleBangla: "৮৭। Teal HQ (জব-স্পেসিফিক সিভি)",
    shortTitleEnglish: "Teal HQ Resume Builder",
    description: "আপনার প্রতিটি নির্দিষ্ট জবের প্রয়োজনীয়তা অনুযায়ী Resume কে সম্পূর্ণ ফ্রিতে কাস্টমাইজ করে দেয় AI।",
    category: "tools-resume",
    englishPrompt: "Link (Teal HQ): https://tealhq.com\nTeal HQ features an AI-powered resume builder linked directly to a job tracker to match your resume to specific job descriptions.",
    placeholders: [],
    quickTipsBangla: [
      "নির্দিষ্ট চাকরির ডেসক্রিপশনের সাথে আপনার সিভির কী-ওয়ার্ড ম্যাচ করতে এটি দুর্দান্ত সাহায্য করে।",
      "চাকরি খোঁজার পুরো প্রসেস এবং অ্যাপ্লিকেশনগুলো এক জায়গায় ট্র্যাক করতে পারবেন।"
    ]
  },
  {
    id: 88,
    title: "Canva Resume Builder",
    shortTitleBangla: "৮৮। Canva Resume Builder (ডিজাইনার সিভি)",
    shortTitleEnglish: "Canva Resume Builder",
    description: "ড্র্যাগ-অ্যান্ড-ড্রপ ডিজাইনে আকর্ষণীয় ফ্রি টেমপ্লেট ব্যবহার করে বানান একদম ইউনিক ও দৃষ্টিনন্দন Resume।",
    category: "tools-resume",
    englishPrompt: "Link (Canva): https://canva.com/resumes\nCanva offers hundreds of professionally designed resume templates with powerful visual customization.",
    placeholders: [],
    quickTipsBangla: [
      "যাঁরা ক্রিয়েটিভ বা ডিজাইন ফিল্ডে কাজ করেন, তাঁদের জন্য চমৎকার ও রঙিন পোর্টফোলিও স্টাইল সিভি বানাতে এটি সেরা।",
      "সব এলিমেন্ট নিজের মতো করে কাস্টমাইজ করে ফ্রি পিডিএফ ফাইল ডাউনলোড করা যায়।"
    ]
  },
  {
    id: 89,
    title: "Resumaker.ai",
    shortTitleBangla: "৮৯। Resumaker.ai (সাইনআপ ছাড়া)",
    shortTitleEnglish: "Resumaker.ai Builder",
    description: "কোনো জটিল সাইনআপ বা অ্যাকাউন্ট তৈরি ছাড়াই AI-এর সহায়তায় খুব দ্রুত প্রফেশনাল Resume তৈরি করতে পারবেন।",
    category: "tools-resume",
    englishPrompt: "Link (Resumaker.ai): https://resumaker.ai\nResumaker.ai provides an easy-to-use step-by-step setup to quickly generate a resume using pre-written AI suggestions.",
    placeholders: [],
    quickTipsBangla: [
      "অহেতুক ইমেইল বা অ্যাকাউন্ট খোলার ঝামেলা ছাড়াই সরাসরি কাজ শুরু করতে পারবেন।",
      "দ্রুত ও সোজাসুজি রেজিউমি রেডি করার জন্য এটি একটি চমৎকার ইনস্ট্যান্ট টুল।"
    ]
  },
  {
    id: 90,
    title: "NovoResume",
    shortTitleBangla: "৯০। NovoResume (প্রফেশনাল লেআউট)",
    shortTitleEnglish: "NovoResume Builder",
    description: "প্রফেশনাল ও অত্যন্ত নিখুঁত করপোরেট লেআউটের সিভি বানানোর জন্য ফ্রি চমৎকার টেমপ্লেটসহ দারুণ একটি টুল।",
    category: "tools-resume",
    englishPrompt: "Link (NovoResume): https://novoresume.com\nNovoResume helps you build a highly professional, structurally flawless one-page resume that complies with HR standards.",
    placeholders: [],
    quickTipsBangla: [
      "সিভি যেন ওয়ান-পেজ বা নির্দিষ্ট লেআউট সীমা অতিক্রম না করে, এটি চমৎকার উপায়ে সেটি নিয়ন্ত্রণ করতে দেয়।",
      "করপোরেট বা বহুজাতিক কোম্পানিতে আবেদনের জন্য এর ওয়ান-পেজ ডিজাইনগুলো খুবই স্ট্যান্ডার্ড।"
    ]
  },
  {
    id: 91,
    title: "Standard Resume",
    shortTitleBangla: "৯১। Standard Resume (LinkedIn ইম্পোর্ট)",
    shortTitleEnglish: "Standard Resume Builder",
    description: "আপনার LinkedIn প্রোফাইল থেকে অটোমেটিক ডাটা ইম্পোর্ট করে ফ্রিতে ক্লিন এবং ATS-friendly রেজিউমি তৈরি করে।",
    category: "tools-resume",
    englishPrompt: "Link (Standard Resume): https://standardresume.co\nStandard Resume lets you import your LinkedIn profile to instantly construct an executive, high-converting resume.",
    placeholders: [],
    quickTipsBangla: [
      "সিভি নতুন করে লেখার সময় বাঁচাতে সরাসরি লিঙ্কডইন থেকে সব তথ্য ও কাজের বিবরণী নিয়ে আসতে পারবেন।",
      "অত্যন্ত ক্লিন এবং ফরমাল টেক্সট-হেভি লেআউট যা ATS সফটওয়্যারগুলো খুব সহজে রিড করতে পারে।"
    ]
  },
  {
    id: 92,
    title: "Zety",
    shortTitleBangla: "৯২। Zety (এআই কন্টেন্ট সাজেশন)",
    shortTitleEnglish: "Zety Resume Builder",
    description: "AI সাজেস্টেড কন্টেন্ট, ইন্ডাস্ট্রি টিপস ও লেআউট সহ চমৎকার Resume তৈরি করুন, বেসিক সংস্করণ ফ্রিতে ডাউনলোড করা যায়।",
    category: "tools-resume",
    englishPrompt: "Link (Zety): https://zety.com\nZety is a feature-rich resume generator that provides real-time tips and pre-written resume points for various roles.",
    placeholders: [],
    quickTipsBangla: [
      "সিভি লেখার সময় পাশে রিয়েল-টাইম টিপস দিয়ে আপনাকে সঠিক শব্দ ও দক্ষতা চয়ন করতে সাহায্য করবে।",
      "এটির এডিটর অত্যন্ত ডাইনামিক এবং সহজে পরিবর্তনযোগ্য।"
    ]
  },
  {
    id: 93,
    title: "Determine Strengths & Interests",
    shortTitleBangla: "৯৩। শক্তি ও আগ্রহ নির্ধারণ (Business Step 1)",
    shortTitleEnglish: "Find Business Match",
    description: "আপনার বয়স, ব্যাকগ্রাউন্ড, বাজেট এবং আগ্রহের উপর ভিত্তি করে AI-এর কাছ থেকে কাস্টমাইজড ব্যবসা বা সাইড হাস্টলের ১০টি চমৎকার আইডিয়া পান।",
    category: "home-income",
    englishPrompt: "I’m a [Age]-year-old Bangladeshi with a background in [Background] and a strong interest in [Interests]. I have a budget of [Budget] Taka to start and I’d like to build a side hustle that could eventually become full-time. Suggest 10 online business ideas I can start in 2025/2026.",
    placeholders: [
      {
        key: "[Age]",
        labelBangla: "আপনার বয়স",
        labelEnglish: "Age",
        placeholderText: "e.g., 22",
        defaultValue: "22"
      },
      {
        key: "[Background]",
        labelBangla: "আপনার পূর্ব অভিজ্ঞতা/ব্যাকগ্রাউন্ড",
        labelEnglish: "Background",
        placeholderText: "e.g., digital marketing",
        defaultValue: "digital marketing"
      },
      {
        key: "[Interests]",
        labelBangla: "আপনার আগ্রহের ক্ষেত্র",
        labelEnglish: "Interests",
        placeholderText: "e.g., health and fitness",
        defaultValue: "health and fitness"
      },
      {
        key: "[Budget]",
        labelBangla: "আপনার বাজেট (টাকা)",
        labelEnglish: "Budget",
        placeholderText: "e.g., 50000",
        defaultValue: "50000"
      }
    ],
    quickTipsBangla: [
      "AI-কে আইডিয়া দিতে বলার আগে, আপনাকে জানাতে হবে আপনি কে। যত বিস্তারিত বলবেন, তত ভালো রেজাল্ট পাবেন।",
      "এভাবে AI এলোমেলো উত্তর দেবে না বরং আপনার বাস্তবতার সঙ্গে মিলিয়ে কাস্টমাইজড আইডিয়া দেবে।"
    ]
  },
  {
    id: 94,
    title: "Narrow Down Business Type",
    shortTitleBangla: "৯৪। ব্যবসার ধরন অনুযায়ী সংকুচিতকরণ (Step 2)",
    shortTitleEnglish: "Narrow Down Business Model",
    description: "নির্দিষ্ট ক্যাটাগরি (যেমন E-commerce, Content, Freelancing) এবং কম বাজেট অনুসারে সবচেয়ে বাস্তবসম্মত ব্যবসায়িক আইডিয়া খুঁজে বের করুন।",
    category: "home-income",
    englishPrompt: "Give me 10 profitable [Category] business ideas that can be run by one person with a small budget under [Budget] Taka. Prioritize ideas that [Requirement].",
    placeholders: [
      {
        key: "[Category]",
        labelBangla: "ব্যবসার ক্যাটাগরি",
        labelEnglish: "Category",
        placeholderText: "e.g., e-commerce",
        defaultValue: "e-commerce"
      },
      {
        key: "[Budget]",
        labelBangla: "বাজেট সীমা (টাকা)",
        labelEnglish: "Budget Limit",
        placeholderText: "e.g., 100000",
        defaultValue: "100000"
      },
      {
        key: "[Requirement]",
        labelBangla: "বিশেষ রিকোয়ারমেন্ট",
        labelEnglish: "Requirement",
        placeholderText: "e.g., don't require holding inventory",
        defaultValue: "don't require holding inventory"
      }
    ],
    quickTipsBangla: [
      "যদি নিশ্চিত না হন কোন দিকে ফোকাস করবেন, তাহলে AI-কে নির্দিষ্ট ক্যাটাগরি বা সীমাবদ্ধতায় আইডিয়া দিতে বলুন।",
      "এর ফলে আপনি dropshipping, print-on-demand বা digital products এর মতো সুনির্দিষ্ট ও লাভজনক আইডিয়া পাবেন।"
    ]
  },
  {
    id: 95,
    title: "Market Demand & Validation",
    shortTitleBangla: "৯৫। আইডিয়ার কার্যকারিতা যাচাই (Step 3)",
    shortTitleEnglish: "Validate Business Ideas",
    description: "আপনার নির্বাচিত কয়েকটি বিজনেস আইডিয়ার মধ্যে কোনটির সবচেয়ে বেশি ডিমান্ড থাকবে এবং প্রতিযোগিতা কেমন হবে, তা AI দ্বারা এনালাইসিস করে নিন।",
    category: "home-income",
    englishPrompt: "From the following ideas: [Ideas List], which 3 have the highest potential demand in 2025/2026? Please analyze trends, target audience, and competition level.",
    placeholders: [
      {
        key: "[Ideas List]",
        labelBangla: "আইডিয়াগুলোর লিস্ট",
        labelEnglish: "Ideas List",
        placeholderText: "e.g., Dropshipping, Print-on-Demand, Digital Course Selling",
        defaultValue: "Dropshipping, Print-on-Demand, Digital Course Selling"
      }
    ],
    quickTipsBangla: [
      "একটা ব্যবসার আইডিয়া তখনই কাজে আসে যখন এর বাস্তব বাজার থাকে। সময় নষ্ট না করে AI দিয়ে আগে যাচাই করে নিন।",
      "এতে আপনি যেকোনো আইডিয়ায় ঝাঁপিয়ে না পড়ে, সেটার সঠিক কার্যকারিতা বুঝতে পারবেন।"
    ]
  },
  {
    id: 96,
    title: "Step-by-Step Startup Plan",
    shortTitleBangla: "৯৬। ৩০ দিনের স্টার্টআপ অ্যাকশন প্ল্যান (Step 4)",
    shortTitleEnglish: "30-Day Launch Blueprint",
    description: "যেকোনো একটি নির্দিষ্ট ব্যবসার আইডিয়া বেছে নেওয়ার পর সেটি শুরু করার ও প্রথম কাস্টমার বা ক্লায়েন্ট পাওয়ার পূর্ণাঙ্গ ৩০ দিনের একটি বাস্তব রোডম্যাপ।",
    category: "home-income",
    englishPrompt: "I want to start a [Business Type] using [Platform]. Give me a 30-day action plan to set up my brand, attract my first [Target Followers] followers, and land my first paying client.",
    placeholders: [
      {
        key: "[Business Type]",
        labelBangla: "ব্যবসার ধরন/নাম",
        labelEnglish: "Business Type",
        placeholderText: "e.g., online fitness coaching business",
        defaultValue: "online fitness coaching business"
      },
      {
        key: "[Platform]",
        labelBangla: "পছন্দের প্ল্যাটফর্ম",
        labelEnglish: "Platform",
        placeholderText: "e.g., social media",
        defaultValue: "social media"
      },
      {
        key: "[Target Followers]",
        labelBangla: "টার্গেট ফলোয়ার সংখ্যা",
        labelEnglish: "Target Followers",
        placeholderText: "e.g., 100",
        defaultValue: "100"
      }
    ],
    quickTipsBangla: [
      "একটা আইডিয়া বেছে নেওয়ার পর থেমে যাবেন না। বরং AI-কে বলুন প্রথম থেকেই আপনার ব্র্যান্ড তৈরির শুরুর ধাপগুলো সাজিয়ে দিতে।"
    ]
  },
  {
    id: 97,
    title: "Continuous Scalability Brainstorming",
    shortTitleBangla: "৯৭। ধারাবাহিক ব্যবসায়িক ব্রেইনস্টর্মিং (Step 5)",
    shortTitleEnglish: "Scalability Follow-up Questions",
    description: "ব্যবসাকে আরও বড় করা, ফ্রি টুলস খুঁজে বের করা এবং প্রথম ৯০ দিনের ভুলত্রুটি এড়ানোর জন্য ধারাবাহিক ফলো-আপ প্রশ্নমালা।",
    category: "home-income",
    englishPrompt: "I am starting a [Business Type]. \n- What free tools can I use to start this business?\n- What mistakes should I avoid in the first 90 days?\n- How can I scale this business to [Target Income]/month within a year?",
    placeholders: [
      {
        key: "[Business Type]",
        labelBangla: "ব্যবসার ধরন/নাম",
        labelEnglish: "Business Type",
        placeholderText: "e.g., online fitness coaching business",
        defaultValue: "online fitness coaching business"
      },
      {
        key: "[Target Income]",
        labelBangla: "টার্গেট মাসিক আয় (টাকা)",
        labelEnglish: "Target Income",
        placeholderText: "e.g., 50,000 Taka",
        defaultValue: "50,000 Taka"
      }
    ],
    quickTipsBangla: [
      "AI একবারের টুল নয়, এটি আপনার সর্বদা উপস্থিত ব্যবসায়িক পার্টনার। নিয়মিত নতুন প্রশ্ন করে আপনার আইডিয়াগুলো আরও উন্নত করুন।"
    ]
  },
  {
    id: 98,
    title: "Clarity Rewrite",
    shortTitleBangla: "৯৮। ক্ল্যারিটি রিরাইট (লেখা সহজ ও স্পষ্ট করা)",
    shortTitleEnglish: "Clarity Rewrite",
    description: "লেখাটিকে আরও পরিষ্কার ও সহজ করে বুঝিয়ে দেয়, কিন্তু এর মূল অর্থ বা টোন বদলায় না।",
    category: "text-optimization",
    englishPrompt: "Rewrite this text to be clearer and easier to understand, without changing the original meaning or tone:\n\n[Text]",
    placeholders: [
      {
        key: "[Text]",
        labelBangla: "আপনার টেক্সট বা লেখাটি দিন",
        labelEnglish: "Your Text",
        placeholderText: "এখানে আপনার লেখা পেস্ট করুন...",
        defaultValue: "Despite the fact that there are numerous challenges inherent in the implementation of these strategic methodologies, it is nevertheless extremely vital that we proceed with the utmost dispatch."
      }
    ],
    quickTipsBangla: [
      "জতি বা আড়ষ্ট বাক্য সহজ করার জন্য এটি অত্যন্ত কার্যকর।",
      "এটি কোনো অতিরিক্ত বা ফ্যান্সি শব্দ যোগ না করেই লেখার ভাব সহজবোধ্য করে তোলে।"
    ]
  },
  {
    id: 99,
    title: "Professional Polish",
    shortTitleBangla: "৯৯। প্রফেশনাল পলিশ (উন্নত ও আকর্ষণীয় লেখা)",
    shortTitleEnglish: "Professional Polish",
    description: "আপনার সাধারণ লেখাকে চমৎকার প্রফেশনাল ও এক্সপার্ট লেভেলের মতো করে সাজিয়ে তোলে।",
    category: "text-optimization",
    englishPrompt: "Edit this text so it sounds professional, polished, and well-structured, as if written by an expert:\n\n[Text]",
    placeholders: [
      {
        key: "[Text]",
        labelBangla: "আপনার টেক্সট বা লেখাটি দিন",
        labelEnglish: "Your Text",
        placeholderText: "এখানে আপনার লেখা পেস্ট করুন...",
        defaultValue: "i think we should launch the product early because users want it and it will make us look cool."
      }
    ],
    quickTipsBangla: [
      "অফিসিয়াল ইমেইল, প্রস্তাবনা (Proposals), বা কভার লেটার এডিট করতে এই প্রম্পটটি দারুণ কার্যকরী।"
    ]
  },
  {
    id: 100,
    title: "Simplify Without Losing Value",
    shortTitleBangla: "১০০। গুরুত্ব না হারিয়ে সহজ সরল করুন",
    shortTitleEnglish: "Simplify Text",
    description: "সাধারণ পাঠকদের জন্য লেখাটিকে সহজ করে, কিন্তু ভেতরে থাকা কোনো দরকারি তথ্য বা পয়েন্ট বাদ দেয় না।",
    category: "text-optimization",
    englishPrompt: "Simplify this text for a general audience while keeping all important points intact:\n\n[Text]",
    placeholders: [
      {
        key: "[Text]",
        labelBangla: "আপনার টেক্সট বা লেখাটি দিন",
        labelEnglish: "Your Text",
        placeholderText: "এখানে আপনার লেখা পেস্ট করুন...",
        defaultValue: "The utilizing of artificial intelligence algorithms allows for the optimization of resource allocation paradigms in highly dynamic distributed networks."
      }
    ],
    quickTipsBangla: [
      "টেকনিক্যাল ডকুমেন্ট বা কঠিন গবেষণামূলক লেখাকে সাধারণ মানুষের সহজে বোঝার উপযোগী করতে এটি ব্যবহার করুন।"
    ]
  },
  {
    id: 101,
    title: "Engagement Boost",
    shortTitleBangla: "১০১। এঙ্গেজমেন্ট বুস্ট (পাঠক আকর্ষক লেখা)",
    shortTitleEnglish: "Engagement Boost",
    description: "লেখাকে আরও আকর্ষণীয় এবং চমৎকার করে তোলে, কোনো অপ্রয়োজনীয় বা বাড়তি কথা যোগ না করে।",
    category: "text-optimization",
    englishPrompt: "Rewrite this to be more engaging and interesting, without adding unnecessary words:\n\n[Text]",
    placeholders: [
      {
        key: "[Text]",
        labelBangla: "আপনার টেক্সট বা লেখাটি দিন",
        labelEnglish: "Your Text",
        placeholderText: "এখানে আপনার লেখা পেস্ট করুন...",
        defaultValue: "We have a new feature on our app that helps you organize your files easily. Try it today."
      }
    ],
    quickTipsBangla: [
      "ব্লগ পোস্টের ইন্ট্রো, মার্কেটিং টেক্সট বা হেডলাইন আকর্ষণীয় করতে এটি অসাধারণ কাজ করে।"
    ]
  },
  {
    id: 102,
    title: "Short & Impactful",
    shortTitleBangla: "১০২। সংক্ষিপ্ত ও প্রভাবশালী রূপান্তর",
    shortTitleEnglish: "Short & Impactful",
    description: "মূল মেসেজ ও প্রভাব ঠিক রেখে লেখাকে চমৎকারভাবে ছোট ও জুতসই করে তোলে।",
    category: "text-optimization",
    englishPrompt: "Condense this text into a shorter version that keeps the same message and impact:\n\n[Text]",
    placeholders: [
      {
        key: "[Text]",
        labelBangla: "আপনার টেক্সট বা লেখাটি দিন",
        labelEnglish: "Your Text",
        placeholderText: "এখানে আপনার লেখা পেস্ট করুন...",
        defaultValue: "In order to achieve the goals we have set for ourselves in this project, we need to make sure that we are working in a highly collaborative fashion every single day."
      }
    ],
    quickTipsBangla: [
      "অফিসিয়াল লেখা বা অপ্রয়োজনীয় বাহুল্য বর্জন করে লেখার মূল কথাটি সরাসরি প্রকাশ করতে এটি ব্যবহার করুন।"
    ]
  },
  {
    id: 103,
    title: "Tone Adjustment",
    shortTitleBangla: "১০৩। টোন অ্যাডজাস্টমেন্ট (বন্ধুত্বপূর্ণ ও সাবলীল)",
    shortTitleEnglish: "Tone Adjustment",
    description: "লেখাটিকে বন্ধুসুলভ ও কথোপকথনের মতো টোনে রূপান্তর করে, কিন্তু প্রয়োজনীয় তথ্যগুলো ঠিকই বজায় রাখে।",
    category: "text-optimization",
    englishPrompt: "Rewrite this text in a friendly and conversational tone, while staying informative:\n\n[Text]",
    placeholders: [
      {
        key: "[Text]",
        labelBangla: "আপনার টেক্সট বা লেখাটি দিন",
        labelEnglish: "Your Text",
        placeholderText: "এখানে আপনার লেখা পেস্ট করুন...",
        defaultValue: "All users must update their passwords immediately to prevent security breaches on our system."
      }
    ],
    quickTipsBangla: [
      "অতিরিক্ত গম্ভীর বা কর্কশ শোনানো লেখাকে গ্রাহক বা বন্ধুদের উপযোগী করে তুলতে এটি অনন্য।"
    ]
  },
  {
    id: 104,
    title: "Persuasive Version",
    shortTitleBangla: "১০৪। পারসুয়েসিভ ভার্সন (অনুরোধ বা রাজি করানো)",
    shortTitleEnglish: "Persuasive Version",
    description: "জোরপূর্বক বিক্রির চেষ্টা না করেও লেখাকে আরও বেশি বিশ্বাসযোগ্য, যুক্তিযুক্ত ও প্রভাবশালী করে তোলে।",
    category: "text-optimization",
    englishPrompt: "Rewrite this text to be more persuasive and convincing, without sounding salesy:\n\n[Text]",
    placeholders: [
      {
        key: "[Text]",
        labelBangla: "আপনার টেক্সট বা লেখাটি দিন",
        labelEnglish: "Your Text",
        placeholderText: "এখানে আপনার লেখা পেস্ট করুন...",
        defaultValue: "You should buy this course because it has many videos and will teach you how to write code."
      }
    ],
    quickTipsBangla: [
      "কোনো আইডিয়া পিচ করার সময় বা কোনো অনুরোধে মানুষের সমর্থন পাওয়ার জন্য এই প্রম্পটটি সাহায্য করবে।"
    ]
  },
  {
    id: 105,
    title: "Readability Optimization",
    shortTitleBangla: "১০৫। রিডিবিলিটি অপটিমাইজেশন (পড়ার সাবলীলতা)",
    shortTitleEnglish: "Readability Optimization",
    description: "লেখার প্রবাহ ও গাথুনি এমনভাবে উন্নত করে যাতে তা পড়তে একদম স্মুথ ও স্বাভাবিক লাগে।",
    category: "text-optimization",
    englishPrompt: "Improve the flow and readability of this text so it feels smooth and natural to read:\n\n[Text]",
    placeholders: [
      {
        key: "[Text]",
        labelBangla: "আপনার টেক্সট বা লেখাটি দিন",
        labelEnglish: "Your Text",
        placeholderText: "এখানে আপনার লেখা পেস্ট করুন...",
        defaultValue: "I went to the store. I bought some apples. They were good. I also saw a friend. We talked."
      }
    ],
    quickTipsBangla: [
      "ভাঙ্গা ভাঙ্গা বা খাপছাড়া বাক্যগুলোকে একসাথে গেঁথে একটি সুন্দর অনুচ্ছেদে রূপান্তর করে।"
    ]
  },
  {
    id: 106,
    title: "Platform Specific Rewrite",
    shortTitleBangla: "১০৬। প্ল্যাটফর্ম অনুযায়ী পরিবর্তন (সো্যাল মিডিয়া)",
    shortTitleEnglish: "Platform Specific Rewrite",
    description: "আপনার লেখাকে নির্দিষ্ট প্ল্যাটফর্মের (যেমন LinkedIn, Facebook) উপযোগী, সংক্ষিপ্ত ও দৃষ্টিনন্দন করে তোলে।",
    category: "text-optimization",
    englishPrompt: "Rewrite this text so it fits perfectly for [Platform Name], keeping it concise and attention grabbing:\n\n[Text]",
    placeholders: [
      {
        key: "[Platform Name]",
        labelBangla: "প্ল্যাটফর্মের নাম",
        labelEnglish: "Platform Name",
        placeholderText: "e.g., LinkedIn, Facebook, Twitter",
        defaultValue: "LinkedIn"
      },
      {
        key: "[Text]",
        labelBangla: "আপনার টেক্সট বা লেখাটি দিন",
        labelEnglish: "Your Text",
        placeholderText: "এখানে আপনার লেখা পেস্ট করুন...",
        defaultValue: "Our team worked very hard this month to launch our new software update. We are very proud of this release."
      }
    ],
    quickTipsBangla: [
      "সোশ্যাল মিডিয়ার হুক, হ্যাশট্যাগ ও সুন্দর স্পেসিং দিয়ে লেখাকে পোস্ট-উপযোগী সাজাতে সাহায্য করে।"
    ]
  },
  {
    id: 107,
    title: "Final Quality Check",
    shortTitleBangla: "১০৭। ফাইনাল কোয়ালিটি চেক (শেষবারের মতো ঘষামাজা)",
    shortTitleEnglish: "Final Quality Check",
    description: "মূল উদ্দেশ্য বা টোন না বদলিয়ে শেষবারের মতো লেখার ব্যাকরণ, বানান, গাথুনি ও স্পষ্টতা নিখুঁত করে তোলে।",
    category: "text-optimization",
    englishPrompt: "Review this text for clarity, grammar, and structure, and make final improvements without changing the original intent:\n\n[Text]",
    placeholders: [
      {
        key: "[Text]",
        labelBangla: "আপনার টেক্সট বা লেখাটি দিন",
        labelEnglish: "Your Text",
        placeholderText: "এখানে আপনার লেখা পেস্ট করুন...",
        defaultValue: "There is some typos here and i want to make sure the grammar is correct and looks good before i publish it."
      }
    ],
    quickTipsBangla: [
      "যেকোনো লেখা পাবলিশ করার পূর্বে ভুলভ্রান্তি চেক করতে এই শেষ মুহূর্তের প্রম্পটটি চমৎকার পার্টনার।"
    ]
  },
  {
    id: 108,
    title: "3x3 Grid Commercial Marketing Campaign",
    shortTitleBangla: "১০৮। ৩×৩ কমার্শিয়াল মার্কেটিং ক্যাম্পেইন (প্রোডাক্ট গ্রিড)",
    shortTitleEnglish: "3x3 Product Marketing Grid",
    description: "আপনার প্রোডাক্টের ৩:৪ অ্যাসপেক্ট রেশিওতে একটি হাই-এন্ড ৯-ফ্রেমের লাক্সারি কমার্শিয়াল আর্ট ক্যাম্পেইন আইডিয়া জেনারেট করুন।",
    category: "marketing-seo",
    englishPrompt: "Create a 3×3 grid in 3:4 aspect ratio for a high-end commercial marketing campaign using the uploaded product [Product Name] as the central subject.\nEach frame must present a distinct visual concept while maintaining perfect product consistency across all nine images.\nGrid Concepts (one per cell):\n1. Iconic hero still life with bold composition\n2. Extreme macro detail highlighting material, surface, or texture\n3. Dynamic liquid or particle interaction surrounding the product\n4. Minimal sculptural arrangement with abstract forms\n5. Floating elements composition suggesting lightness and innovation\n6. Sensory close-up emphasizing tactility and realism\n7. Color-driven conceptual scene inspired by the product palette\n8. Ingredient or component abstraction (non-literal, symbolic)\n9. Surreal yet elegant fusion scene combining realism and imagination\nVisual Rules:\nProduct must remain 100% accurate in shape, proportions, label, typography, color, and branding\nNo distortion, deformation, or redesign of the product\nClean separation between product and background\nLighting & Style:\nSoft, controlled studio lighting\nSubtle highlights, realistic shadows\nHigh dynamic range, ultra-sharp focus\nEditorial luxury advertising aesthetic\nPremium sensory marketing look\nOverall Feel:\nModern, refined, visually cohesive\nHigh-end commercial campaign\nDesigned for brand websites, social grids, and digital billboards\nHyperreal, cinematic, polished, and aspirational",
    placeholders: [
      {
        key: "[Product Name]",
        labelBangla: "আপনার প্রোডাক্টের নাম",
        labelEnglish: "Product Name",
        placeholderText: "যেমন: Rolex watch, Nike shoe, Perfume bottle",
        defaultValue: "Luxury Perfume Bottle"
      }
    ],
    quickTipsBangla: [
      "Midjourney বা যেকোনো এআই ইমেজ জেনারেটরে আপনার প্রোডাক্ট ইমেজ আপলোড করে এই প্রম্পটটি ব্যবহার করুন।",
      "এটি আপনার প্রোডাক্টের চারপাশের ৯টি ভিন্ন কোণ এবং মোডের একটি লাক্সারি কোলাজ বা সোশাল গ্রিড তৈরি করবে।"
    ]
  },
  {
    id: 109,
    title: "Increase Post Saves",
    shortTitleBangla: "১০৯। লো সেভ বুস্টার (পোস্ট সেভ বাড়ানোর প্রম্পট)",
    shortTitleEnglish: "Increase Post Saves",
    description: "সোশ্যাল মিডিয়ায় মানুষ আপনার পোস্ট যাতে সেভ করে রাখে, সেজন্য ৫টি হাই-ভ্যালু এবং অ্যাকশনেবল পোস্ট আইডিয়া ও টিপস জেনারেট করুন।",
    category: "marketing-seo",
    englishPrompt: "Act as an expert content strategist. I want to create a [Platform]-specific post that provides high-value, actionable content for my audience of [Target Audience]. Generate 5 content ideas that are so useful people would want to save them for future reference. Focus on tips, tools, or frameworks that solve real problems. Keep the tone [Tone], and make each idea easy to execute.",
    placeholders: [
      {
        key: "[Platform]",
        labelBangla: "সোশ্যাল মিডিয়া প্ল্যাটফর্ম",
        labelEnglish: "Platform",
        placeholderText: "যেমন: Facebook, Instagram, LinkedIn",
        defaultValue: "Instagram"
      },
      {
        key: "[Target Audience]",
        labelBangla: "টার্গেট অডিয়েন্স (কারা দেখবে)",
        labelEnglish: "Target Audience",
        placeholderText: "যেমন: small business owners, web developers",
        defaultValue: "young entrepreneurs"
      },
      {
        key: "[Tone]",
        labelBangla: "লেখার টোন বা ভঙ্গি",
        labelEnglish: "Tone",
        placeholderText: "যেমন: friendly, authoritative, educational",
        defaultValue: "educational and encouraging"
      }
    ],
    quickTipsBangla: [
      "সেভ বাড়ানোর জন্য চেকলিস্ট, রিসোর্স বা স্টেপ-বাই-স্টেপ গাইড জাতীয় কনটেন্ট বেশি কার্যকরী।"
    ]
  },
  {
    id: 110,
    title: "Scroll-Stopping Hooks",
    shortTitleBangla: "১১০। স্ক্রল-স্টপিং হুকস (ভিডিও ও পোস্টের ভিউ বাড়াতে)",
    shortTitleEnglish: "Scroll-Stopping Hooks",
    description: "ভিডিও বা রিলস এর প্রথম ৩ সেকেন্ডে মানুষের মনোযোগ আকর্ষণ করার জন্য ১০টি শক্তিশালী নন-ক্লিকবেইট হুক।",
    category: "marketing-seo",
    englishPrompt: "You’re a viral content writer. I’m creating content about [Topic], and I need 10 scroll-stopping hooks for a [Content Type] on [Platform]. The first 3 seconds must grab attention using curiosity, tension, or value. The hooks should be clear, not clickbait, and avoid generic phrases. The audience is [Target Audience].",
    placeholders: [
      {
        key: "[Topic]",
        labelBangla: "পোস্ট বা ভিডিওর বিষয়বস্তু",
        labelEnglish: "Topic",
        placeholderText: "যেমন: weight loss tips, coding in Python",
        defaultValue: "digital marketing growth hacks"
      },
      {
        key: "[Content Type]",
        labelBangla: "কনটেন্টের ধরন",
        labelEnglish: "Content Type",
        placeholderText: "যেমন: video, reel, post, carousels",
        defaultValue: "video"
      },
      {
        key: "[Platform]",
        labelBangla: "প্ল্যাটফর্ম",
        labelEnglish: "Platform",
        placeholderText: "যেমন: TikTok, YouTube Shorts, LinkedIn",
        defaultValue: "TikTok"
      },
      {
        key: "[Target Audience]",
        labelBangla: "টার্গেট গ্রুপ",
        labelEnglish: "Target Group",
        placeholderText: "যেমন: busy moms, college students",
        defaultValue: "college students"
      }
    ],
    quickTipsBangla: [
      "হুকগুলোতে কৌতূহল এবং ভ্যালুর চমৎকার ভারসাম্য রাখুন যাতে অডিয়েন্স পুরো ভিডিওটি শেষ পর্যন্ত দেখে।"
    ]
  },
  {
    id: 111,
    title: "Relatable High-Like Content",
    shortTitleBangla: "১১১। এনগেজমেন্ট ও লাইক বুস্টার (কানেক্টেড পোস্ট)",
    shortTitleEnglish: "Relatable High-Like Content",
    description: "অডিয়েন্সের সাথে ইমপ্যাথি এবং ইমিডিয়েট কানেকশন তৈরি করতে ৫টি এমন পোস্ট আইডিয়া যা পড়ে তারা লাইক দিতে বাধ্য হবে।",
    category: "marketing-seo",
    englishPrompt: "Act as a social media strategist. Analyze the type of content that would feel most relevant to [Target Audience]. Give me 5 content ideas that speak directly to their daily challenges or current trends. Prioritize empathy and immediacy—what would make them say, 'this is exactly what I needed today'?",
    placeholders: [
      {
        key: "[Target Audience]",
        labelBangla: "টার্গেট অডিয়েন্স",
        labelEnglish: "Target Audience",
        placeholderText: "যেমন: freelance designers, corporate employees",
        defaultValue: "freelance designers"
      }
    ],
    quickTipsBangla: [
      "লাইক মূলত রিলেটেবিলিটি বা সহমর্মিতা থেকে আসে। ব্যবহারকারীর দৈনন্দিন জীবনের আসল চ্যালেঞ্জ নিয়ে কথা বলুন।"
    ]
  },
  {
    id: 112,
    title: "Shareable Relatable Ideas",
    shortTitleBangla: "১১২। শেয়ার বৃদ্ধিকারী আইডিয়া (Relatability Expert)",
    shortTitleEnglish: "Shareable Relatable Ideas",
    description: "মানুষ যাতে নিজ উদ্যোগে আপনার পোস্ট শেয়ার করে, এমন ৫টি আবেগীয়, সর্বজনীন সত্য বা হাস্যকর অভিজ্ঞতা-নির্ভর আইডিয়া জেনারেট করুন।",
    category: "marketing-seo",
    englishPrompt: "You’re a relatability expert. Help me create content around [Topic] that people feel compelled to share because it reflects their own experience. Generate 5 post ideas that include strong emotional cues, universal truths, or day-to-day frustrations that my audience [Target Audience] will connect with instantly.",
    placeholders: [
      {
        key: "[Topic]",
        labelBangla: "কনটেন্টের টপিক বা বিষয়",
        labelEnglish: "Topic",
        placeholderText: "যেমন: working from home, learning Javascript",
        defaultValue: "working from home"
      },
      {
        key: "[Target Audience]",
        labelBangla: "টার্গেট অডিয়েন্স",
        labelEnglish: "Target Audience",
        placeholderText: "যেমন: remote workers, tech enthusiasts",
        defaultValue: "remote workers"
      }
    ],
    quickTipsBangla: [
      "মানুষ মূলত এমন কিছু শেয়ার করে যা তাদের নিজস্ব ব্যক্তিসত্তা বা মতামতকে রিপ্রেজেন্ট করে।"
    ]
  },
  {
    id: 113,
    title: "High-Conversation Comment Prompts",
    shortTitleBangla: "১১৩। কমেন্ট ও আলোচনা জেনারেটর (Conversation Starter)",
    shortTitleEnglish: "High-Conversation Comment Prompts",
    description: "পোস্টের নিচে প্রাণবন্ত আলোচনা এবং অডিয়েন্সের মন্তব্য পেতে ৫টি দারুণ পোস্ট আইডিয়া ও ওপেন-এন্ডেড প্রশ্ন তৈরি করুন।",
    category: "marketing-seo",
    englishPrompt: "You’re a high-engagement content coach. I need 5 post ideas for [Platform] that naturally invite conversation and comments. The content should be on [Topic], and each post must include an open-ended question or a prompt that makes people want to share their thoughts. Avoid vague questions and focus on real opinions, experiences, or debates.",
    placeholders: [
      {
        key: "[Platform]",
        labelBangla: "সোশ্যাল প্ল্যাটফর্ম",
        labelEnglish: "Platform",
        placeholderText: "যেমন: Facebook group, Instagram post, LinkedIn thread",
        defaultValue: "LinkedIn"
      },
      {
        key: "[Topic]",
        labelBangla: "কনটেন্ট টপিক",
        labelEnglish: "Topic",
        placeholderText: "যেমন: Remote vs Office work, AI in design",
        defaultValue: "AI in design"
      }
    ],
    quickTipsBangla: [
      "সহজ এবং বিতর্কহীন কিন্তু নিজস্ব মতামত প্রকাশের সুযোগ থাকে এমন প্রশ্নে মানুষ দ্রুত মন্তব্য করে।"
    ]
  },
  {
    id: 114,
    title: "Profile Bio & Follower Optimization",
    shortTitleBangla: "১১৪। প্রোফাইল অপটিমাইজেশন ও ফলোয়ার গ্রোথ গাইড",
    shortTitleEnglish: "Profile Bio & Follower Optimization",
    description: "প্রোফাইলে আগত ভিজিটরদের সরাসরি বিশ্বস্ত ফলোয়ারে রূপান্তর করতে বায়ো, ডিপি ও পিন করা পোস্ট অপটিমাইজ করুন।",
    category: "marketing-seo",
    englishPrompt: "You are a top-tier brand strategist. I want to optimize my [Platform] profile to attract and convert profile visitors into followers. My niche is [Niche], and my audience is [Audience Details]. Suggest improvements for my bio, profile picture, highlight covers, and pinned content. The goal is instant clarity, credibility, and connection.",
    placeholders: [
      {
        key: "[Platform]",
        labelBangla: "সোশ্যাল প্ল্যাটফর্ম",
        labelEnglish: "Platform",
        placeholderText: "যেমন: Instagram, TikTok, LinkedIn, Twitter",
        defaultValue: "LinkedIn"
      },
      {
        key: "[Niche]",
        labelBangla: "আপনার নিশ বা পেশা",
        labelEnglish: "Niche",
        placeholderText: "যেমন: personal finance, photography, SaaS founder",
        defaultValue: "personal finance advice"
      },
      {
        key: "[Audience Details]",
        labelBangla: "টার্গেট অডিয়েন্স বিবরণ",
        labelEnglish: "Audience Details",
        placeholderText: "যেমন: young graduates looking for investing tips",
        defaultValue: "young graduates looking for investing tips"
      }
    ],
    quickTipsBangla: [
      "একটি পরিষ্কার ডেসক্রিপশন এবং স্পষ্ট ভ্যালু প্রোপোজিশন নতুন মেম্বার বা ফলোয়ার আকর্ষণ করার চাবিকাঠি।"
    ]
  }
];
