import { useState, useEffect, useRef } from "react";
import {
  Home, Search, Users, User, Crown, Heart, MessageCircle, Share2,
  BookOpen, Clock, Star, Lock, ChevronRight, ChevronLeft, Filter,
  Camera, X, Check, CreditCard, Sparkles, Award, Bookmark,
  TrendingUp, Play, Instagram, Twitter, Copy, ExternalLink,
  ArrowLeft, Plus, Send, Image as ImageIcon, Zap, Globe
} from "lucide-react";

// ─── i18n Translation System ───────────────────────────────────────
const translations = {
  en: {
    appName: "BraidVibe",
    tagline: "Master the Art of Braiding",
    subtitle: "Learn stunning braid styles, share your creations, and join a community of braid enthusiasts",
    startLearning: "Start Learning",
    exploreTutorials: "Explore Tutorials",
    trending: "Trending Now",
    featured: "Featured Styles",
    categories: "Categories",
    quickPicks: "Quick Picks for You",
    viewAll: "View All",
    home: "Home",
    explore: "Explore",
    community: "Community",
    profile: "Profile",
    premium: "Premium",
    search: "Search braids, styles...",
    allLevels: "All Levels",
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    filters: "Filters",
    steps: "steps",
    mins: "min",
    reviews: "reviews",
    premiumOnly: "Premium",
    unlockPremium: "Unlock Premium",
    latestPosts: "Latest",
    trendingPosts: "Trending",
    shareYourBraid: "Share your braid...",
    post: "Post",
    like: "Like",
    comment: "Comment",
    share: "Share",
    followers: "Followers",
    following: "Following",
    posts: "Posts",
    savedTutorials: "Saved Tutorials",
    myPosts: "My Posts",
    achievements: "Achievements",
    editProfile: "Edit Profile",
    freePlan: "Free",
    proPlan: "Pro",
    monthly: "Monthly",
    annually: "Annually",
    startFreeTrial: "Start 7-Day Free Trial",
    currentPlan: "Current Plan",
    mostPopular: "Most Popular",
    perMonth: "/month",
    perYear: "/year",
    paymentTitle: "Complete Your Purchase",
    cardNumber: "Card Number",
    expiry: "MM/YY",
    cvc: "CVC",
    nameOnCard: "Name on Card",
    processing: "Processing...",
    payNow: "Pay Now",
    successTitle: "Welcome to Pro!",
    successMessage: "You now have unlimited access to all premium tutorials and features.",
    done: "Done",
    stepByStep: "Step by Step Guide",
    shareOn: "Share on",
    copyLink: "Copy Link",
    linkCopied: "Link Copied!",
    addPhoto: "Add Photo",
    writeCaption: "Write a caption...",
    uploadYourBraid: "Upload Your Braid",
    save: "Save"
  }
};

// ─── Mock Data ─────────────────────────────────────────────────────
const braidCategories = [
  { id: 1, name: "Box Braids", emoji: "✨", count: 24 },
  { id: 2, name: "Cornrows", emoji: "🌀", count: 18 },
  { id: 3, name: "Dutch Braids", emoji: "🎀", count: 15 },
  { id: 4, name: "French Braids", emoji: "💫", count: 20 },
  { id: 5, name: "Fishtail", emoji: "🐠", count: 12 },
  { id: 6, name: "Twist Braids", emoji: "🌸", count: 16 },
  { id: 7, name: "Goddess Braids", emoji: "👑", count: 14 },
  { id: 8, name: "Locs", emoji: "🌿", count: 22 },
  { id: 9, name: "Bantu Knots", emoji: "🎭", count: 10 },
  { id: 10, name: "Micro Braids", emoji: "💎", count: 19 }
];

const tutorials = [
  {
    id: 1, title: "Classic Box Braids", category: "Box Braids", difficulty: "Intermediate",
    time: 120, rating: 4.8, reviews: 342, premium: false,
    gradient: "from-purple-600 to-pink-500",
    steps: [
      "Detangle and moisturize hair thoroughly with leave-in conditioner",
      "Section hair into square parts using a rat-tail comb",
      "Secure each section with small clips to keep them separated",
      "Take braiding hair and fold it in half, creating a loop at the top",
      "Place the loop around the root of the natural hair section",
      "Begin a 3-strand braid, incorporating the braiding hair",
      "Continue braiding down to the ends, keeping tension consistent",
      "Seal the ends with hot water dip or lighter technique"
    ]
  },
  {
    id: 2, title: "Goddess Cornrows", category: "Cornrows", difficulty: "Advanced",
    time: 180, rating: 4.9, reviews: 521, premium: true,
    gradient: "from-amber-500 to-orange-600",
    steps: [
      "Wash and deep condition hair, then blow dry on low heat",
      "Plan your cornrow pattern — draw guidelines with a pencil if needed",
      "Start from the front hairline, sectioning a thin row",
      "Begin a 3-strand underhand braid close to the scalp",
      "Gradually add hair from the section as you braid backward",
      "Maintain even tension to create clean, raised rows",
      "Continue each row following your planned pattern",
      "Add gold cuffs or beads for the goddess finish"
    ]
  },
  {
    id: 3, title: "Easy Dutch Braid", category: "Dutch Braids", difficulty: "Beginner",
    time: 30, rating: 4.6, reviews: 189, premium: false,
    gradient: "from-blue-500 to-cyan-400",
    steps: [
      "Brush hair smooth and gather a section at the crown",
      "Divide the top section into three equal strands",
      "Cross the right strand UNDER the middle strand",
      "Cross the left strand UNDER the middle strand",
      "Add a small section of hair to the right strand, then cross under",
      "Add a small section of hair to the left strand, then cross under",
      "Continue adding hair and crossing under until you reach the nape",
      "Finish with a regular braid and secure with an elastic"
    ]
  },
  {
    id: 4, title: "Waterfall French Braid", category: "French Braids", difficulty: "Intermediate",
    time: 45, rating: 4.7, reviews: 267, premium: false,
    gradient: "from-rose-500 to-pink-400",
    steps: [
      "Start with clean, slightly damp hair for better grip",
      "Take a section near your temple and divide into three strands",
      "Begin a regular French braid by crossing strands over",
      "After one cycle, DROP the bottom strand instead of crossing it",
      "Pick up a new strand from above to replace the dropped one",
      "Continue across the head, dropping and picking up strands",
      "The dropped strands create the 'waterfall' effect",
      "Secure the end behind your ear with a bobby pin"
    ]
  },
  {
    id: 5, title: "Boho Fishtail", category: "Fishtail", difficulty: "Beginner",
    time: 25, rating: 4.5, reviews: 156, premium: false,
    gradient: "from-emerald-500 to-teal-400",
    steps: [
      "Divide all hair into two equal sections",
      "Take a thin strand from the outside of the right section",
      "Cross it over to join the left section",
      "Take a thin strand from the outside of the left section",
      "Cross it over to join the right section",
      "Continue alternating sides with thin, even strands",
      "Gently pull apart the braid for a boho, messy look",
      "Secure with a clear elastic and add small flowers if desired"
    ]
  },
  {
    id: 6, title: "Senegalese Twists", category: "Twist Braids", difficulty: "Intermediate",
    time: 150, rating: 4.8, reviews: 398, premium: true,
    gradient: "from-violet-600 to-purple-500",
    steps: [
      "Section hair into small, even parts throughout the head",
      "Prepare Kanekalon or Marley hair extensions",
      "Attach extension hair to the root of each section",
      "Divide the combined hair into two strands",
      "Twist each strand individually in the same direction (clockwise)",
      "Then wrap both twisted strands around each other (counterclockwise)",
      "Continue twisting to the ends, maintaining consistent size",
      "Dip ends in hot water to seal and set the twists"
    ]
  },
  {
    id: 7, title: "Crown Goddess Braid", category: "Goddess Braids", difficulty: "Advanced",
    time: 90, rating: 4.9, reviews: 445, premium: true,
    gradient: "from-yellow-500 to-amber-400",
    steps: [
      "Part hair down the center from forehead to nape",
      "Start a Dutch braid on one side, beginning at the nape",
      "Braid upward along the hairline toward the forehead",
      "Continue braiding over the top of the head",
      "Repeat on the other side, creating a mirror image",
      "Connect both braids at the crown, pinning securely",
      "Tuck in any loose ends with bobby pins",
      "Pull out face-framing tendrils and add decorative pins"
    ]
  },
  {
    id: 8, title: "Starter Locs Guide", category: "Locs", difficulty: "Beginner",
    time: 60, rating: 4.7, reviews: 312, premium: false,
    gradient: "from-green-600 to-emerald-500",
    steps: [
      "Wash hair with residue-free shampoo — no conditioner",
      "Section hair into uniform square parts with clips",
      "Choose your starting method: twists, coils, or backcombing",
      "For coils: use a small comb to twist each section from root to tip",
      "Apply a small amount of locking gel to each coil",
      "Allow locs to air dry completely — do not disturb",
      "Maintain by re-twisting roots every 4-6 weeks",
      "Keep scalp moisturized and avoid over-manipulation"
    ]
  },
  {
    id: 9, title: "Perfect Bantu Knots", category: "Bantu Knots", difficulty: "Beginner",
    time: 40, rating: 4.6, reviews: 203, premium: false,
    gradient: "from-pink-500 to-rose-400",
    steps: [
      "Start with freshly washed, conditioned, and detangled hair",
      "Section hair into equal parts — more sections = tighter curls",
      "Apply styling cream or gel to each section",
      "Two-strand twist each section from root to end",
      "Wrap the twisted strand around itself in a flat coil against the scalp",
      "Tuck the end underneath and secure with a bobby pin",
      "Repeat for all sections across the entire head",
      "Allow to dry completely (overnight works best) before unraveling"
    ]
  },
  {
    id: 10, title: "Micro Braids Mastery", category: "Micro Braids", difficulty: "Advanced",
    time: 360, rating: 4.9, reviews: 567, premium: true,
    gradient: "from-indigo-600 to-blue-500",
    steps: [
      "Deep condition hair two days before braiding for strength",
      "Section hair into very small, precise parts (pencil-width)",
      "Prepare fine braiding hair — match or complement natural color",
      "Attach extension hair at the root with a small knot or wrap",
      "Braid each section with three fine strands very tightly",
      "Maintain consistent size from root to tip across all braids",
      "Work in sections (front, sides, back) — this takes 6-8 hours",
      "Dip completed braids in hot water to seal and smooth"
    ]
  },
  {
    id: 11, title: "Butterfly Locs", category: "Locs", difficulty: "Intermediate",
    time: 180, rating: 4.8, reviews: 478, premium: true,
    gradient: "from-fuchsia-600 to-pink-500",
    steps: [
      "Section hair and crochet install distressed locs extensions",
      "Use a crochet needle to loop extension through cornrow base",
      "Wrap the extension around itself loosely for the butterfly effect",
      "Create loops and coils by not pulling the hair completely through",
      "Vary the loop sizes for a natural, organic look",
      "Secure the ends by wrapping tightly at the tips",
      "Use mousse to set the style and reduce frizz",
      "Maintain by wrapping in a silk scarf at night"
    ]
  },
  {
    id: 12, title: "Double French Braids", category: "French Braids", difficulty: "Beginner",
    time: 20, rating: 4.5, reviews: 134, premium: false,
    gradient: "from-sky-500 to-blue-400",
    steps: [
      "Part hair down the center from forehead to nape",
      "Clip one side out of the way while working the other",
      "Take a section at the top and divide into three strands",
      "Cross the right strand over the middle, then left over middle",
      "Add a thin section from the side each time before crossing",
      "Continue adding and crossing until you reach the nape",
      "Finish with a regular 3-strand braid and tie off",
      "Repeat on the other side — try to match the tension and size"
    ]
  }
];

const communityPosts = [
  {
    id: 1, user: "BraidQueen_Jas", avatar: "👸", time: "2h ago",
    caption: "Finally mastered goddess cornrows after 3 attempts! The gold cuffs make it pop 🔥✨",
    likes: 847, comments: 62, gradient: "from-amber-500 to-orange-600"
  },
  {
    id: 2, user: "NaturalHairVibes", avatar: "🌸", time: "5h ago",
    caption: "Butterfly locs for the summer! Took 6 hours but so worth it 🦋💜",
    likes: 1243, comments: 98, gradient: "from-purple-500 to-pink-500"
  },
  {
    id: 3, user: "StylesByMaya", avatar: "💫", time: "8h ago",
    caption: "Quick double French braids before gym. 15 mins flat! Who else braids before working out?",
    likes: 534, comments: 41, gradient: "from-blue-500 to-cyan-400"
  },
  {
    id: 4, user: "CrownedByKiki", avatar: "👑", time: "1d ago",
    caption: "My first time doing box braids on myself! Not perfect but I'm so proud 🥺❤️",
    likes: 2156, comments: 187, gradient: "from-rose-500 to-red-400"
  },
  {
    id: 5, user: "LocLoveJourney", avatar: "🌿", time: "2d ago",
    caption: "Month 6 of my loc journey. The patience is real but the results 😍",
    likes: 1567, comments: 124, gradient: "from-green-500 to-emerald-400"
  }
];

const userAchievements = [
  { id: 1, name: "First Braid", icon: "🎉", earned: true, desc: "Complete your first tutorial" },
  { id: 2, name: "10 Braids Club", icon: "🏆", earned: true, desc: "Complete 10 tutorials" },
  { id: 3, name: "Community Star", icon: "⭐", earned: true, desc: "Get 100 likes on a post" },
  { id: 4, name: "Style Explorer", icon: "🗺️", earned: false, desc: "Try 5 different categories" },
  { id: 5, name: "Braid Master", icon: "👑", earned: false, desc: "Complete all advanced tutorials" },
  { id: 6, name: "Trendsetter", icon: "🔥", earned: false, desc: "Have a post go trending" }
];

// ─── Main App Component ───────────────────────────────────────────
export default function BraidVibeApp() {
  const [currentPage, setCurrentPage] = useState("splash");
  const [selectedTutorial, setSelectedTutorial] = useState(null);
  const [lang] = useState("en");
  const [searchQuery, setSearchQuery] = useState("");
  const [filterLevel, setFilterLevel] = useState("All Levels");
  const [communityTab, setCommunityTab] = useState("trending");
  const [profileTab, setProfileTab] = useState("posts");
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [showPayment, setShowPayment] = useState(false);
  const [paymentStep, setPaymentStep] = useState("form");
  const [isPro, setIsPro] = useState(false);
  const [likedPosts, setLikedPosts] = useState({});
  const [savedTutorials, setSavedTutorials] = useState([1, 3, 5]);
  const [showShareMenu, setShowShareMenu] = useState(null);
  const [showCreatePost, setShowCreatePost] = useState(false);
  const [newCaption, setNewCaption] = useState("");
  const [myPosts, setMyPosts] = useState([]);
  const [linkCopied, setLinkCopied] = useState(false);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const t = translations[lang];
  const featuredTutorials = tutorials.filter((_, i) => [0, 1, 3, 6].includes(i));

  // Splash screen timer
  useEffect(() => {
    if (currentPage === "splash") {
      const timer = setTimeout(() => setCurrentPage("home"), 2200);
      return () => clearTimeout(timer);
    }
  }, [currentPage]);

  // Auto-rotate featured carousel
  useEffect(() => {
    const interval = setInterval(() => {
      setFeaturedIndex(prev => (prev + 1) % featuredTutorials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const toggleLike = (postId) => {
    setLikedPosts(prev => ({ ...prev, [postId]: !prev[postId] }));
  };

  const toggleSave = (tutId) => {
    setSavedTutorials(prev =>
      prev.includes(tutId) ? prev.filter(id => id !== tutId) : [...prev, tutId]
    );
  };

  const handleShare = (platform, title) => {
    const url = `https://braidvibe.app/share/${title.replace(/\s+/g, "-").toLowerCase()}`;
    const text = `Check out this ${title} tutorial on BraidVibe! 🔥`;
    const shareUrls = {
      instagram: `https://www.instagram.com/`,
      tiktok: `https://www.tiktok.com/`,
      pinterest: `https://pinterest.com/pin/create/button/?url=${encodeURIComponent(url)}&description=${encodeURIComponent(text)}`,
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
    };
    if (platform === "copy") {
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } else {
      window.open(shareUrls[platform], "_blank");
    }
    setShowShareMenu(null);
  };

  const createPost = () => {
    if (!newCaption.trim()) return;
    const post = {
      id: Date.now(), user: "You", avatar: "🌟", time: "Just now",
      caption: newCaption, likes: 0, comments: 0, gradient: "from-purple-600 to-pink-500"
    };
    setMyPosts(prev => [post, ...prev]);
    setNewCaption("");
    setShowCreatePost(false);
  };

  const processPayment = () => {
    setPaymentStep("processing");
    setTimeout(() => {
      setPaymentStep("success");
      setIsPro(true);
    }, 2500);
  };

  const filteredTutorials = tutorials.filter(t => {
    const matchesSearch = t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterLevel === "All Levels" || t.difficulty === filterLevel;
    return matchesSearch && matchesFilter;
  });

  const allPosts = [...myPosts, ...communityPosts];
  const sortedPosts = communityTab === "trending"
    ? [...allPosts].sort((a, b) => b.likes - a.likes)
    : allPosts;

  // ─── Splash Screen ─────────────────────────────────────────────
  if (currentPage === "splash") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-violet-900 to-fuchsia-900 flex items-center justify-center">
        <div className="text-center" style={{ animation: "fadeInUp 1s ease-out" }}>
          <div className="text-7xl mb-4" style={{ animation: "pulse 1.5s infinite" }}>✨</div>
          <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-pink-300 to-purple-300 mb-2">
            BraidVibe
          </h1>
          <p className="text-purple-300 text-sm tracking-widest uppercase">Master the Art</p>
          <div className="mt-8 flex justify-center gap-1">
            {[0, 1, 2].map(i => (
              <div key={i} className="w-2 h-2 rounded-full bg-pink-400"
                style={{ animation: `bounce 1s ${i * 0.2}s infinite` }} />
            ))}
          </div>
        </div>
        <style>{`
          @keyframes fadeInUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
          @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.2); } }
          @keyframes bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        `}</style>
      </div>
    );
  }

  // ─── Tutorial Detail View ────────────────────────────────────────
  if (selectedTutorial) {
    const tut = selectedTutorial;
    const isLocked = tut.premium && !isPro;
    return (
      <div className="min-h-screen bg-gray-950 text-white">
        {/* Header */}
        <div className={`bg-gradient-to-br ${tut.gradient} p-6 pb-10 relative`}>
          <button onClick={() => setSelectedTutorial(null)}
            className="absolute top-4 left-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur flex items-center justify-center">
            <ArrowLeft size={20} />
          </button>
          <button onClick={() => setShowShareMenu(tut.id)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/30 backdrop-blur flex items-center justify-center">
            <Share2 size={18} />
          </button>
          <div className="mt-12 text-center">
            <span className="text-6xl block mb-3">{braidCategories.find(c => c.name === tut.category)?.emoji || "✨"}</span>
            <h1 className="text-2xl font-bold mb-2">{tut.title}</h1>
            <div className="flex items-center justify-center gap-4 text-sm text-white/80">
              <span className="flex items-center gap-1"><Clock size={14} /> {tut.time} {t.mins}</span>
              <span className="flex items-center gap-1"><Star size={14} className="text-yellow-300" /> {tut.rating}</span>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-xs">{tut.difficulty}</span>
            </div>
          </div>
        </div>

        {/* Share Menu Popup */}
        {showShareMenu === tut.id && (
          <div className="fixed inset-0 z-50 bg-black/60 flex items-end justify-center" onClick={() => setShowShareMenu(null)}>
            <div className="bg-gray-900 w-full max-w-md rounded-t-3xl p-6" onClick={e => e.stopPropagation()}>
              <h3 className="text-lg font-bold mb-4 text-center">{t.shareOn}</h3>
              <div className="grid grid-cols-5 gap-4 mb-6">
                {[
                  { name: "Instagram", icon: <Instagram size={24} />, key: "instagram", color: "bg-gradient-to-br from-purple-600 to-pink-500" },
                  { name: "TikTok", icon: <Play size={24} />, key: "tiktok", color: "bg-gray-800" },
                  { name: "Pinterest", icon: <BookOpen size={24} />, key: "pinterest", color: "bg-red-600" },
                  { name: "X", icon: <Twitter size={24} />, key: "twitter", color: "bg-gray-800" },
                  { name: linkCopied ? "Copied!" : "Copy", icon: linkCopied ? <Check size={24} /> : <Copy size={24} />, key: "copy", color: "bg-gray-700" }
                ].map(s => (
                  <button key={s.key} onClick={() => handleShare(s.key, tut.title)}
                    className="flex flex-col items-center gap-2">
                    <div className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center`}>{s.icon}</div>
                    <span className="text-xs text-gray-400">{s.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Steps */}
        <div className="p-4 -mt-4">
          <div className="bg-gray-900/80 backdrop-blur rounded-2xl p-5 border border-gray-800">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <BookOpen size={18} className="text-purple-400" /> {t.stepByStep}
              </h2>
              <button onClick={() => toggleSave(tut.id)}
                className={`p-2 rounded-full ${savedTutorials.includes(tut.id) ? "text-pink-400" : "text-gray-500"}`}>
                <Bookmark size={20} fill={savedTutorials.includes(tut.id) ? "currentColor" : "none"} />
              </button>
            </div>

            {tut.steps.map((step, i) => (
              <div key={i} className={`flex gap-3 mb-4 ${isLocked && i >= 3 ? "opacity-30 blur-sm select-none" : ""}`}>
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-bold">
                  {i + 1}
                </div>
                <p className="text-gray-300 text-sm leading-relaxed pt-1">{step}</p>
              </div>
            ))}

            {isLocked && (
              <button onClick={() => { setSelectedTutorial(null); setCurrentPage("premium"); }}
                className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 font-bold flex items-center justify-center gap-2">
                <Lock size={16} /> {t.unlockPremium}
              </button>
            )}
          </div>
        </div>

        <div className="h-20" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white pb-20">
      {/* ─── HOME PAGE ─────────────────────────────────────────────── */}
      {currentPage === "home" && (
        <div style={{ animation: "fadeIn 0.3s ease-out" }}>
          {/* Hero */}
          <div className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-violet-800 to-fuchsia-900 px-5 pt-12 pb-8">
            <div className="absolute top-0 right-0 w-40 h-40 bg-pink-500/20 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/20 rounded-full blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles size={16} className="text-amber-300" />
                <span className="text-amber-300 text-xs font-semibold tracking-wider uppercase">BraidVibe</span>
              </div>
              <h1 className="text-3xl font-black mb-2 leading-tight">{t.tagline}</h1>
              <p className="text-purple-200 text-sm mb-5 leading-relaxed max-w-xs">{t.subtitle}</p>
              <button onClick={() => setCurrentPage("explore")}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 text-black font-bold text-sm flex items-center gap-2 shadow-lg shadow-orange-500/30">
                {t.startLearning} <ChevronRight size={16} />
              </button>
            </div>
          </div>

          {/* Featured Carousel */}
          <div className="px-5 mt-6">
            <h2 className="text-lg font-bold mb-3 flex items-center gap-2">
              <TrendingUp size={18} className="text-pink-400" /> {t.featured}
            </h2>
            <div className="relative overflow-hidden rounded-2xl h-44">
              {featuredTutorials.map((ft, i) => (
                <div key={ft.id}
                  className={`absolute inset-0 bg-gradient-to-br ${ft.gradient} rounded-2xl p-5 flex flex-col justify-end transition-all duration-700 ${i === featuredIndex ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full"}`}>
                  <span className="text-4xl mb-2">{braidCategories.find(c => c.name === ft.category)?.emoji}</span>
                  <h3 className="text-xl font-bold">{ft.title}</h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-white/80">
                    <span>{ft.difficulty}</span>
                    <span>•</span>
                    <span>{ft.time} {t.mins}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1"><Star size={12} className="text-yellow-300" /> {ft.rating}</span>
                  </div>
                </div>
              ))}
              <div className="absolute bottom-3 right-3 flex gap-1.5">
                {featuredTutorials.map((_, i) => (
                  <div key={i}
                    className={`h-1.5 rounded-full transition-all duration-500 ${i === featuredIndex ? "w-6 bg-white" : "w-1.5 bg-white/40"}`}
                    onClick={() => setFeaturedIndex(i)} />
                ))}
              </div>
            </div>
          </div>

          {/* Categories */}
          <div className="px-5 mt-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold">{t.categories}</h2>
              <button onClick={() => setCurrentPage("explore")} className="text-purple-400 text-sm">{t.viewAll}</button>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5" style={{ scrollbarWidth: "none" }}>
              {braidCategories.slice(0, 6).map(cat => (
                <button key={cat.id}
                  onClick={() => { setSearchQuery(cat.name); setCurrentPage("explore"); }}
                  className="flex-shrink-0 bg-gray-900/80 backdrop-blur border border-gray-800 rounded-2xl p-4 min-w-[100px] text-center hover:border-purple-500/50 transition-all">
                  <span className="text-3xl block mb-1">{cat.emoji}</span>
                  <span className="text-xs font-medium text-gray-300">{cat.name}</span>
                  <span className="text-xs text-gray-600 block">{cat.count} styles</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Picks */}
          <div className="px-5 mt-6">
            <h2 className="text-lg font-bold mb-3">{t.quickPicks}</h2>
            <div className="space-y-3">
              {tutorials.slice(0, 4).map(tut => (
                <button key={tut.id} onClick={() => setSelectedTutorial(tut)}
                  className="w-full bg-gray-900/80 backdrop-blur border border-gray-800 rounded-2xl p-4 flex items-center gap-4 text-left hover:border-purple-500/30 transition-all">
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tut.gradient} flex items-center justify-center text-2xl flex-shrink-0`}>
                    {braidCategories.find(c => c.name === tut.category)?.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm truncate">{tut.title}</h3>
                      {tut.premium && <Lock size={12} className="text-amber-400 flex-shrink-0" />}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                      <span>{tut.difficulty}</span>
                      <span>•</span>
                      <span>{tut.time} {t.mins}</span>
                      <span>•</span>
                      <span className="flex items-center gap-0.5"><Star size={10} className="text-yellow-400" /> {tut.rating}</span>
                    </div>
                  </div>
                  <ChevronRight size={16} className="text-gray-600 flex-shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ─── EXPLORE PAGE ──────────────────────────────────────────── */}
      {currentPage === "explore" && (
        <div style={{ animation: "fadeIn 0.3s ease-out" }}>
          <div className="px-5 pt-12 pb-4">
            <h1 className="text-2xl font-bold mb-4">{t.exploreTutorials}</h1>
            {/* Search Bar */}
            <div className="relative mb-4">
              <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input type="text" placeholder={t.search} value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-gray-900 border border-gray-800 rounded-2xl text-sm text-white placeholder-gray-500 focus:outline-none focus:border-purple-500" />
            </div>
            {/* Filter Chips */}
            <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
              {[t.allLevels, t.beginner, t.intermediate, t.advanced].map(level => (
                <button key={level} onClick={() => setFilterLevel(level)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-medium transition-all ${filterLevel === level
                    ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                    : "bg-gray-900 text-gray-400 border border-gray-800"}`}>
                  {level}
                </button>
              ))}
            </div>
          </div>
          {/* Tutorial Grid */}
          <div className="px-5 grid grid-cols-2 gap-3">
            {filteredTutorials.map(tut => (
              <button key={tut.id} onClick={() => setSelectedTutorial(tut)}
                className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-2xl overflow-hidden text-left hover:border-purple-500/30 transition-all group">
                <div className={`h-28 bg-gradient-to-br ${tut.gradient} flex items-center justify-center text-4xl relative`}>
                  {braidCategories.find(c => c.name === tut.category)?.emoji}
                  {tut.premium && !isPro && (
                    <div className="absolute top-2 right-2 bg-amber-500/90 rounded-full px-2 py-0.5 flex items-center gap-1">
                      <Crown size={10} /> <span className="text-xs font-bold">PRO</span>
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-sm truncate">{tut.title}</h3>
                  <div className="flex items-center gap-1.5 mt-1.5 text-xs text-gray-500">
                    <Clock size={10} /> {tut.time}m
                    <span className="mx-0.5">•</span>
                    <Star size={10} className="text-yellow-400" /> {tut.rating}
                  </div>
                  <span className={`inline-block mt-2 px-2 py-0.5 rounded-full text-xs ${
                    tut.difficulty === "Beginner" ? "bg-green-500/20 text-green-400" :
                    tut.difficulty === "Intermediate" ? "bg-amber-500/20 text-amber-400" :
                    "bg-red-500/20 text-red-400"
                  }`}>{tut.difficulty}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ─── COMMUNITY PAGE ────────────────────────────────────────── */}
      {currentPage === "community" && (
        <div style={{ animation: "fadeIn 0.3s ease-out" }}>
          <div className="px-5 pt-12 pb-3">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-2xl font-bold">{t.community}</h1>
              <button onClick={() => setShowCreatePost(true)}
                className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                <Plus size={20} />
              </button>
            </div>
            {/* Tabs */}
            <div className="flex gap-1 bg-gray-900 rounded-xl p-1 mb-4">
              {["trending", "latest"].map(tab => (
                <button key={tab} onClick={() => setCommunityTab(tab)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    communityTab === tab ? "bg-gradient-to-r from-purple-600 to-pink-600" : "text-gray-500"
                  }`}>
                  {tab === "trending" ? t.trendingPosts : t.latestPosts}
                </button>
              ))}
            </div>
          </div>

          {/* Create Post Modal */}
          {showCreatePost && (
            <div className="fixed inset-0 z-50 bg-black/70 flex items-end" onClick={() => setShowCreatePost(false)}>
              <div className="bg-gray-900 w-full rounded-t-3xl p-5" onClick={e => e.stopPropagation()}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold">{t.uploadYourBraid}</h3>
                  <button onClick={() => setShowCreatePost(false)}><X size={20} className="text-gray-400" /></button>
                </div>
                <div className="border-2 border-dashed border-gray-700 rounded-2xl p-8 flex flex-col items-center mb-4 cursor-pointer hover:border-purple-500/50 transition-all"
                  onClick={() => document.getElementById("fileInput")?.click()}>
                  <Camera size={32} className="text-gray-500 mb-2" />
                  <span className="text-sm text-gray-400">{t.addPhoto}</span>
                  <input id="fileInput" type="file" accept="image/*" className="hidden" />
                </div>
                <textarea value={newCaption} onChange={e => setNewCaption(e.target.value)}
                  placeholder={t.writeCaption}
                  className="w-full bg-gray-800 border border-gray-700 rounded-xl p-3 text-sm text-white placeholder-gray-500 resize-none h-20 focus:outline-none focus:border-purple-500 mb-4" />
                <button onClick={createPost}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 font-bold flex items-center justify-center gap-2">
                  <Send size={16} /> {t.post}
                </button>
              </div>
            </div>
          )}

          {/* Feed */}
          <div className="px-5 space-y-4">
            {sortedPosts.map(post => (
              <div key={post.id} className="bg-gray-900/80 backdrop-blur border border-gray-800 rounded-2xl overflow-hidden">
                {/* Post Header */}
                <div className="flex items-center gap-3 p-4 pb-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-lg">
                    {post.avatar}
                  </div>
                  <div>
                    <span className="font-semibold text-sm">{post.user}</span>
                    <span className="text-xs text-gray-500 block">{post.time}</span>
                  </div>
                </div>
                {/* Post Image Placeholder */}
                <div className={`h-64 bg-gradient-to-br ${post.gradient} flex items-center justify-center`}>
                  <ImageIcon size={48} className="text-white/30" />
                </div>
                {/* Actions */}
                <div className="p-4">
                  <div className="flex items-center gap-5 mb-3">
                    <button onClick={() => toggleLike(post.id)} className="flex items-center gap-1.5 text-sm">
                      <Heart size={20} className={likedPosts[post.id] ? "text-red-500" : "text-gray-400"}
                        fill={likedPosts[post.id] ? "currentColor" : "none"} />
                      <span className="text-gray-400">{post.likes + (likedPosts[post.id] ? 1 : 0)}</span>
                    </button>
                    <button className="flex items-center gap-1.5 text-sm text-gray-400">
                      <MessageCircle size={20} /> {post.comments}
                    </button>
                    <button onClick={() => setShowShareMenu(post.id)} className="flex items-center gap-1.5 text-sm text-gray-400 ml-auto">
                      <Share2 size={20} />
                    </button>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">{post.caption}</p>
                </div>

                {/* Share Menu */}
                {showShareMenu === post.id && (
                  <div className="fixed inset-0 z-50 bg-black/60 flex items-end justify-center" onClick={() => setShowShareMenu(null)}>
                    <div className="bg-gray-900 w-full max-w-md rounded-t-3xl p-6" onClick={e => e.stopPropagation()}>
                      <h3 className="text-lg font-bold mb-4 text-center">{t.shareOn}</h3>
                      <div className="grid grid-cols-5 gap-4 mb-6">
                        {[
                          { name: "Instagram", icon: <Instagram size={24} />, key: "instagram", color: "bg-gradient-to-br from-purple-600 to-pink-500" },
                          { name: "TikTok", icon: <Play size={24} />, key: "tiktok", color: "bg-gray-800" },
                          { name: "Pinterest", icon: <BookOpen size={24} />, key: "pinterest", color: "bg-red-600" },
                          { name: "X", icon: <Twitter size={24} />, key: "twitter", color: "bg-gray-800" },
                          { name: linkCopied ? "Copied!" : "Copy", icon: linkCopied ? <Check size={24} /> : <Copy size={24} />, key: "copy", color: "bg-gray-700" }
                        ].map(s => (
                          <button key={s.key} onClick={() => handleShare(s.key, "braid")}
                            className="flex flex-col items-center gap-2">
                            <div className={`w-14 h-14 rounded-2xl ${s.color} flex items-center justify-center`}>{s.icon}</div>
                            <span className="text-xs text-gray-400">{s.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ─── PROFILE PAGE ──────────────────────────────────────────── */}
      {currentPage === "profile" && (
        <div style={{ animation: "fadeIn 0.3s ease-out" }}>
          {/* Header */}
          <div className="bg-gradient-to-br from-purple-900 to-fuchsia-900 px-5 pt-12 pb-8 text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-4xl mx-auto mb-3 ring-4 ring-purple-500/50">
              🌟
            </div>
            <h2 className="text-xl font-bold">BraidLover</h2>
            <p className="text-purple-300 text-sm">@braidlover</p>
            {isPro && (
              <span className="inline-flex items-center gap-1 mt-2 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full text-xs font-bold">
                <Crown size={12} /> PRO Member
              </span>
            )}
            <div className="flex justify-center gap-8 mt-5">
              {[
                { label: t.posts, value: myPosts.length + 12 },
                { label: t.followers, value: "1.2K" },
                { label: t.following, value: 284 }
              ].map(stat => (
                <div key={stat.label} className="text-center">
                  <div className="text-lg font-bold">{stat.value}</div>
                  <div className="text-xs text-purple-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="px-5 mt-4">
            <div className="flex gap-1 bg-gray-900 rounded-xl p-1 mb-4">
              {["posts", "saved", "achievements"].map(tab => (
                <button key={tab} onClick={() => setProfileTab(tab)}
                  className={`flex-1 py-2 rounded-lg text-xs font-medium transition-all ${
                    profileTab === tab ? "bg-gradient-to-r from-purple-600 to-pink-600" : "text-gray-500"
                  }`}>
                  {tab === "posts" ? t.myPosts : tab === "saved" ? t.savedTutorials : t.achievements}
                </button>
              ))}
            </div>
          </div>

          {/* Posts Grid */}
          {profileTab === "posts" && (
            <div className="px-5 grid grid-cols-3 gap-1.5">
              {[...myPosts, ...communityPosts.slice(0, 6)].map((post, i) => (
                <div key={i} className={`aspect-square bg-gradient-to-br ${post.gradient} rounded-xl flex items-center justify-center`}>
                  <ImageIcon size={24} className="text-white/30" />
                </div>
              ))}
            </div>
          )}

          {/* Saved Tutorials */}
          {profileTab === "saved" && (
            <div className="px-5 space-y-3">
              {tutorials.filter(t => savedTutorials.includes(t.id)).map(tut => (
                <button key={tut.id} onClick={() => setSelectedTutorial(tut)}
                  className="w-full bg-gray-900 border border-gray-800 rounded-2xl p-4 flex items-center gap-3 text-left">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tut.gradient} flex items-center justify-center text-xl flex-shrink-0`}>
                    {braidCategories.find(c => c.name === tut.category)?.emoji}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm">{tut.title}</h3>
                    <span className="text-xs text-gray-500">{tut.difficulty} • {tut.time}m</span>
                  </div>
                  <Bookmark size={16} className="text-pink-400" fill="currentColor" />
                </button>
              ))}
            </div>
          )}

          {/* Achievements */}
          {profileTab === "achievements" && (
            <div className="px-5 grid grid-cols-2 gap-3">
              {userAchievements.map(a => (
                <div key={a.id}
                  className={`bg-gray-900 border rounded-2xl p-4 text-center ${
                    a.earned ? "border-amber-500/30" : "border-gray-800 opacity-50"
                  }`}>
                  <span className="text-3xl block mb-2">{a.icon}</span>
                  <h4 className="font-semibold text-sm">{a.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">{a.desc}</p>
                  {a.earned && <span className="inline-block mt-2 text-xs text-amber-400 font-medium">Earned!</span>}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ─── PREMIUM PAGE ──────────────────────────────────────────── */}
      {currentPage === "premium" && (
        <div style={{ animation: "fadeIn 0.3s ease-out" }}>
          {/* Hero */}
          <div className="bg-gradient-to-br from-amber-900/50 via-purple-900 to-fuchsia-900 px-5 pt-12 pb-8 text-center relative overflow-hidden">
            <div className="absolute top-10 right-10 w-32 h-32 bg-amber-400/10 rounded-full blur-3xl" />
            <Crown size={48} className="text-amber-400 mx-auto mb-3" />
            <h1 className="text-3xl font-black mb-2">Go Pro</h1>
            <p className="text-purple-200 text-sm max-w-xs mx-auto">Unlock every tutorial, exclusive styles, and premium community features</p>
          </div>

          <div className="px-5 -mt-2">
            {/* Billing Toggle */}
            <div className="flex gap-1 bg-gray-900 rounded-xl p-1 mb-6 max-w-xs mx-auto">
              {["monthly", "annually"].map(cycle => (
                <button key={cycle} onClick={() => setBillingCycle(cycle)}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    billingCycle === cycle ? "bg-gradient-to-r from-amber-500 to-orange-500 text-black" : "text-gray-500"
                  }`}>
                  {cycle === "monthly" ? t.monthly : t.annually}
                  {cycle === "annually" && <span className="text-xs ml-1">(-50%)</span>}
                </button>
              ))}
            </div>

            {/* Pricing Cards */}
            <div className="space-y-4 mb-6">
              {/* Free */}
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5">
                <h3 className="text-lg font-bold mb-1">{t.freePlan}</h3>
                <p className="text-2xl font-black">$0<span className="text-sm text-gray-500 font-normal">{t.perMonth}</span></p>
                <div className="mt-4 space-y-2">
                  {["5 free tutorials", "Community access", "Basic sharing", "Ad-supported"].map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm text-gray-400">
                      <Check size={14} className="text-gray-600" /> {f}
                    </div>
                  ))}
                </div>
                <button className="w-full mt-4 py-2.5 rounded-xl border border-gray-700 text-gray-400 text-sm font-medium">
                  {t.currentPlan}
                </button>
              </div>

              {/* Pro */}
              <div className="bg-gradient-to-b from-gray-900 to-gray-900 border-2 border-amber-500/50 rounded-2xl p-5 relative">
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full text-xs font-bold text-black">
                  {t.mostPopular}
                </div>
                <h3 className="text-lg font-bold mb-1 mt-2 flex items-center gap-2">
                  <Crown size={18} className="text-amber-400" /> {t.proPlan}
                </h3>
                <p className="text-3xl font-black text-amber-400">
                  {billingCycle === "monthly" ? "$9.99" : "$59.99"}
                  <span className="text-sm text-gray-500 font-normal">{billingCycle === "monthly" ? t.perMonth : t.perYear}</span>
                </p>
                <div className="mt-4 space-y-2">
                  {[
                    "All 50+ premium tutorials",
                    "Exclusive braid styles",
                    "No ads ever",
                    "Early access to new content",
                    "Pro community badge",
                    "Priority support",
                    "Download tutorials offline",
                    "Custom style collections"
                  ].map(f => (
                    <div key={f} className="flex items-center gap-2 text-sm">
                      <Check size={14} className="text-amber-400" /> {f}
                    </div>
                  ))}
                </div>
                <button onClick={() => { setShowPayment(true); setPaymentStep("form"); }}
                  className="w-full mt-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold flex items-center justify-center gap-2 shadow-lg shadow-amber-500/30">
                  <Zap size={16} /> {t.startFreeTrial}
                </button>
              </div>
            </div>
          </div>

          {/* Payment Modal */}
          {showPayment && (
            <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => paymentStep !== "processing" && setShowPayment(false)}>
              <div className="bg-gray-900 w-full max-w-sm rounded-3xl p-6 border border-gray-800" onClick={e => e.stopPropagation()}>
                {paymentStep === "form" && (
                  <>
                    <div className="flex items-center justify-between mb-5">
                      <h3 className="text-lg font-bold">{t.paymentTitle}</h3>
                      <button onClick={() => setShowPayment(false)}><X size={20} className="text-gray-400" /></button>
                    </div>
                    <div className="bg-gray-800/50 rounded-xl p-3 mb-5 flex items-center justify-between">
                      <div>
                        <span className="text-sm font-medium">BraidVibe Pro</span>
                        <span className="text-xs text-gray-500 block">{billingCycle === "monthly" ? "Monthly" : "Annual"} plan</span>
                      </div>
                      <span className="text-lg font-bold text-amber-400">{billingCycle === "monthly" ? "$9.99" : "$59.99"}</span>
                    </div>
                    <div className="space-y-3 mb-5">
                      <div>
                        <label className="text-xs text-gray-400 mb-1 block">{t.nameOnCard}</label>
                        <input type="text" placeholder="Jane Smith" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500" />
                      </div>
                      <div>
                        <label className="text-xs text-gray-400 mb-1 block">{t.cardNumber}</label>
                        <div className="relative">
                          <input type="text" placeholder="4242 4242 4242 4242" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500" />
                          <CreditCard size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500" />
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="flex-1">
                          <label className="text-xs text-gray-400 mb-1 block">{t.expiry}</label>
                          <input type="text" placeholder="12/28" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500" />
                        </div>
                        <div className="flex-1">
                          <label className="text-xs text-gray-400 mb-1 block">{t.cvc}</label>
                          <input type="text" placeholder="123" className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500" />
                        </div>
                      </div>
                    </div>
                    <button onClick={processPayment}
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold text-sm">
                      {t.payNow} — {billingCycle === "monthly" ? "$9.99" : "$59.99"}
                    </button>
                  </>
                )}

                {paymentStep === "processing" && (
                  <div className="text-center py-10">
                    <div className="w-12 h-12 rounded-full border-4 border-purple-500 border-t-transparent mx-auto mb-4"
                      style={{ animation: "spin 1s linear infinite" }} />
                    <p className="text-gray-300">{t.processing}</p>
                  </div>
                )}

                {paymentStep === "success" && (
                  <div className="text-center py-6">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-4"
                      style={{ animation: "scaleIn 0.5s ease-out" }}>
                      <Check size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{t.successTitle}</h3>
                    <p className="text-gray-400 text-sm mb-6">{t.successMessage}</p>
                    <button onClick={() => { setShowPayment(false); setCurrentPage("explore"); }}
                      className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 font-bold">
                      {t.done}
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ─── BOTTOM NAVIGATION ─────────────────────────────────────── */}
      <nav className="fixed bottom-0 left-0 right-0 bg-gray-950/95 backdrop-blur border-t border-gray-800 px-2 pb-1 pt-1 z-40">
        <div className="flex justify-around max-w-md mx-auto">
          {[
            { id: "home", icon: Home, label: t.home },
            { id: "explore", icon: Search, label: t.explore },
            { id: "community", icon: Users, label: t.community },
            { id: "profile", icon: User, label: t.profile },
            { id: "premium", icon: Crown, label: t.premium }
          ].map(item => (
            <button key={item.id} onClick={() => setCurrentPage(item.id)}
              className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all ${
                currentPage === item.id
                  ? "text-purple-400"
                  : "text-gray-600"
              }`}>
              <item.icon size={20} className={currentPage === item.id ? "text-purple-400" : ""} />
              <span className="text-xs mt-0.5 font-medium">{item.label}</span>
              {currentPage === item.id && (
                <div className="w-1 h-1 rounded-full bg-purple-400 mt-0.5" />
              )}
            </button>
          ))}
        </div>
      </nav>

      {/* ─── Global Styles ─────────────────────────────────────────── */}
      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes scaleIn { from { transform: scale(0); } to { transform: scale(1); } }
        * { -webkit-tap-highlight-color: transparent; }
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
