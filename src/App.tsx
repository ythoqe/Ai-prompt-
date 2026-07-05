/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { PromptItem, CategoryInfo } from "./types";
import { promptsData, categories } from "./data";
import PromptCard from "./components/PromptCard";
import PromptModal from "./components/PromptModal";
import CategoryFilter from "./components/CategoryFilter";
import AddCustomPrompt from "./components/AddCustomPrompt";
import SubscriptionModal from "./components/SubscriptionModal";
import Dashboards from "./components/Dashboards";
import AuthScreen from "./components/AuthScreen";
import SuspensionScreen from "./components/SuspensionScreen";
import UserProfile from "./components/UserProfile";
import { CATEGORY_TYPES } from "./resourceUtils";
import { auth } from "./firebase";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import {
  fetchUserData,
  saveUserData,
  syncFavorites,
  syncSubscriptionTier,
  syncCustomPrompts,
  syncAccessedPromptIds,
  isSuspiciousSignup,
  isAdminEmail,
  setMockActiveUser,
  getMockActiveUser
} from "./dbService";
import {
  Search,
  Heart,
  Sparkles,
  User as UserIcon,
  Info,
  Brain,
  ShieldCheck,
  Lightbulb,
  MessageSquareCode,
  RotateCcw,
  CheckCircle2,
  Trash2,
  Languages,
  FileSpreadsheet,
  TrendingUp,
  Globe,
  FileText,
  Palette,
  Image as ImageIcon,
  Link2,
  Crown,
  Lock,
  CloudLightning,
  LayoutDashboard,
  LogOut
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [prompts, setPrompts] = useState<PromptItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState<PromptItem | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [subscriptionTier, setSubscriptionTier] = useState<string>("Free");
  const [accessedPromptIds, setAccessedPromptIds] = useState<number[]>([]);
  const [isSubscriptionOpen, setIsSubscriptionOpen] = useState(false);
  const [itemTypeFilter, setItemTypeFilter] = useState<"all" | "prompt" | "info" | "links">("all");
  const [dbSyncStatus, setDbSyncStatus] = useState<"connecting" | "synced" | "error">("connecting");
  const [currentView, setCurrentView] = useState<"library" | "dashboard" | "profile">("library");
  const [refreshDashboardTrigger, setRefreshDashboardTrigger] = useState(0);

  // Authentication & Suspension States
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [isSuspended, setIsSuspended] = useState(false);
  const [suspensionReason, setSuspensionReason] = useState("");

  // Listen to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setIsSuspended(false);
        setSuspensionReason("");

        // 1. Check for temporary emails or automated signup attempts
        const detection = isSuspiciousSignup(currentUser.email || "");
        if (detection.suspicious) {
          setIsSuspended(true);
          setSuspensionReason(detection.reason);
          setIsAuthLoading(false);
          setDbSyncStatus("error");
          return;
        }

        // 2. Load Local Storage for instant UI response while cloud is syncing
        const savedFavorites = localStorage.getItem("prompt_favorites");
        let localFavorites: number[] = [];
        if (savedFavorites) {
          try {
            localFavorites = JSON.parse(savedFavorites);
            setFavorites(localFavorites);
          } catch (e) {
            console.error("Failed to parse favorites", e);
          }
        }

        const savedCustom = localStorage.getItem("prompt_custom_items");
        let localCustomItems: PromptItem[] = [];
        if (savedCustom) {
          try {
            localCustomItems = JSON.parse(savedCustom);
          } catch (e) {
            console.error("Failed to parse custom prompts", e);
          }
        }

        const savedTier = localStorage.getItem("prompt_subscription_tier");
        let localTier = "Free";
        if (savedTier) {
          localTier = savedTier;
          setSubscriptionTier(localTier);
        }

        const savedAccessed = localStorage.getItem("prompt_accessed_ids");
        let localAccessed: number[] = [];
        if (savedAccessed) {
          try {
            localAccessed = JSON.parse(savedAccessed);
            setAccessedPromptIds(localAccessed);
          } catch (e) {
            console.error("Failed to parse accessed IDs", e);
          }
        }

        setPrompts([...promptsData, ...localCustomItems]);

        // 3. Synchronize with Cloud Firestore
        try {
          setDbSyncStatus("connecting");
          const cloudData = await fetchUserData();

          if (cloudData) {
            // Check if user is suspended in Firestore document
            if (cloudData.isSuspended) {
              setIsSuspended(true);
              setSuspensionReason(cloudData.suspensionReason || "unauthorized_activity_detected");
              setIsAuthLoading(false);
              setDbSyncStatus("error");
              return;
            }

            // Sync Favorites: Merge or prefer Cloud data
            if (cloudData.favorites) {
              setFavorites(cloudData.favorites);
              localStorage.setItem("prompt_favorites", JSON.stringify(cloudData.favorites));
            }
            // Sync Subscription Tier
            if (cloudData.subscriptionTier) {
              setSubscriptionTier(cloudData.subscriptionTier);
              localStorage.setItem("prompt_subscription_tier", cloudData.subscriptionTier);
            }
            // Sync Accessed Prompt IDs
            if (cloudData.accessedPromptIds) {
              setAccessedPromptIds(cloudData.accessedPromptIds);
              localStorage.setItem("prompt_accessed_ids", JSON.stringify(cloudData.accessedPromptIds));
            }
            // Sync Custom Prompts
            if (cloudData.customPrompts) {
              localStorage.setItem("prompt_custom_items", JSON.stringify(cloudData.customPrompts));
              setPrompts([...promptsData, ...cloudData.customPrompts]);
            }
            setDbSyncStatus("synced");
          } else {
            // Create user document in firestore
            await saveUserData({
              subscriptionTier: localTier,
              favorites: localFavorites,
              customPrompts: localCustomItems,
              accessedPromptIds: localAccessed,
              email: currentUser.email || "",
              displayName: currentUser.displayName || "User",
              photoURL: currentUser.photoURL || "",
              isSuspended: false,
              suspensionReason: ""
            });
            setDbSyncStatus("synced");
          }
        } catch (err) {
          console.error("Failed to sync with cloud", err);
          setDbSyncStatus("error");
        }
      } else {
        // No Firebase user, check if we have a mock/demo user active
        const mockUser = getMockActiveUser();
        if (mockUser) {
          setUser(mockUser as any);
          setIsSuspended(false);
          setSuspensionReason("");

          // Load local storage states for the mock user
          const savedFavorites = localStorage.getItem("prompt_favorites");
          let localFavorites: number[] = [];
          if (savedFavorites) {
            try {
              localFavorites = JSON.parse(savedFavorites);
              setFavorites(localFavorites);
            } catch (e) {}
          }

          const savedCustom = localStorage.getItem("prompt_custom_items");
          let localCustomItems: PromptItem[] = [];
          if (savedCustom) {
            try {
              localCustomItems = JSON.parse(savedCustom);
            } catch (e) {}
          }

          const savedTier = localStorage.getItem("prompt_subscription_tier");
          if (savedTier) {
            setSubscriptionTier(savedTier);
          } else {
            setSubscriptionTier("Free");
          }

          const savedAccessed = localStorage.getItem("prompt_accessed_ids");
          if (savedAccessed) {
            try {
              setAccessedPromptIds(JSON.parse(savedAccessed));
            } catch (e) {}
          }

          setPrompts([...promptsData, ...localCustomItems]);
          setDbSyncStatus("synced");
        } else {
          // User logged out
          setUser(null);
          setIsSuspended(false);
          setSuspensionReason("");
          setFavorites([]);
          setSubscriptionTier("Free");
          setAccessedPromptIds([]);
          setPrompts(promptsData);
          setDbSyncStatus("connecting");
        }
      }
      setIsAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Handle successful login/signup bypass and fallbacks
  const handleAuthSuccess = () => {
    const mockUser = getMockActiveUser();
    if (mockUser) {
      setUser(mockUser as any);
      setIsSuspended(false);
      setSuspensionReason("");

      // Load local storage states for the mock user
      const savedFavorites = localStorage.getItem("prompt_favorites");
      let localFavorites: number[] = [];
      if (savedFavorites) {
        try {
          localFavorites = JSON.parse(savedFavorites);
          setFavorites(localFavorites);
        } catch (e) {}
      }

      const savedCustom = localStorage.getItem("prompt_custom_items");
      let localCustomItems: PromptItem[] = [];
      if (savedCustom) {
        try {
          localCustomItems = JSON.parse(savedCustom);
        } catch (e) {}
      }

      const savedTier = localStorage.getItem("prompt_subscription_tier");
      if (savedTier) {
        setSubscriptionTier(savedTier);
      } else {
        setSubscriptionTier("Free");
      }

      const savedAccessed = localStorage.getItem("prompt_accessed_ids");
      if (savedAccessed) {
        try {
          setAccessedPromptIds(JSON.parse(savedAccessed));
        } catch (e) {}
      }

      setPrompts([...promptsData, ...localCustomItems]);
      setDbSyncStatus("synced");
    } else if (auth.currentUser) {
      setUser(auth.currentUser);
    }
  };

  // Update favorites in localStorage & sync to Firestore
  const handleToggleFavorite = (id: number) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id];
      localStorage.setItem("prompt_favorites", JSON.stringify(next));
      
      // Sync with Firestore asynchronously
      syncFavorites(next).then((success) => {
        if (!success) setDbSyncStatus("error");
        else setDbSyncStatus("synced");
      });

      return next;
    });
  };

  // Register access of a content
  const handleAccessPrompt = (id: number) => {
    if (subscriptionTier === "Free" && !accessedPromptIds.includes(id)) {
      if (accessedPromptIds.length < 5) {
        setAccessedPromptIds((prev) => {
          const next = [...prev, id];
          localStorage.setItem("prompt_accessed_ids", JSON.stringify(next));
          
          syncAccessedPromptIds(next).then((success) => {
            if (!success) setDbSyncStatus("error");
            else setDbSyncStatus("synced");
          });

          return next;
        });
      }
    }
  };

  // Add custom prompt
  const handleAddCustomPrompt = (newPrompt: PromptItem) => {
    const updatedPrompts = [...prompts, newPrompt];
    setPrompts(updatedPrompts);

    // Save custom list
    const savedCustom = localStorage.getItem("prompt_custom_items");
    let customItems: PromptItem[] = [];
    if (savedCustom) {
      try {
        customItems = JSON.parse(savedCustom);
      } catch (e) {}
    }
    customItems.push(newPrompt);
    localStorage.setItem("prompt_custom_items", JSON.stringify(customItems));

    // Sync with Firestore asynchronously
    syncCustomPrompts(customItems).then((success) => {
      if (!success) setDbSyncStatus("error");
      else setDbSyncStatus("synced");
    });
  };

  // Reset custom data & favorites
  const handleResetData = () => {
    if (window.confirm("Are you sure you want to delete all custom prompts, clear your favorites, and reset free trial history?")) {
      localStorage.removeItem("prompt_favorites");
      localStorage.removeItem("prompt_custom_items");
      localStorage.removeItem("prompt_accessed_ids");
      setFavorites([]);
      setAccessedPromptIds([]);
      setPrompts(promptsData);
      setSelectedCategory(null);
      setSearchQuery("");
      setShowFavoritesOnly(false);

      // Sync Reset state to Firestore
      saveUserData({
        favorites: [],
        customPrompts: [],
        accessedPromptIds: [],
      }).then((success) => {
        if (!success) setDbSyncStatus("error");
        else setDbSyncStatus("synced");
      });
    }
  };

  // Delete specific custom prompt
  const handleDeleteCustomPrompt = (id: number) => {
    if (window.confirm("Are you sure you want to delete this custom prompt?")) {
      const updatedPrompts = prompts.filter((p) => p.id !== id);
      setPrompts(updatedPrompts);

      const savedCustom = localStorage.getItem("prompt_custom_items");
      if (savedCustom) {
        try {
          const customItems: PromptItem[] = JSON.parse(savedCustom);
          const filtered = customItems.filter((p) => p.id !== id);
          localStorage.setItem("prompt_custom_items", JSON.stringify(filtered));

          // Sync filtered list to Firestore
          syncCustomPrompts(filtered).then((success) => {
            if (!success) setDbSyncStatus("error");
            else setDbSyncStatus("synced");
          });
        } catch (e) {}
      }
    }
  };

  // Filter prompts based on search, category and favorites
  const getFilteredPrompts = () => {
    return prompts.filter((prompt) => {
      // 1. Category Filter
      if (selectedCategory && prompt.category !== selectedCategory) {
        return false;
      }

      // 2. Favorites Filter
      if (showFavoritesOnly && !favorites.includes(prompt.id)) {
        return false;
      }

      // New: 3. Item Type Filter (Prompts vs Resources)
      const type = CATEGORY_TYPES[prompt.category] || "prompt";
      if (itemTypeFilter !== "all" && type !== itemTypeFilter) {
        return false;
      }

      // 4. Search Query Filter
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const matchesTitle = prompt.title.toLowerCase().includes(query);
        const matchesDesc = prompt.description.toLowerCase().includes(query);
        const matchesShortBangla = prompt.shortTitleBangla.toLowerCase().includes(query);
        const matchesShortEnglish = prompt.shortTitleEnglish.toLowerCase().includes(query);
        const matchesBody = prompt.englishPrompt.toLowerCase().includes(query);

        return matchesTitle || matchesDesc || matchesShortBangla || matchesShortEnglish || matchesBody;
      }

      return true;
    });
  };

  const filteredPrompts = getFilteredPrompts();

  // Get icons for category headers
  const getCategoryIcon = (catId: string) => {
    const className = "w-6 h-6 text-indigo-600 shrink-0";
    switch (catId) {
      case "fundamental-logic":
        return <Brain className={className} />;
      case "decision-risk":
        return <ShieldCheck className={className} />;
      case "problem-innovation":
        return <Lightbulb className={className} />;
      case "debate-perspectives":
        return <MessageSquareCode className={className} />;
      case "critical-life":
        return <Brain className={className} />;
      case "english-learning":
        return <Languages className={className} />;
      case "excel-mastery":
        return <FileSpreadsheet className={className} />;
      case "home-income":
        return <TrendingUp className={className} />;
      case "marketing-seo":
        return <Globe className={className} />;
      case "tools-resume":
        return <FileText className={className} />;
      case "text-optimization":
        return <FileText className={className} />;
      case "canva-digital-products":
        return <Palette className={className} />;
      case "image-generation":
        return <ImageIcon className={className} />;
      case "social-media-growth":
        return <TrendingUp className={className} />;
      case "free-resources":
        return <Link2 className={className} />;
      case "market-research":
        return <TrendingUp className={className} />;
      case "ai-alternatives":
        return <Palette className={className} />;
      case "life-fitness":
        return <Brain className={className} />;
      case "grok-hustle":
        return <TrendingUp className={className} />;
      case "facebook-viral":
        return <TrendingUp className={className} />;
      case "alex-hormozi":
        return <Brain className={className} />;
      case "ai-seo-tools":
        return <Link2 className={className} />;
      case "ai-tools-list":
        return <Link2 className={className} />;
      default:
        return <Sparkles className={className} />;
    }
  };

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
        <div className="flex flex-col items-center gap-4 text-center">
          <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-sm font-medium text-slate-600">Securing data sync... Please wait</p>
        </div>
      </div>
    );
  }

  if (isSuspended) {
    return (
      <SuspensionScreen
        reason={suspensionReason}
        userEmail={user?.email || undefined}
        onLogout={() => {
          setUser(null);
          setIsSuspended(false);
          setSuspensionReason("");
        }}
      />
    );
  }

  if (!user) {
    return (
      <AuthScreen
        onAuthSuccess={handleAuthSuccess}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col antialiased font-sans">
      {/* Header Navigation */}
      <header className="flex flex-col sm:flex-row items-center justify-between px-6 py-4 bg-white border-b border-slate-200 gap-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded flex items-center justify-center text-white font-bold text-xl select-none">
            Σ
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
              <h1 className="text-xl font-bold tracking-tight text-slate-900">Critical Thinking Hub</h1>
              <div className={`px-1.5 py-0.5 rounded text-[8px] font-mono font-bold uppercase tracking-wider ${
                dbSyncStatus === "synced"
                  ? "bg-emerald-50 text-emerald-600 border border-emerald-100"
                  : dbSyncStatus === "connecting"
                    ? "bg-amber-50 text-amber-600 border border-amber-100 animate-pulse"
                    : "bg-rose-50 text-rose-600 border border-rose-100"
              }`}>
                {dbSyncStatus === "synced" ? "Cloud Synced ✓" : dbSyncStatus === "connecting" ? "Syncing..." : "Offline"}
              </div>
            </div>
            <p className="text-[10px] font-mono text-slate-400 tracking-wider">CRITICAL THINKING HUB • {user?.email || "anonymous"}</p>
          </div>
        </div>

        {/* Decorative Theme Tabs / Quick filters */}
        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-medium text-slate-500">
          <button
            onClick={() => {
              setCurrentView("library");
              setSelectedCategory(null);
              setShowFavoritesOnly(false);
            }}
            className={`transition-colors py-1 cursor-pointer ${
              currentView === "library" && !showFavoritesOnly
                ? "text-indigo-600 border-b-2 border-indigo-600 font-bold"
                : "hover:text-indigo-600"
            }`}
          >
            Prompt Library ({prompts.length})
          </button>
          <button
            onClick={() => {
              setCurrentView("dashboard");
            }}
            className={`transition-colors py-1 flex items-center gap-1.5 cursor-pointer ${
              currentView === "dashboard"
                ? "text-indigo-600 border-b-2 border-indigo-600 font-bold"
                : "hover:text-indigo-600"
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            Dashboard & Admin
          </button>
          <button
            onClick={() => {
              setCurrentView("profile");
            }}
            className={`transition-colors py-1 flex items-center gap-1.5 cursor-pointer ${
              currentView === "profile"
                ? "text-indigo-600 border-b-2 border-indigo-600 font-bold"
                : "hover:text-indigo-600"
            }`}
          >
            <UserIcon className="w-3.5 h-3.5" />
            User Profile
          </button>
          <button
            onClick={() => {
              setCurrentView("library");
              setShowFavoritesOnly(true);
            }}
            className={`transition-colors py-1 flex items-center gap-1 cursor-pointer ${
              currentView === "library" && showFavoritesOnly
                ? "text-indigo-600 border-b-2 border-indigo-600 font-bold"
                : "hover:text-indigo-600"
            }`}
          >
            <Heart className={`w-3 h-3 ${showFavoritesOnly ? "fill-rose-500 text-rose-500" : ""}`} />
            Favorites ({favorites.length})
          </button>
          <span className="hidden sm:inline text-slate-200">|</span>
          <span className="hidden sm:inline text-slate-400 font-mono text-xs">AI COGNITIVE FRAMEWORK</span>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Subscription Button */}
          {subscriptionTier === "Free" ? (
            <button
              onClick={() => setIsSubscriptionOpen(true)}
              className="px-4 py-2 bg-gradient-to-r from-amber-500 to-indigo-600 hover:from-amber-600 hover:to-indigo-700 text-white rounded-md text-xs font-bold tracking-wider transition-all flex items-center gap-1.5 shadow-md shadow-indigo-600/10 active:scale-95 cursor-pointer"
            >
              <Crown className="w-3.5 h-3.5 text-amber-200 animate-pulse" />
              Upgrade Now
            </button>
          ) : (
            <button
              onClick={() => setIsSubscriptionOpen(true)}
              className={`px-4 py-2 rounded-md text-xs font-extrabold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer text-white shadow-xs ${
                subscriptionTier === "Executive Plan"
                  ? "bg-gradient-to-r from-fuchsia-600 to-indigo-600 hover:brightness-110"
                  : "bg-gradient-to-r from-amber-500 to-rose-500 hover:brightness-110"
              }`}
              title="Change Membership Settings"
            >
              <Crown className="w-3.5 h-3.5 text-yellow-200 animate-bounce" />
              {subscriptionTier === "Executive Plan" ? "EXECUTIVE VIP" : "PRO MEMBER"}
            </button>
          )}

          <button
            onClick={handleResetData}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md text-xs font-semibold tracking-wider transition-all cursor-pointer shadow-xs active:scale-95"
            title="Reset All Custom Data & Favorites"
          >
            Reset App
          </button>

          <button
            onClick={async () => {
              if (window.confirm("Are you sure you want to log out?")) {
                try {
                  setMockActiveUser(null);
                  await signOut(auth);
                  // Manually clear user state to trigger AuthScreen view
                  setUser(null);
                  setIsSuspended(false);
                  setSuspensionReason("");
                  setFavorites([]);
                  setSubscriptionTier("Free");
                  setAccessedPromptIds([]);
                  setPrompts(promptsData);
                  setDbSyncStatus("connecting");
                } catch (e) {
                  console.error("Sign out failed", e);
                }
              }
            }}
            className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-md text-xs font-bold tracking-wider transition-all cursor-pointer flex items-center gap-1.5 shadow-xs active:scale-95"
            title="Log Out"
          >
            <LogOut className="w-3.5 h-3.5" />
            Logout
          </button>
        </div>
      </header>

      {/* Metered trial limit tracking banner */}
      {subscriptionTier === "Free" && (
        <div className="bg-gradient-to-r from-indigo-50 via-purple-50 to-amber-50 border-b border-indigo-100 px-6 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs shrink-0">
          <div className="flex items-center gap-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span className="font-medium text-slate-700">
              You are currently using a <strong>Free Trial</strong>. You can unlock any 5 premium secret prompts for free.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
            <div className="flex items-center gap-2">
              <span className="text-slate-500">Free Limit Used:</span>
              <div className="bg-slate-200 rounded-full h-2 w-28 overflow-hidden inline-block relative">
                <div 
                  className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${(accessedPromptIds.length / 5) * 100}%` }}
                />
              </div>
              <span className="font-bold text-slate-800 font-mono">{accessedPromptIds.length} / 5</span>
            </div>
            {accessedPromptIds.length >= 5 ? (
              <button 
                onClick={() => setIsSubscriptionOpen(true)}
                className="px-3 py-1 bg-amber-500 hover:bg-amber-600 text-white font-extrabold rounded text-[10px] transition-all cursor-pointer animate-pulse"
              >
                Unlock Unlimited
              </button>
            ) : (
              <span className="text-[10px] text-indigo-600 bg-indigo-100 px-1.5 py-0.5 rounded font-bold">
                {5 - accessedPromptIds.length} left
              </span>
            )}
          </div>
        </div>
      )}

      {/* Main Content Area in Geometric Balance Layout */}
      {currentView === "library" ? (
        <main className="flex-1 grid grid-cols-12 gap-0">
        {/* Sidebar Navigation */}
        <aside className="col-span-12 lg:col-span-3 border-b lg:border-b-0 lg:border-r border-slate-200 bg-white p-6 overflow-y-auto space-y-8">
          {/* Categories list section */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Categories</h2>
            <ul className="space-y-1.5">
              <li
                onClick={() => {
                  setSelectedCategory(null);
                  setShowFavoritesOnly(false);
                }}
                className={`p-2.5 rounded-md text-sm font-medium border-l-4 cursor-pointer transition-all ${
                  selectedCategory === null && !showFavoritesOnly
                    ? "bg-indigo-50 text-indigo-700 border-indigo-600 italic font-bold"
                    : "text-slate-600 hover:bg-slate-50 border-l-transparent"
                }`}
              >
                0. All Prompts
              </li>
              {categories.map((cat, idx) => {
                const isSelected = selectedCategory === cat.id && !showFavoritesOnly;
                return (
                  <li
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setShowFavoritesOnly(false);
                    }}
                    className={`p-2.5 rounded-md text-sm font-medium border-l-4 cursor-pointer transition-all ${
                      isSelected
                        ? "bg-indigo-50 text-indigo-700 border-indigo-600 italic font-bold"
                        : "text-slate-600 hover:bg-slate-50 border-l-transparent"
                    }`}
                  >
                    {idx + 1}. {cat.titleEnglish}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Quick Stats / Recent Prompts panel */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
              {showFavoritesOnly ? "Saved Prompts" : "Popular Prompts"}
            </h2>
            <div className="space-y-3">
              {prompts
                .filter((p) => (showFavoritesOnly ? favorites.includes(p.id) : true))
                .slice(0, 4)
                .map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setSelectedPrompt(p)}
                    className="p-3 border border-slate-100 hover:border-indigo-100 rounded-lg bg-slate-50/50 cursor-pointer transition-all hover:bg-white"
                  >
                    <p className="text-xs font-bold text-slate-800 line-clamp-1">
                      {p.shortTitleEnglish || p.title}
                    </p>
                    <p className="text-[10px] text-slate-500 line-clamp-1 italic">
                      {p.shortTitleEnglish || p.title}
                    </p>
                  </div>
                ))}
              {showFavoritesOnly && favorites.length === 0 && (
                <p className="text-xs text-slate-400 italic">No saved prompts yet. Click the heart icon on any prompt card to save it.</p>
              )}
            </div>
          </div>

          {/* Subscription Panel */}
          <div className={`p-4 rounded-xl border space-y-3 transition-all ${
            subscriptionTier === "Free"
              ? "bg-amber-50/40 border-amber-100"
              : subscriptionTier === "Executive Plan"
                ? "bg-indigo-50/40 border-indigo-100"
                : "bg-emerald-50/40 border-emerald-100"
          }`}>
            <h3 className="text-xs font-bold text-slate-850 flex items-center gap-1.5">
              <Crown className={`w-4 h-4 ${subscriptionTier === "Free" ? "text-amber-500" : "text-indigo-600 animate-pulse"}`} />
              মেম্বারশিপ: <span className="font-extrabold uppercase font-mono text-[11px] text-indigo-700">
                {subscriptionTier === "Free" ? "ফ্রি ট্রায়াল" : subscriptionTier === "Executive Plan" ? "EXECUTIVE VIP" : "PRO"}
              </span>
            </h3>
            
            {subscriptionTier === "Free" ? (
              <div className="space-y-2">
                <p className="text-[11px] text-slate-500 leading-normal">
                  আপনার মেম্বারশিপটি বর্তমানে ফ্রি ট্রায়ালে আছে। McKinsey মার্কেট রিসার্চ ও Alex Hormozi অফার প্রম্পটগুলো আনলক করুন।
                </p>
                <button
                  onClick={() => setIsSubscriptionOpen(true)}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold transition-all shadow-xs active:scale-[0.98] text-center block cursor-pointer"
                >
                  প্রো মেম্বারশিপ নিন ⚡
                </button>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-[11px] text-emerald-700 leading-normal flex items-center gap-1 font-semibold">
                  <span>✓</span> {prompts.length}টি সুপার কগনিটিভ প্রম্পট সম্পূর্ণ আনলকড!
                </p>
                <button
                  onClick={() => setIsSubscriptionOpen(true)}
                  className="w-full py-1.5 bg-white border border-slate-200 hover:border-indigo-200 text-slate-700 hover:text-indigo-600 rounded-lg text-[11px] font-bold transition-all text-center block cursor-pointer"
                >
                  পদ্ধতি পরিবর্তন / ক্যানসেল
                </button>
              </div>
            )}
          </div>

          {/* Quick usage info block */}
          <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-2">
            <h3 className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              ব্যবহারের নিয়মাবলি
            </h3>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              ১. যেকোনো একটি কগনিটিভ প্রম্পট নির্বাচন করুন।<br />
              ২. নিজের প্রয়োজন অনুযায়ী প্যারামিটারগুলো কাস্টমাইজ করুন।<br />
              ৩. ইংরেজি কোডটি কপি করে চ্যাটজিপিটি বা জেমিনি উইন্ডোতে পেস্ট করুন।
            </p>
          </div>
        </aside>

        {/* Main Viewport */}
        <section className="col-span-12 lg:col-span-9 p-6 sm:p-8 flex flex-col overflow-y-auto bg-slate-50">
          {/* Hero Banner / Headline Section */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 border border-indigo-100 rounded-full text-indigo-700 text-xs font-semibold mb-3 select-none">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500 animate-pulse" />
              {prompts.length || 120}টি অতি শক্তিশালী প্রম্পট ও কগনিটিভ হাব
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight mb-2 tracking-tight">
              এআই-কে আপনার লাইফ স্ট্র্যাটেজিস্ট, টিউটর ও বিজনেস পার্টনার বানান
            </h2>
            <p className="text-slate-500 text-base sm:text-lg leading-relaxed max-w-3xl">
              সাধারণ চ্যাট ইন্টারঅ্যাকশনকে গভীর বৈজ্ঞানিক বিশ্লেষণ, ভাষা শিক্ষা, এক্সেল মাস্টারি, মার্কেটিং, এসইও এবং ক্যারিয়ার রূপান্তরে ব্যবহার করতে এই পরীক্ষিত ও শক্তিশালী প্রম্পটগুলো কাস্টমাইজ করুন।
            </p>
          </div>

          {/* Search Toolbar */}
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs flex flex-col md:flex-row gap-4 items-center justify-between mb-8 shrink-0">
            {/* Search Box */}
            <div className="w-full md:max-w-md relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                id="search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="প্রম্পটের নাম বা বিষয় লিখে ফিল্টার করুন..."
                className="w-full pl-9 pr-4 py-2.5 text-sm rounded-lg border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none transition-all bg-slate-50/50 focus:bg-white"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 hover:text-slate-600"
                >
                  মুছুন
                </button>
              )}
            </div>

            {/* Live Filter Indicator */}
            <div className="flex items-center gap-2 text-xs text-slate-400 font-mono">
              <span>ACTIVE: </span>
              <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-600 font-semibold uppercase">
                {showFavoritesOnly ? "FAVORITES" : selectedCategory ? selectedCategory : "ALL PROMPTS"}
              </span>
              <span>• FOUND: {filteredPrompts.length}</span>
            </div>
          </div>

          {/* Item Type Segment Switcher (Prevents mix-ups!) */}
          <div className="flex border-b border-slate-200 mb-8 gap-1.5 sm:gap-6 flex-wrap">
            <button
              onClick={() => setItemTypeFilter("all")}
              className={`pb-3 text-sm font-bold transition-all relative cursor-pointer px-1.5 sm:px-3 ${
                itemTypeFilter === "all"
                  ? "text-indigo-600 font-extrabold"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <span>সব আইটেম ({prompts.length})</span>
              {itemTypeFilter === "all" && (
                <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
              )}
            </button>
            <button
              onClick={() => setItemTypeFilter("prompt")}
              className={`pb-3 text-sm font-bold transition-all relative cursor-pointer px-1.5 sm:px-3 flex items-center gap-1.5 ${
                itemTypeFilter === "prompt"
                  ? "text-indigo-600 font-extrabold"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <span>💬 এআই প্রম্পট হাব ({prompts.filter(p => (CATEGORY_TYPES[p.category] || "prompt") === "prompt").length})</span>
              {itemTypeFilter === "prompt" && (
                <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
              )}
            </button>
            <button
              onClick={() => setItemTypeFilter("info")}
              className={`pb-3 text-sm font-bold transition-all relative cursor-pointer px-1.5 sm:px-3 flex items-center gap-1.5 ${
                itemTypeFilter === "info"
                  ? "text-indigo-600 font-extrabold"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <span>📖 তথ্য ও গাইড হাব ({prompts.filter(p => (CATEGORY_TYPES[p.category] || "prompt") === "info").length})</span>
              {itemTypeFilter === "info" && (
                <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
              )}
            </button>
            <button
              onClick={() => setItemTypeFilter("links")}
              className={`pb-3 text-sm font-bold transition-all relative cursor-pointer px-1.5 sm:px-3 flex items-center gap-1.5 ${
                itemTypeFilter === "links"
                  ? "text-indigo-600 font-extrabold"
                  : "text-slate-400 hover:text-slate-600"
              }`}
            >
              <span>🔗 গুরুত্বপূর্ণ লিংক ও টুলস ({prompts.filter(p => (CATEGORY_TYPES[p.category] || "prompt") === "links").length})</span>
              {itemTypeFilter === "links" && (
                <motion.div layoutId="activeTabUnderline" className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />
              )}
            </button>
          </div>

          {/* Prompts Dynamic Layout list */}
          <div className="space-y-10 flex-1">
            {categories
              .filter((cat) => selectedCategory === null || cat.id === selectedCategory)
              .map((cat) => {
                const catPrompts = filteredPrompts.filter((p) => p.category === cat.id);

                if (catPrompts.length === 0) return null;

                return (
                  <div key={cat.id} id={`category-section-${cat.id}`} className="space-y-5">
                    {/* Category Title Header */}
                    <div className="border-b border-slate-200 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {getCategoryIcon(cat.id)}
                        <div>
                          <h3 className="text-lg font-bold text-slate-800 tracking-tight">
                            {cat.titleBangla}
                          </h3>
                          <p className="text-[10px] text-slate-400 font-mono mt-0.5 uppercase tracking-wider">
                            SECTION CATEGORY: {cat.titleEnglish}
                          </p>
                        </div>
                      </div>
                      <span className="text-[11px] font-medium text-indigo-600 font-mono bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 self-start sm:self-center">
                        {catPrompts.length} Prompts
                      </span>
                    </div>

                    {/* Category Description */}
                    <p className="text-xs text-slate-500 leading-relaxed max-w-4xl italic pl-1">
                      {cat.descriptionBangla}
                    </p>

                    {/* Prompts Grid layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                      {catPrompts.map((prompt) => (
                        <div key={prompt.id} className="relative group/wrapper">
                          {/* Custom Delete Trigger */}
                          {typeof prompt.id === "number" && prompt.id > 1000000000 && (
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteCustomPrompt(prompt.id);
                              }}
                              className="absolute top-10 right-14 z-10 p-1.5 bg-red-50 text-red-500 hover:bg-red-100 rounded-lg opacity-0 group-hover/wrapper:opacity-100 transition-opacity duration-200 shadow-xs"
                              title="এই কাস্টম প্রম্পটটি ডিলিট করুন"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}

                          <PromptCard
                            prompt={prompt}
                            onSelect={(p) => setSelectedPrompt(p)}
                            isFavorite={favorites.includes(prompt.id)}
                            onToggleFavorite={handleToggleFavorite}
                            isPremium={subscriptionTier === "Free"}
                            isLocked={subscriptionTier === "Free" && !accessedPromptIds.includes(prompt.id) && accessedPromptIds.length >= 5}
                            onUnlockClick={() => setIsSubscriptionOpen(true)}
                            onAccess={handleAccessPrompt}
                            isAccessed={accessedPromptIds.includes(prompt.id)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}

            {/* Empty results */}
            {filteredPrompts.length === 0 && (
              <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center max-w-md mx-auto shadow-sm">
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto mb-4 text-slate-400">
                  <Search className="w-5 h-5" />
                </div>
                <h3 className="text-md font-bold text-slate-800 mb-1">কোনো ফলাফল পাওয়া যায়নি</h3>
                <p className="text-xs text-slate-500 leading-normal">
                  আপনার অনুসন্ধান শব্দের সাথে মিলে যায় এমন কোনো প্রম্পট পাওয়া যায়নি। অন্য কিছু দিয়ে চেষ্টা করুন।
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory(null);
                    setShowFavoritesOnly(false);
                  }}
                  className="mt-5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-md text-xs font-bold transition-all shadow-md shadow-indigo-600/10 cursor-pointer"
                >
                  ফিল্টার রিসেট করুন
                </button>
              </div>
            )}
          </div>

          {/* Add custom prompts box */}
          <div className="pt-10 border-t border-slate-200 mt-12">
            <div className="max-w-3xl">
              <AddCustomPrompt onAdd={handleAddCustomPrompt} />
            </div>
          </div>
        </section>
        </main>
      ) : currentView === "profile" ? (
        <main className="flex-1 bg-slate-50 overflow-y-auto">
          <UserProfile
            favoritesCount={favorites.length}
            customPromptsCount={prompts.filter(p => typeof p.id === "number" && p.id > 1000000000).length}
            accessedCount={accessedPromptIds.length}
            subscriptionTier={subscriptionTier}
            onProfileUpdated={(name, photo) => {
              // Handle update callbacks if needed
            }}
          />
        </main>
      ) : (
        <Dashboards
          currentTier={subscriptionTier}
          onTierChanged={(tier) => {
            setSubscriptionTier(tier);
            localStorage.setItem("prompt_subscription_tier", tier);
          }}
          accessedPromptIdsCount={accessedPromptIds.length}
          onNavigateToLibrary={() => setCurrentView("library")}
          refreshTrigger={refreshDashboardTrigger}
          isAdmin={isAdminEmail(user?.email)}
        />
      )}

      {/* Interactive Customize Playground Modal */}
      <PromptModal
        prompt={selectedPrompt}
        onClose={() => setSelectedPrompt(null)}
        onToggleFavorite={handleToggleFavorite}
        isFavorite={selectedPrompt ? favorites.includes(selectedPrompt.id) : false}
      />

      {/* Subscription Checkout Portal Modal */}
      <SubscriptionModal
        isOpen={isSubscriptionOpen}
        onClose={() => setIsSubscriptionOpen(false)}
        onPaymentSubmitted={() => {
          setRefreshDashboardTrigger(prev => prev + 1);
        }}
        onUpgradeSuccess={(tier) => {
          setSubscriptionTier(tier);
          localStorage.setItem("prompt_subscription_tier", tier);
          syncSubscriptionTier(tier).then((success) => {
            if (!success) setDbSyncStatus("error");
            else setDbSyncStatus("synced");
          });
        }}
        currentTier={subscriptionTier}
        accessedCount={accessedPromptIds.length}
      />

      {/* Footer / Status Bar */}
      <footer className="h-8 bg-indigo-600 flex items-center px-6 justify-between text-[10px] text-indigo-100 uppercase tracking-widest shrink-0 font-mono">
        <span className="truncate">Critical Thinking Framework v1.0</span>
        <span className="hidden sm:inline">&copy; ২০২৬ ক্রিটিক্যাল থিংকিং প্রম্পট হাব</span>
        <div className="flex gap-4">
          <span>Status: Ready</span>
          <span className="hidden xs:inline">Connection: Optimized</span>
        </div>
      </footer>
    </div>
  );
}
