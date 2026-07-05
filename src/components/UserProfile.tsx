import React, { useState, useEffect } from "react";
import { fetchUserData, saveUserData, UserData, getCurrentUserEmail, isAdminEmail } from "../dbService";
import { auth } from "../firebase";
import { 
  User, 
  Mail, 
  Briefcase, 
  Building2, 
  Phone, 
  FileText, 
  Linkedin, 
  Facebook, 
  CheckCircle2, 
  CloudLightning, 
  ShieldCheck, 
  Award, 
  Sparkles, 
  Save, 
  RefreshCw, 
  HelpCircle, 
  Heart, 
  Image as ImageIcon,
  Check
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface UserProfileProps {
  favoritesCount: number;
  customPromptsCount: number;
  accessedCount: number;
  subscriptionTier: string;
  onProfileUpdated?: (name: string, photoURL: string) => void;
}

// Beautiful preset avatars for users to select
const PRESET_AVATARS = [
  { id: "avatar-1", url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200", label: "Creative Thinker" },
  { id: "avatar-2", url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200", label: "Tech Innovator" },
  { id: "avatar-3", url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200", label: "Executive Leader" },
  { id: "avatar-4", url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200", label: "Elite Architect" },
  { id: "avatar-5", url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200", label: "Product Visionary" },
  { id: "avatar-6", url: "https://images.unsplash.com/photo-1628157582853-a796fa650a6a?auto=format&fit=crop&q=80&w=200", label: "Smart Explorer" }
];

export default function UserProfile({
  favoritesCount,
  customPromptsCount,
  accessedCount,
  subscriptionTier,
  onProfileUpdated
}: UserProfileProps) {
  const [profile, setProfile] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  // Form states
  const [displayName, setDisplayName] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [bio, setBio] = useState("");
  const [phone, setPhone] = useState("");
  const [occupation, setOccupation] = useState("");
  const [institution, setInstitution] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [facebook, setFacebook] = useState("");
  const [customPhotoInput, setCustomPhotoInput] = useState(false);

  const email = getCurrentUserEmail();
  const isAdmin = isAdminEmail(email);

  // Load profile on mount
  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      setLoading(true);
      const data = await fetchUserData();
      if (data) {
        setProfile(data);
        setDisplayName(data.displayName || "");
        setPhotoURL(data.photoURL || PRESET_AVATARS[0].url);
        setBio(data.bio || "");
        setPhone(data.phone || "");
        setOccupation(data.occupation || "");
        setInstitution(data.institution || "");
        setLinkedin(data.linkedin || "");
        setFacebook(data.facebook || "");
      } else {
        // Create initial default profile values if none exist in DB
        const defaultName = auth.currentUser?.displayName || email.split("@")[0];
        setDisplayName(defaultName);
        setPhotoURL(auth.currentUser?.photoURL || PRESET_AVATARS[0].url);
      }
    } catch (err) {
      console.error("Failed to load profile", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorStates();
    setSaving(true);

    try {
      const updatedFields: Partial<UserData> = {
        displayName,
        photoURL,
        bio,
        phone,
        occupation,
        institution,
        linkedin,
        facebook
      };

      const success = await saveUserData(updatedFields);
      if (success) {
        setSaveSuccess(true);
        if (onProfileUpdated) {
          onProfileUpdated(displayName, photoURL);
        }
        // Refresh local representation
        setProfile(prev => prev ? { ...prev, ...updatedFields } : {
          subscriptionTier,
          favorites: [],
          customPrompts: [],
          lastSyncedAt: new Date().toISOString(),
          ...updatedFields
        });
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setSaveError("Failed to save profile. Please try again.");
      }
    } catch (err: any) {
      setSaveError(err.message || "An error occurred!");
    } finally {
      setSaving(false);
    }
  };

  const setErrorStates = () => {
    setSaveError(null);
    setSaveSuccess(false);
  };

  const handleSelectPresetAvatar = (url: string) => {
    setErrorStates();
    setPhotoURL(url);
    setCustomPhotoInput(false);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 antialiased text-slate-800">
      {/* Upper Welcome and Header Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-indigo-600 via-indigo-700 to-indigo-800 p-8 sm:p-12 text-white shadow-xl mb-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-2xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/10 rounded-full -ml-20 -mb-20 blur-2xl" />
        
        <div className="relative flex flex-col md:flex-row items-center md:items-start justify-between gap-6">
          <div className="space-y-3 text-center md:text-left">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-xs font-bold tracking-wider uppercase border border-white/10 backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              Personal Profile & Settings
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-none">
              {displayName || "User"}
            </h2>
            <p className="text-indigo-100/90 text-sm font-medium">
              Customize your personal profile and subscription details for your Critical Thinking Hub.
            </p>
          </div>
          
          <div className="shrink-0 flex items-center gap-3">
            <span className="text-[11px] font-mono font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg bg-white/10 border border-white/20">
              ROLE: {isAdmin ? "HUB ADMIN 🛠️" : "SUBSCRIBER 🎓"}
            </span>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center p-20 bg-white border border-slate-200 rounded-3xl shadow-xs">
          <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin mb-4" />
          <p className="text-sm font-semibold text-slate-600">Loading your personal profile...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column - Live Profile Visualizer */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Visualizer Card */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-indigo-50 to-indigo-100/50 -z-10" />
              
              {/* Profile Image with subtle hover effect */}
              <div className="relative mt-4 mb-5">
                <div className="w-28 h-28 rounded-2xl overflow-hidden ring-4 ring-white shadow-lg bg-slate-100">
                  <img 
                    src={photoURL || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"} 
                    alt="User profile avatar"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Subscription Badge overlaid */}
                <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 shadow-md">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider text-white ${
                    subscriptionTier === "Executive Plan"
                      ? "bg-gradient-to-r from-fuchsia-600 to-indigo-600"
                      : subscriptionTier === "Pro Plan"
                        ? "bg-gradient-to-r from-amber-500 to-rose-500"
                        : "bg-slate-700"
                  }`}>
                    {subscriptionTier === "Executive Plan" ? "EXECUTIVE VIP" : subscriptionTier === "Pro Plan" ? "PRO MEMBER" : "FREE MEMBER"}
                  </span>
                </div>
              </div>

              {/* Name & Title */}
              <div className="space-y-1.5 mt-2">
                <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-tight">
                  {displayName || "Anonymous User"}
                </h3>
                {occupation ? (
                  <p className="text-sm font-semibold text-indigo-600 flex items-center justify-center gap-1">
                    <Briefcase className="w-3.5 h-3.5" />
                    {occupation} {institution ? `at ${institution}` : ""}
                  </p>
                ) : (
                  <p className="text-xs text-slate-400 italic">Add occupation or job details</p>
                )}
              </div>

              {/* Short Bio */}
              {bio ? (
                <p className="text-xs text-slate-500 leading-relaxed mt-4 bg-slate-50 border border-slate-100 rounded-2xl p-4 w-full italic">
                  "{bio}"
                </p>
              ) : (
                <div className="h-4" />
              )}

              {/* Detailed Contact / Social items */}
              <div className="w-full border-t border-slate-100 pt-4 mt-4 space-y-2.5 text-left text-xs">
                <div className="flex items-center gap-2.5 text-slate-600">
                  <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                  <span className="truncate font-mono">{email}</span>
                </div>
                {phone && (
                  <div className="flex items-center gap-2.5 text-slate-600">
                    <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                    <span>{phone}</span>
                  </div>
                )}
                
                {/* Social media badge buttons */}
                {(linkedin || facebook) && (
                  <div className="flex items-center gap-2 pt-2.5 border-t border-slate-50 w-full justify-center">
                    {linkedin && (
                      <a 
                        href={linkedin.startsWith("http") ? linkedin : `https://${linkedin}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-2 bg-slate-50 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 border border-slate-100 rounded-xl transition-all"
                        title="LinkedIn Profile"
                      >
                        <Linkedin className="w-4 h-4" />
                      </a>
                    )}
                    {facebook && (
                      <a 
                        href={facebook.startsWith("http") ? facebook : `https://${facebook}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="p-2 bg-slate-50 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 border border-slate-100 rounded-xl transition-all"
                        title="Facebook Profile"
                      >
                        <Facebook className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Hub Metrics Statistics widget */}
            <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-xs space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-indigo-500" />
                YOUR HUB STATISTICS
              </h4>
              
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-3 text-center">
                  <div className="text-xl font-black text-indigo-600">{accessedCount}</div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase mt-1 leading-tight">Accessed Prompts</div>
                </div>
                
                <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-3 text-center">
                  <div className="text-xl font-black text-rose-500 flex items-center justify-center gap-0.5">
                    <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                    {favoritesCount}
                  </div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase mt-1 leading-tight">Favorites</div>
                </div>
                
                <div className="bg-slate-50/70 border border-slate-100 rounded-2xl p-3 text-center">
                  <div className="text-xl font-black text-amber-500">{customPromptsCount}</div>
                  <div className="text-[9px] font-bold text-slate-400 uppercase mt-1 leading-tight">Custom Prompts</div>
                </div>
              </div>

              {subscriptionTier === "Free" && (
                <div className="bg-amber-50/50 border border-amber-100 rounded-2xl p-3.5 text-xs text-amber-800 space-y-1.5">
                  <div className="flex items-center gap-1.5 font-bold">
                    <CloudLightning className="w-4 h-4 text-amber-500 animate-pulse" />
                    Limited Trial Mode
                  </div>
                  <p className="text-[11px] text-amber-700/90 leading-relaxed font-medium">
                    As a free member, you can unlock up to 5 premium prompts. Upgrade to a VIP membership to unlock everything.
                  </p>
                </div>
              )}
            </div>

            {/* Cloud Sync Status info */}
            <div className="bg-slate-50 border border-slate-200/50 rounded-2xl p-4 text-[11px] text-slate-500 space-y-2">
              <div className="flex items-center justify-between font-medium">
                <span>Server Sync Status:</span>
                <span className="flex items-center gap-1 text-emerald-600 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  Connected (Firestore Live)
                </span>
              </div>
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span>Last Synced:</span>
                <span>{profile?.lastSyncedAt ? new Date(profile.lastSyncedAt).toLocaleTimeString() : "Just Now"}</span>
              </div>
              {auth.currentUser ? (
                <div className="flex items-center justify-between font-mono text-[9px] text-slate-400 pt-1.5 border-t border-slate-200/50">
                  <span>AUTH: FIREBASE CLOUD ({auth.currentUser.providerId})</span>
                </div>
              ) : (
                <div className="flex items-center justify-between font-mono text-[9px] text-amber-600 pt-1.5 border-t border-slate-200/50">
                  <span>AUTH: LOCAL DEMO BYPASS MODE</span>
                </div>
              )}
            </div>

          </div>

          {/* Right Column - Profile Form Editor */}
          <div className="lg:col-span-8 bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-xs">
            <h3 className="text-lg font-bold text-slate-950 mb-6 flex items-center gap-2 border-b border-slate-100 pb-4">
              <User className="w-5 h-5 text-indigo-600" />
              Edit Personal Profile (Profile Details Creator)
            </h3>

            {/* Save Alerts and feedback */}
            <AnimatePresence mode="wait">
              {saveSuccess && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 p-4 bg-emerald-50 border border-emerald-100 text-emerald-700 rounded-2xl flex items-center gap-2.5 text-xs font-bold shadow-sm"
                >
                  <Check className="w-4 h-4 bg-emerald-500 text-white rounded-full p-0.5 shrink-0" />
                  <span>Profile details updated and saved successfully!</span>
                </motion.div>
              )}

              {saveError && (
                <motion.div 
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-2xl flex items-center gap-2 text-xs font-bold shadow-sm"
                >
                  <span>Error: {saveError}</span>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSave} className="space-y-6">
              
              {/* Profile Avatar Picker */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Select Profile Picture / Avatar</label>
                
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
                  {PRESET_AVATARS.map((avatar) => (
                    <button
                      key={avatar.id}
                      type="button"
                      onClick={() => handleSelectPresetAvatar(avatar.url)}
                      className={`relative aspect-square rounded-2xl overflow-hidden border-2 bg-slate-50 cursor-pointer transition-all hover:scale-[1.05] shadow-xs ${
                        photoURL === avatar.url && !customPhotoInput
                          ? "border-indigo-600 ring-2 ring-indigo-500/20"
                          : "border-slate-100 hover:border-slate-300"
                      }`}
                      title={avatar.label}
                    >
                      <img 
                        src={avatar.url} 
                        alt={avatar.label} 
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      {photoURL === avatar.url && !customPhotoInput && (
                        <div className="absolute inset-0 bg-indigo-600/10 flex items-center justify-center">
                          <div className="bg-indigo-600 text-white rounded-full p-1 shadow-xs">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </div>
                        </div>
                      )}
                    </button>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setErrorStates();
                      setCustomPhotoInput(!customPhotoInput);
                    }}
                    className="text-xs font-bold text-indigo-600 hover:text-indigo-700 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <ImageIcon className="w-3.5 h-3.5" />
                    {customPhotoInput ? "Use Preset Avatar" : "Or add a custom photo URL"}
                  </button>
                </div>

                <AnimatePresence>
                  {customPhotoInput && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden space-y-1"
                    >
                      <input
                        type="url"
                        placeholder="https://example.com/my-photo.jpg"
                        value={photoURL}
                        onChange={(e) => {
                          setErrorStates();
                          setPhotoURL(e.target.value);
                        }}
                        className="w-full mt-1.5 px-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors bg-slate-50/50"
                      />
                      <span className="text-[10px] text-slate-400 italic block leading-relaxed">
                        You can paste any public image link from the web (Unsplash, Imgur, etc.) here.
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Grid Form Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                
                {/* Display Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Full Name *</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-slate-400">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      placeholder="e.g. John Doe"
                      value={displayName}
                      onChange={(e) => {
                        setErrorStates();
                        setDisplayName(e.target.value);
                      }}
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors bg-slate-50/50"
                      required
                    />
                  </div>
                </div>

                {/* Email (Read Only) */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Email Address (Non-editable)</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-slate-300">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      value={email}
                      disabled
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl bg-slate-100 text-slate-400 cursor-not-allowed font-mono"
                    />
                  </div>
                </div>

                {/* Occupation */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Occupation or Title</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-slate-400">
                      <Briefcase className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      placeholder="e.g., Student, Software Engineer"
                      value={occupation}
                      onChange={(e) => {
                        setErrorStates();
                        setOccupation(e.target.value);
                      }}
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors bg-slate-50/50"
                    />
                  </div>
                </div>

                {/* Institution */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Institution / Company</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-slate-400">
                      <Building2 className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      placeholder="e.g., University, ThinkHub Inc."
                      value={institution}
                      onChange={(e) => {
                        setErrorStates();
                        setInstitution(e.target.value);
                      }}
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors bg-slate-50/50"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Mobile Number</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-slate-400">
                      <Phone className="w-4 h-4" />
                    </span>
                    <input
                      type="tel"
                      placeholder="e.g., +88017XXXXXXXX"
                      value={phone}
                      onChange={(e) => {
                        setErrorStates();
                        setPhone(e.target.value);
                      }}
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors bg-slate-50/50"
                    />
                  </div>
                </div>

                {/* Social: LinkedIn */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">LinkedIn Profile URL</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-slate-400">
                      <Linkedin className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      placeholder="linkedin.com/in/username"
                      value={linkedin}
                      onChange={(e) => {
                        setErrorStates();
                        setLinkedin(e.target.value);
                      }}
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors bg-slate-50/50"
                    />
                  </div>
                </div>

                {/* Social: Facebook */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Facebook Profile URL</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3.5 text-slate-400">
                      <Facebook className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      placeholder="facebook.com/username"
                      value={facebook}
                      onChange={(e) => {
                        setErrorStates();
                        setFacebook(e.target.value);
                      }}
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors bg-slate-50/50"
                    />
                  </div>
                </div>

                {/* Short Bio */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Short Bio / About Me</label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-3 text-slate-400">
                      <FileText className="w-4 h-4" />
                    </span>
                    <textarea
                      placeholder="Write 1 or 2 lines about yourself..."
                      value={bio}
                      onChange={(e) => {
                        setErrorStates();
                        setBio(e.target.value);
                      }}
                      rows={3}
                      className="w-full pl-10 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-colors bg-slate-50/50"
                    />
                  </div>
                </div>

              </div>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={loadProfileData}
                  disabled={saving}
                  className="px-5 py-2.5 text-slate-600 hover:text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Reset
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-md shadow-indigo-600/15 cursor-pointer hover:scale-[1.01] active:scale-95 disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      Update Profile
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </div>
  );
}
