import React, { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard, BookOpen, Bot, Brain, TrendingUp, BarChart2,
  Trophy, Calendar, FileText, Settings, Search, Bell, User,
  Flame, Zap, Target, Clock, Star, Award, Play, Upload, Mic,
  Send, Menu, X, Plus, Check, Lock, Gift, Folder, Tag, Pin,
  Sun, Moon, Shield, CreditCard, Edit3, CheckCircle, Circle,
  ChevronRight, Sparkles, GraduationCap, Timer, Pause, RotateCcw,
  Hash, Globe, BookMarked, Code, ArrowRight, Lightbulb, Users,
  ChevronDown, LogOut, Volume2, Coffee, Bookmark, RefreshCw,
  Image as ImgIcon, TrendingDown
} from "lucide-react";
import {
  AreaChart, Area, BarChart, Bar, RadarChart, Radar,
  PolarGrid, PolarAngleAxis, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, LineChart, Line
} from "recharts";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "courses", label: "My Courses", icon: BookOpen },
  { id: "ai-tutor", label: "AI Tutor", icon: Bot },
  { id: "quizzes", label: "Quizzes", icon: Brain },
  { id: "progress", label: "Progress", icon: TrendingUp },
  { id: "analytics", label: "Analytics", icon: BarChart2 },
  { id: "achievements", label: "Achievements", icon: Trophy },
  { id: "planner", label: "Study Planner", icon: Calendar },
  { id: "notes", label: "Notes", icon: FileText },
  { id: "settings", label: "Settings", icon: Settings },
];

const WEEKLY_DATA = [
  { day: "Mon", hours: 2.5, target: 3 },
  { day: "Tue", hours: 3.8, target: 3 },
  { day: "Wed", hours: 1.2, target: 3 },
  { day: "Thu", hours: 4.5, target: 3 },
  { day: "Fri", hours: 3.2, target: 3 },
  { day: "Sat", hours: 5.0, target: 3 },
  { day: "Sun", hours: 2.8, target: 3 },
];

const RADAR_DATA = [
  { subject: "Math", score: 85 },
  { subject: "Science", score: 72 },
  { subject: "History", score: 90 },
  { subject: "English", score: 68 },
  { subject: "CS", score: 95 },
  { subject: "Art", score: 60 },
];

const SUBJECT_BARS = [
  { subject: "CS", score: 95, fill: "#7c5cfc" },
  { subject: "History", score: 90, fill: "#4f8ef7" },
  { subject: "Math", score: 85, fill: "#22d3ee" },
  { subject: "Science", score: 72, fill: "#22c55e" },
  { subject: "English", score: 68, fill: "#f59e0b" },
];

const MONTHLY_DATA = [
  { month: "Feb", xp: 1200, hours: 28 },
  { month: "Mar", xp: 1800, hours: 35 },
  { month: "Apr", xp: 1400, hours: 30 },
  { month: "May", xp: 2200, hours: 48 },
  { month: "Jun", xp: 2800, hours: 52 },
  { month: "Jul", xp: 1900, hours: 38 },
];

const COURSES = [
  {
    id: 1,
    title: "Advanced Machine Learning",
    instructor: "Dr. Sarah Chen",
    progress: 78,
    duration: "42h 30m",
    difficulty: "Advanced",
    diffColor: "text-rose-400 bg-rose-400/10",
    lastOpened: "2h ago",
    category: "AI",
    thumb: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 2,
    title: "Full-Stack Web Development",
    instructor: "Mark Rivera",
    progress: 45,
    duration: "68h 15m",
    difficulty: "Intermediate",
    diffColor: "text-amber-400 bg-amber-400/10",
    lastOpened: "Yesterday",
    category: "Dev",
    thumb: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 3,
    title: "UX Design Fundamentals",
    instructor: "Priya Nair",
    progress: 100,
    duration: "24h 00m",
    difficulty: "Beginner",
    diffColor: "text-emerald-400 bg-emerald-400/10",
    lastOpened: "3 days ago",
    category: "Design",
    thumb: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 4,
    title: "Data Structures & Algorithms",
    instructor: "Prof. James Wu",
    progress: 62,
    duration: "36h 45m",
    difficulty: "Advanced",
    diffColor: "text-rose-400 bg-rose-400/10",
    lastOpened: "1h ago",
    category: "CS",
    thumb: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 5,
    title: "Calculus for Engineers",
    instructor: "Dr. Emma Frost",
    progress: 30,
    duration: "52h 20m",
    difficulty: "Intermediate",
    diffColor: "text-amber-400 bg-amber-400/10",
    lastOpened: "5 days ago",
    category: "Math",
    thumb: "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400&h=220&fit=crop&auto=format",
  },
  {
    id: 6,
    title: "Quantum Computing Basics",
    instructor: "Dr. Alan Harper",
    progress: 15,
    duration: "18h 00m",
    difficulty: "Beginner",
    diffColor: "text-emerald-400 bg-emerald-400/10",
    lastOpened: "1 week ago",
    category: "Physics",
    thumb: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=220&fit=crop&auto=format",
  },
];

const QUIZZES = [
  { id: 1, title: "Machine Learning Fundamentals", subject: "AI", difficulty: "Hard", diffColor: "text-rose-400 bg-rose-400/10", time: "20 min", questions: 25, xp: 500 },
  { id: 2, title: "JavaScript & ES6+ Features", subject: "Dev", difficulty: "Medium", diffColor: "text-amber-400 bg-amber-400/10", time: "15 min", questions: 20, xp: 350 },
  { id: 3, title: "Linear Algebra Review", subject: "Math", difficulty: "Hard", diffColor: "text-rose-400 bg-rose-400/10", time: "25 min", questions: 30, xp: 600 },
  { id: 4, title: "History of Computing", subject: "CS", difficulty: "Easy", diffColor: "text-emerald-400 bg-emerald-400/10", time: "10 min", questions: 15, xp: 200 },
];

const ACHIEVEMENTS_DATA = [
  { id: 1, title: "First Steps", desc: "Complete your first lesson", icon: "🎯", earned: true, xp: 50 },
  { id: 2, title: "Week Warrior", desc: "7-day study streak", icon: "🔥", earned: true, xp: 200 },
  { id: 3, title: "Quiz Master", desc: "Score 100% on any quiz", icon: "⚡", earned: true, xp: 300 },
  { id: 4, title: "Night Owl", desc: "Study after midnight", icon: "🦉", earned: true, xp: 100 },
  { id: 5, title: "Scholar", desc: "Complete 10 courses", icon: "🎓", earned: false, xp: 1000 },
  { id: 6, title: "Legend", desc: "Reach Level 50", icon: "👑", earned: false, xp: 5000 },
  { id: 7, title: "Socialite", desc: "Top 3 on leaderboard", icon: "🏆", earned: false, xp: 750 },
  { id: 8, title: "Speed Demon", desc: "Complete quiz in under 5 min", icon: "💨", earned: false, xp: 400 },
];

const LEADERBOARD = [
  { rank: 1, name: "Maya Patel", xp: 12840, avatar: "MP", level: 42 },
  { rank: 2, name: "James Liu", xp: 11200, avatar: "JL", level: 38 },
  { rank: 3, name: "Alex Johnson", xp: 9650, avatar: "AJ", level: 34, isMe: true },
  { rank: 4, name: "Sofia Russo", xp: 8900, avatar: "SR", level: 31 },
  { rank: 5, name: "Omar Hassan", xp: 7400, avatar: "OH", level: 28 },
];

const TASKS = [
  { id: 1, title: "Review Chapter 8: Neural Networks", done: false, priority: "High", due: "Today" },
  { id: 2, title: "Complete DSA assignment #3", done: false, priority: "High", due: "Tomorrow" },
  { id: 3, title: "Watch UX Design lecture 12", done: true, priority: "Medium", due: "Today" },
  { id: 4, title: "Practice 20 Leetcode problems", done: false, priority: "Medium", due: "Wed" },
  { id: 5, title: "Read research paper on transformers", done: true, priority: "Low", due: "Thu" },
];

const NOTES_DATA = [
  { id: 1, title: "ML Study Notes — Week 3", preview: "Gradient descent, backpropagation, activation functions...", tags: ["ML", "AI"], pinned: true, updated: "2h ago", folder: "AI" },
  { id: 2, title: "JavaScript Async/Await Patterns", preview: "Promise chains vs async/await — practical examples...", tags: ["JS", "Dev"], pinned: false, updated: "Yesterday", folder: "Dev" },
  { id: 3, title: "Linear Algebra Cheat Sheet", preview: "Matrix operations, eigenvalues, dot products...", tags: ["Math"], pinned: true, updated: "3 days ago", folder: "Math" },
  { id: 4, title: "UX Heuristics Reference", preview: "Nielsen's 10 heuristics, Gestalt principles...", tags: ["Design", "UX"], pinned: false, updated: "1 week ago", folder: "Design" },
];

const INITIAL_MESSAGES = [
  { id: 1, role: "assistant", content: "Hello, Alex! 👋 I'm your AdaptIQ AI Tutor. I can help you understand complex topics, generate quizzes, create flashcards, or analyze your study materials. What would you like to explore today?" },
  { id: 2, role: "user", content: "Can you explain the concept of gradient descent in simple terms?" },
  { id: 3, role: "assistant", content: "Great question! Imagine you're hiking in the mountains and want to reach the valley (the lowest point). Gradient descent is like always taking a step in the steepest downhill direction.\n\nIn machine learning:\n• **The mountain** = your loss function (how wrong your model is)\n• **The valley** = minimum loss (your model is most accurate)\n• **Step size** = learning rate — too large and you overshoot, too small and it takes forever\n\nMathematically: θ = θ - α·∇J(θ)\n\nWhere α is the learning rate and ∇J(θ) is the gradient. Want me to generate a quiz on this topic?" },
];

// ─── Utility Components ───────────────────────────────────────────────────────

const G = "backdrop-blur-xl border rounded-2xl";
const gStyle = { background: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.08)" };
const gStyleMed = { background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.10)" };

function GlassCard({ children, className = "", style = {}, onClick }: { children: React.ReactNode; className?: string; style?: React.CSSProperties; onClick?: () => void }) {
  return (
    <div className={`${G} ${className}`} style={{ ...gStyle, ...style }} onClick={onClick}>
      {children}
    </div>
  );
}

function CircularProgress({ value, size = 120, stroke = 8 }: { value: number; size?: number; stroke?: number }) {
  const r = (size - stroke) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ - (value / 100) * circ;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} />
      <circle
        cx={size / 2} cy={size / 2} r={r} fill="none"
        stroke="url(#pg)" strokeWidth={stroke} strokeLinecap="round"
        strokeDasharray={circ} strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 0.8s ease" }}
      />
      <defs>
        <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#7c5cfc" />
          <stop offset="100%" stopColor="#4f8ef7" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function PBar({ value, color = "#7c5cfc", className = "" }: { value: number; color?: string; className?: string }) {
  return (
    <div className={`h-1.5 rounded-full overflow-hidden ${className}`} style={{ background: "rgba(255,255,255,0.08)" }}>
      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${value}%`, background: `linear-gradient(90deg, ${color}, ${color}cc)` }} />
    </div>
  );
}

function Chip({ label, className = "" }: { label: string; className?: string }) {
  return <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${className}`}>{label}</span>;
}

const ChartTooltipStyle = { background: "rgba(12,12,35,0.95)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "8px 14px" };

// ─── Sidebar ─────────────────────────────────────────────────────────────────

function Sidebar({ page, setPage, mobile = false }: { page: string; setPage: (p: string) => void; mobile?: boolean }) {
  return (
    <div
      className="h-screen flex flex-col overflow-hidden"
      style={{ width: 280, background: "rgba(7,7,26,0.95)", borderRight: "1px solid rgba(255,255,255,0.06)", backdropFilter: "blur(24px)" }}
    >
      {/* Logo */}
      <div className="p-6 pb-4 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <span className="text-xl font-bold text-white tracking-tight">AdaptIQ</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-2 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = page === id;
          return (
            <button
              key={id}
              onClick={() => setPage(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 mb-1 rounded-xl transition-all duration-200 text-sm font-medium text-left group
                ${active ? "text-white" : "text-muted-foreground hover:text-white hover:bg-white/5"}`}
              style={active ? { background: "linear-gradient(135deg,rgba(124,92,252,0.25),rgba(79,142,247,0.15))", border: "1px solid rgba(124,92,252,0.3)" } : {}}
            >
              <Icon className={`w-4.5 h-4.5 shrink-0 transition-colors ${active ? "text-primary" : "group-hover:text-white"}`} style={{ width: 18, height: 18 }} />
              {label}
              {active && <ChevronRight className="w-3.5 h-3.5 ml-auto text-primary/60" />}
            </button>
          );
        })}
      </nav>

      {/* User */}
      <div className="p-4" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-center gap-3 px-2">
          <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold shrink-0" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
            AJ
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">Alex Johnson</p>
            <p className="text-xs text-muted-foreground">Level 34 · 9,650 XP</p>
          </div>
          <LogOut className="w-4 h-4 text-muted-foreground hover:text-white cursor-pointer transition-colors shrink-0" />
        </div>
      </div>
    </div>
  );
}

// ─── TopBar ───────────────────────────────────────────────────────────────────

function TopBar({ onMenuClick, page, setPage }: { onMenuClick: () => void; page: string; setPage: (p: string) => void }) {
  const label = NAV_ITEMS.find(n => n.id === page)?.label ?? "Dashboard";
  const [search, setSearch] = useState("");
  return (
    <div className="shrink-0 flex items-center gap-4 px-6" style={{ height: 72, borderBottom: "1px solid rgba(255,255,255,0.06)", background: "rgba(7,7,26,0.7)", backdropFilter: "blur(16px)" }}>
      <button onClick={onMenuClick} className="lg:hidden text-muted-foreground hover:text-white transition-colors">
        <Menu className="w-5 h-5" />
      </button>
      <div>
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-widest">AdaptIQ LMS</p>
        <h2 className="text-lg font-semibold text-white leading-tight">{label}</h2>
      </div>
      <div className="flex-1 flex justify-center max-w-md mx-auto">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text" placeholder="Search courses, topics, notes..." value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl text-white placeholder-muted-foreground outline-none transition-all"
            style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }}
          />
        </div>
      </div>
      <div className="flex items-center gap-2 ml-auto">
        <button className="relative w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:text-white transition-all hover:bg-white/5">
          <Bell className="w-5 h-5" />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary" />
        </button>
        <button onClick={() => setPage("settings")} className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
          AJ
        </button>
      </div>
    </div>
  );
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

function Dashboard({ setPage }: { setPage: (p: string) => void }) {
  const STATS = [
    { label: "Learning Streak", value: "23 days", icon: Flame, color: "#f97316", bg: "rgba(249,115,22,0.12)", trend: "+3" },
    { label: "Total XP", value: "9,650", icon: Zap, color: "#7c5cfc", bg: "rgba(124,92,252,0.12)", trend: "+450" },
    { label: "Quiz Accuracy", value: "87.4%", icon: Target, color: "#22c55e", bg: "rgba(34,197,94,0.12)", trend: "+2.1%" },
    { label: "Study Hours", value: "142h", icon: Clock, color: "#4f8ef7", bg: "rgba(79,142,247,0.12)", trend: "+5h" },
    { label: "Class Rank", value: "#3", icon: Trophy, color: "#f59e0b", bg: "rgba(245,158,11,0.12)", trend: "↑2" },
    { label: "Completed", value: "3 courses", icon: GraduationCap, color: "#22d3ee", bg: "rgba(34,211,238,0.12)", trend: "+1" },
  ];

  const ACTIVITY = [
    { action: "Completed Chapter 7: CNNs", course: "Machine Learning", time: "35 min ago", icon: CheckCircle, color: "#22c55e" },
    { action: "Scored 94% on JS Quiz", course: "Web Dev", time: "2h ago", icon: Brain, color: "#7c5cfc" },
    { action: "Earned 'Quiz Master' badge", course: "Achievement", time: "2h ago", icon: Award, color: "#f59e0b" },
    { action: "Watched Lecture 11: UX Flows", course: "UX Design", time: "Yesterday", icon: Play, color: "#4f8ef7" },
  ];

  const DEADLINES = [
    { title: "ML Assignment #4", course: "Machine Learning", due: "Today, 11:59 PM", urgency: "urgent" },
    { title: "DSA Problem Set", course: "Data Structures", due: "Tomorrow", urgency: "soon" },
    { title: "UX Case Study", course: "UX Design", due: "Jul 5", urgency: "normal" },
    { title: "Calculus Midterm", course: "Mathematics", due: "Jul 8", urgency: "normal" },
  ];

  return (
    <div className="space-y-6">
      {/* Hero */}
      <GlassCard className="p-7 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-80 h-80 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle,rgba(124,92,252,0.18),transparent 70%)" }} />
        <div className="absolute right-40 bottom-0 w-48 h-48 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle,rgba(79,142,247,0.12),transparent 70%)" }} />
        <div className="flex flex-col lg:flex-row lg:items-center gap-8 relative">
          <div className="flex-1">
            <p className="text-muted-foreground text-sm font-medium mb-1">Good morning 👋</p>
            <h1 className="text-3xl lg:text-4xl font-bold text-white mb-2">Alex Johnson</h1>
            <div className="flex items-center gap-2 mb-3">
              <Flame className="w-4 h-4 text-orange-400" />
              <span className="text-orange-400 font-semibold text-sm">23-day streak</span>
              <span className="text-muted-foreground text-sm">— Keep the momentum!</span>
            </div>
            <p className="text-muted-foreground text-sm italic max-w-md">"Success is the sum of small efforts, repeated day in and day out." — Robert Collier</p>
            <div className="flex flex-wrap gap-3 mt-6">
              <button onClick={() => setPage("courses")} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90 active:scale-95" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
                <Play className="w-4 h-4" /> Continue Learning
              </button>
              <button onClick={() => setPage("ai-tutor")} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:bg-white/10" style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)" }}>
                <Bot className="w-4 h-4 text-primary" /> Ask AI Tutor
              </button>
            </div>
          </div>
          {/* Goal ring */}
          <div className="flex flex-col items-center gap-2">
            <div className="relative">
              <CircularProgress value={72} size={148} stroke={9} />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-bold text-white">72%</span>
                <span className="text-xs text-muted-foreground">Daily Goal</span>
              </div>
            </div>
            <div className="text-center">
              <p className="text-xl font-bold text-white">450 <span className="text-primary text-sm font-semibold">XP</span></p>
              <p className="text-xs text-muted-foreground">earned today · target 625</p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {STATS.map(({ label, value, icon: Icon, color, bg, trend }) => (
          <GlassCard key={label} className="p-4 flex flex-col gap-3 hover:border-white/15 transition-all cursor-default">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: bg }}>
                <Icon className="w-4.5 h-4.5" style={{ color, width: 18, height: 18 }} />
              </div>
              <span className="text-xs font-medium" style={{ color }}>{trend}</span>
            </div>
            <div>
              <p className="text-xl font-bold text-white">{value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Area chart */}
        <GlassCard className="p-5 lg:col-span-3">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-white">Weekly Study Hours</h3>
              <p className="text-xs text-muted-foreground mt-0.5">This week vs. target</p>
            </div>
            <Chip label="This week" className="text-primary bg-primary/10" />
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <AreaChart data={WEEKLY_DATA}>
              <defs>
                <linearGradient id="gradH" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c5cfc" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7c5cfc" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradT" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f8ef7" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#4f8ef7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ChartTooltipStyle} labelStyle={{ color: "#e8e8f4" }} itemStyle={{ color: "#c4c4e0" }} />
              <Area type="monotone" dataKey="hours" stroke="#7c5cfc" strokeWidth={2.5} fill="url(#gradH)" dot={{ fill: "#7c5cfc", strokeWidth: 0, r: 4 }} activeDot={{ r: 6, fill: "#7c5cfc" }} name="Hours" />
              <Area type="monotone" dataKey="target" stroke="#4f8ef7" strokeWidth={1.5} strokeDasharray="5 5" fill="url(#gradT)" name="Target" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Radar chart */}
        <GlassCard className="p-5 lg:col-span-2">
          <div className="mb-5">
            <h3 className="font-semibold text-white">Knowledge Score</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Subject proficiency</p>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <RadarChart data={RADAR_DATA}>
              <PolarGrid stroke="rgba(255,255,255,0.07)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#7878a0", fontSize: 11 }} />
              <Radar name="Score" dataKey="score" stroke="#7c5cfc" fill="#7c5cfc" fillOpacity={0.25} strokeWidth={2} />
              <Tooltip contentStyle={ChartTooltipStyle} labelStyle={{ color: "#e8e8f4" }} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Subject bars + Activity + Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Bar chart */}
        <GlassCard className="p-5">
          <h3 className="font-semibold text-white mb-1">Subject Performance</h3>
          <p className="text-xs text-muted-foreground mb-5">Average quiz scores</p>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={SUBJECT_BARS} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="subject" tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={ChartTooltipStyle} labelStyle={{ color: "#e8e8f4" }} />
              <Bar dataKey="score" radius={[6, 6, 0, 0]} fill="#7c5cfc" name="Score" />
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Recent Activity */}
        <GlassCard className="p-5">
          <h3 className="font-semibold text-white mb-4">Recent Activity</h3>
          <div className="space-y-3.5">
            {ACTIVITY.map(({ action, course, time, icon: Icon, color }) => (
              <div key={action} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${color}20` }}>
                  <Icon style={{ color, width: 15, height: 15 }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white font-medium leading-snug">{action}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{course} · {time}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Deadlines */}
        <GlassCard className="p-5">
          <h3 className="font-semibold text-white mb-4">Upcoming Deadlines</h3>
          <div className="space-y-3">
            {DEADLINES.map(({ title, course, due, urgency }) => (
              <div key={title} className="flex items-center gap-3 p-3 rounded-xl transition-all hover:bg-white/5" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
                <div className={`w-2 h-2 rounded-full shrink-0 ${urgency === "urgent" ? "bg-rose-400" : urgency === "soon" ? "bg-amber-400" : "bg-emerald-400"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white font-medium truncate">{title}</p>
                  <p className="text-xs text-muted-foreground">{course}</p>
                </div>
                <span className={`text-xs font-medium shrink-0 ${urgency === "urgent" ? "text-rose-400" : urgency === "soon" ? "text-amber-400" : "text-muted-foreground"}`}>{due}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* AI Suggestions */}
      <GlassCard className="p-5">
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb className="w-4.5 h-4.5 text-primary" style={{ width: 18, height: 18 }} />
          <h3 className="font-semibold text-white">AI Suggestions</h3>
          <Chip label="Personalized" className="text-primary bg-primary/10" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { title: "Review backpropagation", desc: "You haven't touched this topic in 5 days", cta: "Start Review", icon: Brain },
            { title: "Practice linear algebra", desc: "Upcoming midterm in 6 days — strengthen this area", cta: "Practice Now", icon: Target },
            { title: "Take JS async quiz", desc: "Reinforce yesterday's lecture with a quick quiz", cta: "Start Quiz", icon: Zap },
            { title: "30-min deep focus session", desc: "Your productivity peaks at 3–5 PM today", cta: "Start Session", icon: Coffee },
          ].map(({ title, desc, cta, icon: Icon }) => (
            <div key={title} className="p-4 rounded-xl transition-all hover:bg-white/5 cursor-pointer" style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
              <Icon className="w-4.5 h-4.5 text-primary mb-2.5" style={{ width: 18, height: 18 }} />
              <p className="text-sm font-semibold text-white mb-1">{title}</p>
              <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{desc}</p>
              <button className="text-xs font-semibold text-primary flex items-center gap-1 hover:gap-2 transition-all">{cta} <ArrowRight className="w-3 h-3" /></button>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

// ─── My Courses ───────────────────────────────────────────────────────────────

function CoursesPage() {
  const [filter, setFilter] = useState<"all" | "progress" | "completed" | "wishlist">("all");
  const [category, setCategory] = useState("All");

  const filtered = COURSES.filter(c => {
    if (filter === "progress") return c.progress > 0 && c.progress < 100;
    if (filter === "completed") return c.progress === 100;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">My Courses</h2>
          <p className="text-sm text-muted-foreground mt-0.5">{COURSES.length} enrolled · 3 in progress</p>
        </div>
        <button className="sm:ml-auto flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
          <Plus className="w-4 h-4" /> Browse Catalog
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex rounded-xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
          {(["all", "progress", "completed", "wishlist"] as const).map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm font-medium capitalize transition-all ${filter === f ? "text-white" : "text-muted-foreground hover:text-white"}`}
              style={filter === f ? { background: "linear-gradient(135deg,rgba(124,92,252,0.3),rgba(79,142,247,0.2))" } : {}}>
              {f === "progress" ? "In Progress" : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        {["All", "AI", "Dev", "Design", "Math", "CS"].map(cat => (
          <button key={cat} onClick={() => setCategory(cat)}
            className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${category === cat ? "text-primary bg-primary/15 border border-primary/30" : "text-muted-foreground hover:text-white"}`}
            style={category !== cat ? { border: "1px solid rgba(255,255,255,0.07)" } : {}}>
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map(course => (
          <GlassCard key={course.id} className="overflow-hidden hover:border-white/15 transition-all cursor-pointer group">
            <div className="relative h-44 overflow-hidden bg-muted">
              <img src={course.thumb} alt={course.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <div className="absolute inset-0" style={{ background: "linear-gradient(to top,rgba(7,7,26,0.8),transparent)" }} />
              <Chip label={course.difficulty} className={`absolute top-3 right-3 ${course.diffColor}`} />
              <Chip label={course.category} className="absolute top-3 left-3 text-white bg-black/40 backdrop-blur-sm" />
            </div>
            <div className="p-5">
              <h3 className="font-semibold text-white leading-snug mb-1 group-hover:text-primary transition-colors">{course.title}</h3>
              <p className="text-xs text-muted-foreground mb-4">{course.instructor} · {course.duration}</p>
              {/* Progress */}
              <div className="mb-4">
                <div className="flex justify-between text-xs mb-2">
                  <span className="text-muted-foreground">Progress</span>
                  <span className={course.progress === 100 ? "text-emerald-400 font-semibold" : "text-primary font-semibold"}>{course.progress}%</span>
                </div>
                <PBar value={course.progress} color={course.progress === 100 ? "#22c55e" : "#7c5cfc"} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Opened {course.lastOpened}</span>
                <button className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all ${course.progress === 100 ? "text-emerald-400 bg-emerald-400/10" : "text-white"}`}
                  style={course.progress !== 100 ? { background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" } : {}}>
                  {course.progress === 100 ? <><Check className="w-3.5 h-3.5" /> Completed</> : <><Play className="w-3.5 h-3.5" /> Continue</>}
                </button>
              </div>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

// ─── AI Tutor ─────────────────────────────────────────────────────────────────

function AiTutorPage() {
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const SUGGESTED = ["Explain neural networks", "Quiz me on calculus", "Help with Python debugging", "Create flashcards for Chapter 7"];

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg = { id: Date.now(), role: "user" as const, content: text };
    setMessages(m => [...m, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages(m => [...m, {
        id: Date.now() + 1, role: "assistant" as const,
        content: `Great question! Based on your current study progress, I can see you're working on "${text}". Let me break this down step by step...\n\n**Key concepts:**\n• Foundation principles\n• Practical applications\n• Common misconceptions to avoid\n\nWould you like me to generate practice problems or create a flashcard set on this topic?`
      }]);
    }, 1800);
  };

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const HISTORY = [
    { id: "h1", title: "Gradient Descent Explained", time: "2h ago" },
    { id: "h2", title: "React Hooks Overview", time: "Yesterday" },
    { id: "h3", title: "Linear Algebra Quiz", time: "2 days ago" },
    { id: "h4", title: "CNN Architecture", time: "3 days ago" },
  ];

  return (
    <div className="flex gap-4 h-[calc(100vh-120px)]">
      {/* History sidebar */}
      <GlassCard className="hidden lg:flex flex-col w-60 shrink-0 overflow-hidden">
        <div className="p-4 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <p className="text-sm font-semibold text-white mb-3">Conversations</p>
          <button className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-medium text-white transition-all" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
            <Plus className="w-4 h-4" /> New Chat
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-2" style={{ scrollbarWidth: "none" }}>
          {HISTORY.map(h => (
            <button key={h.id} className={`w-full text-left p-3 rounded-xl mb-1 transition-all hover:bg-white/5 ${h.id === "h1" ? "bg-white/5 border border-white/10" : ""}`}>
              <p className="text-xs font-medium text-white truncate">{h.title}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{h.time}</p>
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Chat */}
      <GlassCard className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-2 p-4 border-b flex-wrap" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          {[
            { label: "AI Notes", icon: FileText },
            { label: "Quiz Generator", icon: Brain },
            { label: "Flashcards", icon: Bookmark },
            { label: "Code Mode", icon: Code },
          ].map(({ label, icon: Icon }) => (
            <button key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-muted-foreground hover:text-white transition-all hover:bg-white/5" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5" style={{ scrollbarWidth: "none" }}>
          {messages.map(msg => (
            <div key={msg.id} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-sm font-bold ${msg.role === "assistant" ? "" : ""}`}
                style={msg.role === "assistant" ? { background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" } : { background: "linear-gradient(135deg,#1a1a42,#2a2a5a)" }}>
                {msg.role === "assistant" ? <Sparkles className="w-4 h-4 text-white" /> : "AJ"}
              </div>
              <div className={`max-w-[78%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === "user" ? "text-white" : "text-foreground"}`}
                style={msg.role === "assistant"
                  ? { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }
                  : { background: "linear-gradient(135deg,rgba(124,92,252,0.25),rgba(79,142,247,0.15))", border: "1px solid rgba(124,92,252,0.25)" }}>
                {msg.content.split("\n").map((line, i) => (
                  <p key={i} className={i > 0 ? "mt-1.5" : ""}>{line}</p>
                ))}
              </div>
            </div>
          ))}
          {typing && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div className="px-4 py-3 rounded-2xl flex items-center gap-1" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                {[0, 1, 2].map(i => (
                  <span key={i} className="w-2 h-2 rounded-full bg-primary animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggested */}
        <div className="px-4 pb-2 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
          {SUGGESTED.map(s => (
            <button key={s} onClick={() => send(s)} className="shrink-0 px-3 py-1.5 rounded-full text-xs font-medium text-primary transition-all hover:bg-primary/20" style={{ background: "rgba(124,92,252,0.1)", border: "1px solid rgba(124,92,252,0.2)" }}>
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 pt-2">
          <div className="flex items-end gap-2 rounded-2xl p-3" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="flex gap-1.5">
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-white transition-colors hover:bg-white/5"><Mic className="w-4 h-4" /></button>
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-white transition-colors hover:bg-white/5"><Upload className="w-4 h-4" /></button>
              <button className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-white transition-colors hover:bg-white/5"><ImgIcon className="w-4 h-4" /></button>
            </div>
            <textarea
              className="flex-1 bg-transparent text-sm text-white placeholder-muted-foreground resize-none outline-none max-h-28"
              rows={1} placeholder="Ask anything — explain, quiz, summarize..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); } }}
              style={{ lineHeight: "1.5" }}
            />
            <button onClick={() => send(input)} disabled={!input.trim() || typing}
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all disabled:opacity-40"
              style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
              <Send className="w-4 h-4 text-white" />
            </button>
          </div>
          <p className="text-center text-xs text-muted-foreground mt-2">AdaptIQ AI may produce inaccuracies. Verify important information.</p>
        </div>
      </GlassCard>
    </div>
  );
}

// ─── Quizzes ──────────────────────────────────────────────────────────────────

function QuizzesPage() {
  const [result, setResult] = useState<null | { quiz: string; score: number }>(null);

  if (result) {
    const score = result.score;
    const grade = score >= 90 ? "Excellent!" : score >= 75 ? "Great job!" : "Keep practicing!";
    return (
      <div className="max-w-2xl mx-auto space-y-5">
        <button onClick={() => setResult(null)} className="text-sm text-muted-foreground hover:text-white transition-colors flex items-center gap-2">
          ← Back to Quizzes
        </button>
        <GlassCard className="p-8 text-center">
          <p className="text-muted-foreground text-sm mb-2">Quiz Complete</p>
          <h2 className="text-2xl font-bold text-white mb-6">{result.quiz}</h2>
          <div className="relative inline-flex mb-6">
            <CircularProgress value={score} size={160} stroke={12} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-white">{score}%</span>
              <span className="text-xs text-muted-foreground">accuracy</span>
            </div>
          </div>
          <p className="text-xl font-semibold text-primary mb-6">{grade}</p>
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[{ label: "Correct", value: "18/25", color: "#22c55e" }, { label: "Time", value: "14:22", color: "#4f8ef7" }, { label: "XP Earned", value: "+350", color: "#7c5cfc" }].map(({ label, value, color }) => (
              <div key={label} className="p-3 rounded-xl" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <p className="text-lg font-bold" style={{ color }}>{value}</p>
                <p className="text-xs text-muted-foreground">{label}</p>
              </div>
            ))}
          </div>
          <div className="space-y-3 text-left mb-6">
            <div className="p-3 rounded-xl" style={{ background: "rgba(34,197,94,0.08)", border: "1px solid rgba(34,197,94,0.15)" }}>
              <p className="text-sm font-semibold text-emerald-400 mb-1">Strengths</p>
              <p className="text-xs text-muted-foreground">Backpropagation, Activation Functions, Model Evaluation</p>
            </div>
            <div className="p-3 rounded-xl" style={{ background: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)" }}>
              <p className="text-sm font-semibold text-rose-400 mb-1">Needs Work</p>
              <p className="text-xs text-muted-foreground">Regularization techniques, Hyperparameter tuning</p>
            </div>
          </div>
          <div className="flex gap-3 justify-center">
            <button onClick={() => setResult(null)} className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>Try Another Quiz</button>
            <button className="px-5 py-2.5 rounded-xl text-sm font-semibold text-muted-foreground hover:text-white transition-colors" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>View Leaderboard</button>
          </div>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Quizzes</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Test your knowledge and earn XP</p>
      </div>

      {/* Leaderboard strip */}
      <GlassCard className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Trophy className="w-4.5 h-4.5 text-amber-400" style={{ width: 18, height: 18 }} />
            <h3 className="font-semibold text-white">Weekly Leaderboard</h3>
          </div>
          <Chip label="This week" className="text-muted-foreground bg-white/5" />
        </div>
        <div className="flex gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {LEADERBOARD.map(({ rank, name, xp, avatar, level, isMe }) => (
            <div key={name} className={`shrink-0 flex flex-col items-center gap-2 p-3 rounded-xl min-w-[100px] transition-all ${isMe ? "border-primary/40" : ""}`}
              style={{ background: isMe ? "rgba(124,92,252,0.12)" : "rgba(255,255,255,0.04)", border: `1px solid ${isMe ? "rgba(124,92,252,0.4)" : "rgba(255,255,255,0.07)"}` }}>
              <span className="text-xs font-bold" style={{ color: rank === 1 ? "#f59e0b" : rank === 2 ? "#94a3b8" : rank === 3 ? "#cd7c2f" : "#7878a0" }}>#{rank}</span>
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>{avatar}</div>
              <p className="text-xs font-semibold text-white text-center leading-tight">{name.split(" ")[0]}</p>
              <p className="text-xs text-primary font-medium">{(xp / 1000).toFixed(1)}k XP</p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Quiz cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {QUIZZES.map(quiz => (
          <GlassCard key={quiz.id} className="p-5 flex flex-col gap-4 hover:border-white/15 transition-all">
            <div className="flex items-start justify-between">
              <Chip label={quiz.subject} className="text-primary bg-primary/10" />
              <Chip label={quiz.difficulty} className={quiz.diffColor} />
            </div>
            <div>
              <h3 className="font-semibold text-white leading-snug">{quiz.title}</h3>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[{ icon: Clock, val: quiz.time }, { icon: Brain, val: quiz.questions + " Qs" }, { icon: Zap, val: quiz.xp + " XP" }].map(({ icon: Icon, val }) => (
                <div key={val} className="text-center p-2 rounded-lg" style={{ background: "rgba(255,255,255,0.04)" }}>
                  <Icon className="w-3.5 h-3.5 text-muted-foreground mx-auto mb-1" />
                  <p className="text-xs font-semibold text-white">{val}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setResult({ quiz: quiz.title, score: Math.floor(Math.random() * 25) + 70 })}
              className="w-full py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
              Start Quiz
            </button>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

// ─── Progress ─────────────────────────────────────────────────────────────────

function ProgressPage() {
  const SKILLS = [
    { name: "Python", level: 85, color: "#7c5cfc" },
    { name: "Machine Learning", level: 72, color: "#4f8ef7" },
    { name: "Data Analysis", level: 68, color: "#22d3ee" },
    { name: "Web Development", level: 60, color: "#22c55e" },
    { name: "Mathematics", level: 78, color: "#f59e0b" },
  ];

  // Generate heatmap data for 15 weeks × 7 days
  const heatmap = Array.from({ length: 15 }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const v = Math.random();
      return v > 0.6 ? 3 : v > 0.4 ? 2 : v > 0.2 ? 1 : 0;
    })
  );
  const heatColors = ["rgba(255,255,255,0.04)", "rgba(124,92,252,0.25)", "rgba(124,92,252,0.55)", "#7c5cfc"];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Progress</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Track your learning journey</p>
      </div>

      {/* Monthly chart */}
      <GlassCard className="p-5">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h3 className="font-semibold text-white">Monthly Progress</h3>
            <p className="text-xs text-muted-foreground mt-0.5">XP earned per month</p>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={200}>
          <AreaChart data={MONTHLY_DATA}>
            <defs>
              <linearGradient id="gradXP" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c5cfc" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#7c5cfc" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={ChartTooltipStyle} labelStyle={{ color: "#e8e8f4" }} itemStyle={{ color: "#c4c4e0" }} />
            <Area type="monotone" dataKey="xp" stroke="#7c5cfc" strokeWidth={2.5} fill="url(#gradXP)" name="XP" dot={{ fill: "#7c5cfc", strokeWidth: 0, r: 4 }} activeDot={{ r: 6 }} />
          </AreaChart>
        </ResponsiveContainer>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Skill growth */}
        <GlassCard className="p-5">
          <h3 className="font-semibold text-white mb-5">Skill Growth</h3>
          <div className="space-y-4">
            {SKILLS.map(({ name, level, color }) => (
              <div key={name}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-white font-medium">{name}</span>
                  <span className="font-semibold" style={{ color }}>{level}%</span>
                </div>
                <PBar value={level} color={color} />
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Completed topics */}
        <GlassCard className="p-5">
          <h3 className="font-semibold text-white mb-4">Completed Topics</h3>
          <div className="space-y-2.5">
            {[
              { topic: "Supervised Learning", course: "ML", date: "Jun 28" },
              { topic: "React Hooks & Context", course: "Web Dev", date: "Jun 25" },
              { topic: "Matrix Multiplication", course: "Math", date: "Jun 22" },
              { topic: "User Research Methods", course: "UX Design", date: "Jun 20" },
              { topic: "Binary Search Trees", course: "DSA", date: "Jun 18" },
            ].map(({ topic, course, date }) => (
              <div key={topic} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-all" style={{ border: "1px solid rgba(255,255,255,0.05)" }}>
                <CheckCircle className="w-4.5 h-4.5 text-emerald-400 shrink-0" style={{ width: 18, height: 18 }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white font-medium truncate">{topic}</p>
                  <p className="text-xs text-muted-foreground">{course}</p>
                </div>
                <span className="text-xs text-muted-foreground shrink-0">{date}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Heatmap */}
      <GlassCard className="p-5">
        <h3 className="font-semibold text-white mb-5">Activity Heatmap</h3>
        <div className="flex gap-1 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {heatmap.map((week, wi) => (
            <div key={wi} className="flex flex-col gap-1">
              {week.map((intensity, di) => (
                <div key={di} className="w-3.5 h-3.5 rounded-sm transition-all hover:scale-125 cursor-default" title={`${intensity} sessions`} style={{ background: heatColors[intensity] }} />
              ))}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xs text-muted-foreground">Less</span>
          {heatColors.map((c, i) => <div key={i} className="w-3.5 h-3.5 rounded-sm" style={{ background: c }} />)}
          <span className="text-xs text-muted-foreground">More</span>
        </div>
      </GlassCard>
    </div>
  );
}

// ─── Analytics ────────────────────────────────────────────────────────────────

function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Analytics</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Deep insights into your learning patterns</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Avg. Daily Study", value: "3.2h", change: "+0.4h vs last week", up: true },
          { label: "Quiz Pass Rate", value: "91%", change: "+5% vs last month", up: true },
          { label: "Focus Score", value: "78/100", change: "-3 vs last week", up: false },
          { label: "Goal Completion", value: "84%", change: "+12% vs last month", up: true },
        ].map(({ label, value, change, up }) => (
          <GlassCard key={label} className="p-4">
            <p className="text-xs text-muted-foreground font-medium mb-2">{label}</p>
            <p className="text-2xl font-bold text-white mb-1">{value}</p>
            <p className={`text-xs flex items-center gap-1 ${up ? "text-emerald-400" : "text-rose-400"}`}>
              {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {change}
            </p>
          </GlassCard>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard className="p-5">
          <h3 className="font-semibold text-white mb-1">Learning Trend</h3>
          <p className="text-xs text-muted-foreground mb-5">Hours studied per day</p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={WEEKLY_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="day" tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ChartTooltipStyle} labelStyle={{ color: "#e8e8f4" }} />
              <Line type="monotone" dataKey="hours" stroke="#7c5cfc" strokeWidth={2.5} dot={{ fill: "#7c5cfc", strokeWidth: 0, r: 5 }} activeDot={{ r: 7 }} name="Hours" />
              <Line type="monotone" dataKey="target" stroke="#4f8ef7" strokeWidth={1.5} strokeDasharray="5 5" dot={false} name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard className="p-5">
          <h3 className="font-semibold text-white mb-1">Subject Comparison</h3>
          <p className="text-xs text-muted-foreground mb-5">Quiz performance by subject</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={SUBJECT_BARS} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="subject" tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={ChartTooltipStyle} labelStyle={{ color: "#e8e8f4" }} />
              <Bar dataKey="score" radius={[6, 6, 0, 0]} name="Score">
                {SUBJECT_BARS.map((entry, i) => (
                  <rect key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard className="p-5">
          <h3 className="font-semibold text-white mb-1">Monthly XP vs Study Hours</h3>
          <p className="text-xs text-muted-foreground mb-5">Correlation over 6 months</p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={MONTHLY_DATA}>
              <defs>
                <linearGradient id="ga1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c5cfc" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7c5cfc" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="ga2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f8ef7" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4f8ef7" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: "#7878a0", fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={ChartTooltipStyle} labelStyle={{ color: "#e8e8f4" }} itemStyle={{ color: "#c4c4e0" }} />
              <Area type="monotone" dataKey="xp" stroke="#7c5cfc" strokeWidth={2} fill="url(#ga1)" name="XP" />
              <Area type="monotone" dataKey="hours" stroke="#4f8ef7" strokeWidth={2} fill="url(#ga2)" name="Hours" />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        <GlassCard className="p-5">
          <h3 className="font-semibold text-white mb-5">Knowledge Radar</h3>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={RADAR_DATA}>
              <PolarGrid stroke="rgba(255,255,255,0.07)" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#7878a0", fontSize: 11 }} />
              <Radar dataKey="score" stroke="#7c5cfc" fill="#7c5cfc" fillOpacity={0.2} strokeWidth={2} name="Score" />
              <Tooltip contentStyle={ChartTooltipStyle} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── Achievements ─────────────────────────────────────────────────────────────

function AchievementsPage() {
  const totalXP = 9650;
  const levelXP = 10000;
  const level = 34;

  return (
    <div className="space-y-6">
      {/* Level card */}
      <GlassCard className="p-7 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-64 h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle,rgba(245,158,11,0.15),transparent 70%)" }} />
        <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 relative">
          <div className="relative">
            <CircularProgress value={(totalXP / levelXP) * 100} size={120} stroke={9} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-bold text-white">{level}</span>
              <span className="text-xs text-muted-foreground">Level</span>
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-2xl font-bold text-white">Expert Scholar</h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold text-amber-400 bg-amber-400/15">Level {level}</span>
            </div>
            <p className="text-muted-foreground text-sm mb-4">You have earned <span className="text-white font-semibold">{totalXP.toLocaleString()} XP</span> total</p>
            <div className="max-w-sm">
              <div className="flex justify-between text-xs mb-2">
                <span className="text-muted-foreground">Progress to Level {level + 1}</span>
                <span className="text-primary font-semibold">{totalXP.toLocaleString()} / {levelXP.toLocaleString()} XP</span>
              </div>
              <PBar value={(totalXP / levelXP) * 100} color="#f59e0b" />
            </div>
          </div>
          <div className="flex gap-3">
            <div className="text-center p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-2xl font-bold text-amber-400">🪙 480</p>
              <p className="text-xs text-muted-foreground mt-1">Coins</p>
            </div>
            <div className="text-center p-4 rounded-xl" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-2xl font-bold text-primary">4</p>
              <p className="text-xs text-muted-foreground mt-1">Badges</p>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Badges */}
      <div>
        <h3 className="font-semibold text-white mb-4">Achievement Badges</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {ACHIEVEMENTS_DATA.map(({ id, title, desc, icon, earned, xp }) => (
            <GlassCard key={id} className={`p-5 text-center flex flex-col items-center gap-3 transition-all ${earned ? "hover:border-white/15" : "opacity-60"}`}>
              <div className={`text-4xl ${!earned ? "grayscale" : ""}`}>{earned ? icon : "🔒"}</div>
              {!earned && <Lock className="w-3.5 h-3.5 text-muted-foreground -mt-1" />}
              <div>
                <p className={`font-semibold text-sm ${earned ? "text-white" : "text-muted-foreground"}`}>{title}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
              </div>
              <Chip label={`+${xp} XP`} className={earned ? "text-primary bg-primary/10" : "text-muted-foreground bg-white/5"} />
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Daily rewards + Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <GlassCard className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Gift className="w-4.5 h-4.5 text-primary" style={{ width: 18, height: 18 }} />
            <h3 className="font-semibold text-white">Daily Rewards</h3>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5, 6, 7].map(day => (
              <div key={day} className={`flex-1 aspect-square rounded-xl flex flex-col items-center justify-center gap-1 transition-all ${day <= 5 ? "border-primary/40" : ""}`}
                style={{ background: day <= 5 ? "rgba(124,92,252,0.15)" : "rgba(255,255,255,0.04)", border: `1px solid ${day <= 5 ? "rgba(124,92,252,0.3)" : "rgba(255,255,255,0.07)"}` }}>
                {day <= 5 ? <Check className="w-3.5 h-3.5 text-primary" /> : <span className="text-xs font-bold text-muted-foreground">{day}</span>}
                <span className="text-xs text-muted-foreground">Day</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">Come back tomorrow for Day 6 reward — <span className="text-primary">150 XP!</span></p>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4.5 h-4.5 text-primary" style={{ width: 18, height: 18 }} />
            <h3 className="font-semibold text-white">Global Leaderboard</h3>
          </div>
          <div className="space-y-2.5">
            {LEADERBOARD.map(({ rank, name, xp, avatar, level, isMe }) => (
              <div key={name} className={`flex items-center gap-3 p-3 rounded-xl transition-all ${isMe ? "border-primary/30" : "hover:bg-white/5"}`}
                style={{ background: isMe ? "rgba(124,92,252,0.1)" : "rgba(255,255,255,0.02)", border: `1px solid ${isMe ? "rgba(124,92,252,0.3)" : "rgba(255,255,255,0.05)"}` }}>
                <span className="w-5 text-center text-sm font-bold" style={{ color: rank === 1 ? "#f59e0b" : rank === 2 ? "#94a3b8" : rank === 3 ? "#cd7c2f" : "#7878a0" }}>#{rank}</span>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>{avatar}</div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-white">{name} {isMe && <span className="text-xs text-primary">(you)</span>}</p>
                  <p className="text-xs text-muted-foreground">Level {level}</p>
                </div>
                <span className="text-sm font-bold text-primary">{xp.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── Study Planner ────────────────────────────────────────────────────────────

function StudyPlannerPage() {
  const [tasks, setTasks] = useState(TASKS);
  const [pomodoroTime, setPomodoroTime] = useState(25 * 60);
  const [pomodoroRunning, setPomodoroRunning] = useState(false);
  const [pomodoroMode, setPomodoroMode] = useState<"work" | "break">("work");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (pomodoroRunning) {
      intervalRef.current = setInterval(() => {
        setPomodoroTime(t => {
          if (t <= 1) {
            clearInterval(intervalRef.current!);
            setPomodoroRunning(false);
            setPomodoroMode(m => m === "work" ? "break" : "work");
            return m => m === "work" ? 5 * 60 : 25 * 60;
          }
          return t - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current!);
    }
    return () => clearInterval(intervalRef.current!);
  }, [pomodoroRunning]);

  const mm = String(Math.floor(pomodoroTime / 60)).padStart(2, "0");
  const ss = String(pomodoroTime % 60).padStart(2, "0");
  const progress = pomodoroMode === "work" ? ((25 * 60 - pomodoroTime) / (25 * 60)) * 100 : ((5 * 60 - pomodoroTime) / (5 * 60)) * 100;

  const toggleTask = (id: number) => setTasks(t => t.map(task => task.id === id ? { ...task, done: !task.done } : task));

  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const today = new Date();
  const todayDate = today.getDate();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Study Planner</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Organize your study sessions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Pomodoro timer */}
        <GlassCard className="p-6 flex flex-col items-center gap-4">
          <div className="flex items-center gap-2">
            <Timer className="w-4.5 h-4.5 text-primary" style={{ width: 18, height: 18 }} />
            <h3 className="font-semibold text-white">Pomodoro Timer</h3>
          </div>
          <div className="flex gap-2 p-1 rounded-xl" style={{ background: "rgba(255,255,255,0.05)" }}>
            {(["work", "break"] as const).map(m => (
              <button key={m} onClick={() => { setPomodoroMode(m); setPomodoroRunning(false); setPomodoroTime(m === "work" ? 25 * 60 : 5 * 60); }}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all ${pomodoroMode === m ? "text-white" : "text-muted-foreground"}`}
                style={pomodoroMode === m ? { background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" } : {}}>
                {m}
              </button>
            ))}
          </div>
          <div className="relative">
            <CircularProgress value={progress} size={160} stroke={10} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-white font-mono">{mm}:{ss}</span>
              <span className="text-xs text-muted-foreground capitalize">{pomodoroMode}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setPomodoroRunning(r => !r)}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all"
              style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
              {pomodoroRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              {pomodoroRunning ? "Pause" : "Start"}
            </button>
            <button onClick={() => { setPomodoroRunning(false); setPomodoroTime(pomodoroMode === "work" ? 25 * 60 : 5 * 60); }}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-muted-foreground hover:text-white transition-all hover:bg-white/5"
              style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          <p className="text-xs text-muted-foreground text-center">Session 3 of 4 · Focus on ML Chapter 8</p>
        </GlassCard>

        {/* Tasks */}
        <GlassCard className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">Task List</h3>
            <button className="flex items-center gap-1.5 text-xs font-medium text-primary hover:text-white transition-colors">
              <Plus className="w-3.5 h-3.5" /> Add Task
            </button>
          </div>
          <div className="space-y-2.5">
            {tasks.map(({ id, title, done, priority, due }) => (
              <div key={id} onClick={() => toggleTask(id)}
                className={`flex items-center gap-3 p-3.5 rounded-xl cursor-pointer transition-all hover:bg-white/5 ${done ? "opacity-50" : ""}`}
                style={{ border: "1px solid rgba(255,255,255,0.06)" }}>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${done ? "bg-primary border-primary" : "border-white/20"}`}>
                  {done && <Check className="w-3 h-3 text-white" />}
                </div>
                <p className={`flex-1 text-sm ${done ? "line-through text-muted-foreground" : "text-white"}`}>{title}</p>
                <Chip label={priority} className={`${priority === "High" ? "text-rose-400 bg-rose-400/10" : priority === "Medium" ? "text-amber-400 bg-amber-400/10" : "text-emerald-400 bg-emerald-400/10"}`} />
                <span className="text-xs text-muted-foreground shrink-0">{due}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Mini calendar */}
      <GlassCard className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white">{today.toLocaleString("default", { month: "long", year: "numeric" })}</h3>
          <div className="flex gap-1">
            <button className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-white hover:bg-white/5 transition-all"><ChevronDown className="w-4 h-4 rotate-90" /></button>
            <button className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-white hover:bg-white/5 transition-all"><ChevronDown className="w-4 h-4 -rotate-90" /></button>
          </div>
        </div>
        <div className="grid grid-cols-7 gap-1">
          {DAYS.map(d => <div key={d} className="text-center text-xs text-muted-foreground font-medium py-1">{d}</div>)}
          {Array.from({ length: 35 }, (_, i) => {
            const dayNum = i - today.getDay() + todayDate - (todayDate % 7 === 0 ? 7 : 0) + 1;
            const isToday = dayNum === todayDate;
            const hasEvent = [3, 8, 12, 18, 22, 28].includes(dayNum);
            return (
              <div key={i} className={`aspect-square rounded-xl flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-all hover:bg-white/5 text-sm ${isToday ? "text-white font-bold" : dayNum < 1 || dayNum > 31 ? "text-transparent" : "text-muted-foreground"}`}
                style={isToday ? { background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" } : {}}>
                {dayNum > 0 && dayNum <= 31 ? dayNum : ""}
                {hasEvent && !isToday && <div className="w-1 h-1 rounded-full bg-primary" />}
              </div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
}

// ─── Notes ────────────────────────────────────────────────────────────────────

function NotesPage() {
  const [selected, setSelected] = useState(NOTES_DATA[0]);
  const [noteContent, setNoteContent] = useState("# ML Study Notes — Week 3\n\n## Gradient Descent\n\nGradient descent is an optimization algorithm used to minimize the loss function.\n\n**Key concepts:**\n- Learning rate (α)\n- Convergence\n- Local vs global minima\n\n## Backpropagation\n\nThe algorithm for computing gradients in neural networks...\n\n> \"The goal of backprop is not just to train networks — it's to understand them.\" — Yann LeCun\n\n```python\ndef gradient_descent(params, grads, lr=0.01):\n    return params - lr * grads\n```");

  const FOLDERS = ["All Notes", "AI", "Dev", "Math", "Design"];

  return (
    <div className="flex gap-4 h-[calc(100vh-120px)]">
      {/* Sidebar */}
      <GlassCard className="hidden lg:flex flex-col w-64 shrink-0 overflow-hidden">
        <div className="p-4 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <button className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
            <Plus className="w-4 h-4" /> New Note
          </button>
        </div>
        <div className="p-3 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input className="w-full pl-8 pr-3 py-2 text-xs rounded-lg bg-white/5 text-white placeholder-muted-foreground outline-none" placeholder="Search notes..." />
          </div>
        </div>
        {/* Folders */}
        <div className="p-2 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          {FOLDERS.map(f => (
            <button key={f} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-muted-foreground hover:text-white hover:bg-white/5 transition-all text-left">
              <Folder className="w-3.5 h-3.5" /> {f}
            </button>
          ))}
        </div>
        {/* Note list */}
        <div className="flex-1 overflow-y-auto p-2" style={{ scrollbarWidth: "none" }}>
          {NOTES_DATA.map(note => (
            <button key={note.id} onClick={() => setSelected(note)}
              className={`w-full text-left p-3 rounded-xl mb-1 transition-all ${selected.id === note.id ? "bg-white/8 border-white/12" : "hover:bg-white/5"}`}
              style={selected.id === note.id ? { background: "rgba(124,92,252,0.1)", border: "1px solid rgba(124,92,252,0.25)" } : {}}>
              <div className="flex items-center gap-1.5 mb-1">
                {note.pinned && <Pin className="w-3 h-3 text-primary" />}
                <p className="text-xs font-semibold text-white truncate flex-1">{note.title}</p>
              </div>
              <p className="text-xs text-muted-foreground truncate">{note.preview}</p>
              <p className="text-xs text-muted-foreground mt-1">{note.updated}</p>
            </button>
          ))}
        </div>
      </GlassCard>

      {/* Editor */}
      <GlassCard className="flex-1 flex flex-col overflow-hidden">
        {/* Toolbar */}
        <div className="flex items-center gap-2 p-4 border-b flex-wrap" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="flex-1">
            <input className="text-lg font-bold text-white bg-transparent outline-none w-full" defaultValue={selected.title} />
          </div>
          <div className="flex items-center gap-1.5">
            {selected.tags.map(t => (
              <Chip key={t} label={t} className="text-primary bg-primary/10" />
            ))}
            <button className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-white hover:bg-white/5 transition-all">
              <Pin className="w-3.5 h-3.5" />
            </button>
            <button className="w-7 h-7 rounded-lg flex items-center justify-center text-muted-foreground hover:text-white hover:bg-white/5 transition-all">
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        {/* Format tools */}
        <div className="flex items-center gap-1 px-4 py-2 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          {["H1", "H2", "B", "I", "Code", "List", "Link"].map(tool => (
            <button key={tool} className="px-2.5 py-1 rounded-lg text-xs font-semibold text-muted-foreground hover:text-white hover:bg-white/5 transition-all font-mono">{tool}</button>
          ))}
        </div>
        <textarea
          className="flex-1 p-5 bg-transparent text-sm text-foreground outline-none resize-none leading-relaxed font-mono"
          style={{ scrollbarWidth: "none" }}
          value={noteContent}
          onChange={e => setNoteContent(e.target.value)}
        />
        <div className="flex items-center justify-between px-5 py-2.5 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <p className="text-xs text-muted-foreground">{noteContent.split("\n").length} lines · {noteContent.length} chars · Markdown</p>
          <p className="text-xs text-muted-foreground">Auto-saved · {selected.updated}</p>
        </div>
      </GlassCard>
    </div>
  );
}

// ─── Settings ─────────────────────────────────────────────────────────────────

function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifs, setNotifs] = useState({ email: true, push: true, reminders: false });
  const [section, setSection] = useState("profile");

  const SECTIONS = [
    { id: "profile", label: "Profile", icon: User },
    { id: "appearance", label: "Appearance", icon: Sun },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "language", label: "Language & Region", icon: Globe },
    { id: "accounts", label: "Connected Accounts", icon: Users },
    { id: "subscription", label: "Subscription", icon: CreditCard },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-white">Settings</h2>
        <p className="text-sm text-muted-foreground mt-0.5">Manage your account and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-4">
        {/* Settings nav */}
        <GlassCard className="lg:w-56 shrink-0 p-3">
          {SECTIONS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setSection(id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl mb-1 text-sm font-medium text-left transition-all ${section === id ? "text-white" : "text-muted-foreground hover:text-white hover:bg-white/5"}`}
              style={section === id ? { background: "rgba(124,92,252,0.15)", border: "1px solid rgba(124,92,252,0.25)" } : {}}>
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </button>
          ))}
        </GlassCard>

        {/* Settings content */}
        <GlassCard className="flex-1 p-6 space-y-6">
          {section === "profile" && (
            <>
              <h3 className="font-semibold text-white text-lg">Profile Information</h3>
              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>AJ</div>
                <div>
                  <button className="px-4 py-2 rounded-xl text-sm font-medium text-white transition-all" style={{ background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    Change Avatar
                  </button>
                  <p className="text-xs text-muted-foreground mt-1.5">JPG, PNG or GIF — max 2MB</p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: "First Name", value: "Alex" },
                  { label: "Last Name", value: "Johnson" },
                  { label: "Email", value: "alex.johnson@adaptiq.ai" },
                  { label: "Username", value: "@alexj" },
                ].map(({ label, value }) => (
                  <div key={label}>
                    <label className="text-xs font-medium text-muted-foreground block mb-1.5">{label}</label>
                    <input className="w-full px-4 py-2.5 rounded-xl text-sm text-white outline-none transition-all" defaultValue={value}
                      style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }} />
                  </div>
                ))}
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground block mb-1.5">Bio</label>
                <textarea className="w-full px-4 py-2.5 rounded-xl text-sm text-white outline-none resize-none" rows={3} defaultValue="Computer Science student passionate about AI and machine learning."
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)" }} />
              </div>
              <button className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white" style={{ background: "linear-gradient(135deg,#7c5cfc,#4f8ef7)" }}>
                Save Changes
              </button>
            </>
          )}

          {section === "appearance" && (
            <>
              <h3 className="font-semibold text-white text-lg">Appearance</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="flex items-center gap-3">
                    <Moon className="w-5 h-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium text-white">Dark Mode</p>
                      <p className="text-xs text-muted-foreground">Use the dark theme across AdaptIQ</p>
                    </div>
                  </div>
                  <button onClick={() => setDarkMode(d => !d)}
                    className={`w-12 h-6 rounded-full transition-all relative ${darkMode ? "bg-primary" : "bg-white/10"}`}>
                    <div className={`w-4.5 h-4.5 bg-white rounded-full absolute top-0.5 transition-all ${darkMode ? "left-6.5" : "left-0.5"}`} style={{ width: 18, height: 18, top: 3, left: darkMode ? 22 : 3 }} />
                  </button>
                </div>
                <div>
                  <p className="text-sm font-medium text-white mb-3">Accent Color</p>
                  <div className="flex gap-3">
                    {["#7c5cfc", "#4f8ef7", "#22d3ee", "#22c55e", "#f59e0b", "#ef4444"].map(c => (
                      <button key={c} className="w-9 h-9 rounded-xl transition-all hover:scale-110" style={{ background: c, boxShadow: c === "#7c5cfc" ? `0 0 0 2px white, 0 0 0 4px ${c}` : "none" }} />
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {section === "notifications" && (
            <>
              <h3 className="font-semibold text-white text-lg">Notification Preferences</h3>
              <div className="space-y-3">
                {[
                  { key: "email" as const, label: "Email Notifications", desc: "Receive updates via email" },
                  { key: "push" as const, label: "Push Notifications", desc: "Browser push notifications" },
                  { key: "reminders" as const, label: "Study Reminders", desc: "Daily study reminders" },
                ].map(({ key, label, desc }) => (
                  <div key={key} className="flex items-center justify-between p-4 rounded-xl" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                    <div>
                      <p className="text-sm font-medium text-white">{label}</p>
                      <p className="text-xs text-muted-foreground">{desc}</p>
                    </div>
                    <button onClick={() => setNotifs(n => ({ ...n, [key]: !n[key] }))}
                      className={`w-12 h-6 rounded-full transition-all relative ${notifs[key] ? "bg-primary" : "bg-white/10"}`}>
                      <div className="w-4.5 h-4.5 bg-white rounded-full absolute transition-all" style={{ width: 18, height: 18, top: 3, left: notifs[key] ? 22 : 3 }} />
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {section === "subscription" && (
            <div>
              <h3 className="font-semibold text-white text-lg mb-6">Subscription</h3>
              <div className="p-5 rounded-2xl mb-6" style={{ background: "linear-gradient(135deg,rgba(124,92,252,0.2),rgba(79,142,247,0.1))", border: "1px solid rgba(124,92,252,0.3)" }}>
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-lg font-bold text-white">AdaptIQ Pro</p>
                    <p className="text-muted-foreground text-sm">Billed monthly</p>
                  </div>
                  <Chip label="Active" className="text-emerald-400 bg-emerald-400/15" />
                </div>
                <p className="text-3xl font-bold text-white mb-1">₹499<span className="text-lg text-muted-foreground">/mo</span></p>
                <p className="text-xs text-muted-foreground">Next billing: August 1, 2026</p>
              </div>
              <div className="space-y-2.5">
                {["Unlimited AI Tutor conversations", "Advanced analytics & insights", "All courses & quiz packs", "Priority support", "Certificates of completion"].map(f => (
                  <div key={f} className="flex items-center gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-sm text-foreground">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {!["profile", "appearance", "notifications", "subscription"].includes(section) && (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4" style={{ background: "rgba(124,92,252,0.15)" }}>
                {React.createElement(SECTIONS.find(s => s.id === section)?.icon ?? Settings, { className: "w-7 h-7 text-primary" })}
              </div>
              <p className="text-white font-semibold">{SECTIONS.find(s => s.id === section)?.label}</p>
              <p className="text-muted-foreground text-sm mt-1">This section is coming soon.</p>
            </div>
          )}
        </GlassCard>
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const pages: Record<string, React.ComponentType<any>> = {
    dashboard: Dashboard,
    courses: CoursesPage,
    "ai-tutor": AiTutorPage,
    quizzes: QuizzesPage,
    progress: ProgressPage,
    analytics: AnalyticsPage,
    achievements: AchievementsPage,
    planner: StudyPlannerPage,
    notes: NotesPage,
    settings: SettingsPage,
  };

  const PageComponent = pages[page] || Dashboard;
  const isFullHeight = ["ai-tutor", "notes"].includes(page);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "linear-gradient(135deg,#07071a 0%,#0d0d2e 50%,#080820 100%)", fontFamily: "'Inter', sans-serif" }}>
      {/* Ambient orbs */}
      <div className="fixed pointer-events-none" style={{ top: "10%", left: "15%", width: 400, height: 400, background: "radial-gradient(circle,rgba(124,92,252,0.06),transparent 70%)", borderRadius: "50%" }} />
      <div className="fixed pointer-events-none" style={{ bottom: "20%", right: "10%", width: 300, height: 300, background: "radial-gradient(circle,rgba(79,142,247,0.06),transparent 70%)", borderRadius: "50%" }} />

      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar page={page} setPage={setPage} />
      </div>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 h-full z-10">
            <Sidebar page={page} setPage={p => { setPage(p); setSidebarOpen(false); }} mobile />
          </div>
        </div>
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <TopBar onMenuClick={() => setSidebarOpen(true)} page={page} setPage={setPage} />
        <main
          className={`flex-1 ${isFullHeight ? "overflow-hidden p-4 lg:p-6" : "overflow-y-auto p-4 lg:p-6"}`}
          style={{ scrollbarWidth: "none" }}
        >
          <PageComponent setPage={setPage} />
        </main>
      </div>
    </div>
  );
}
