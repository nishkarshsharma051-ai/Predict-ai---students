import { useState } from "react";
import {
  Menu,
  TrendingUp,
  BarChart3,
  Award,
  Zap,
  ChevronRight,
  AlertCircle,
  CheckCircle,
  Zap as Lightning,
  Brain,
  Target,
  TrendingDown,
  X,
  MessageSquare,
  Send,
  Sparkles,
} from "lucide-react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Link } from "react-router-dom";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FloatingNeurons } from "@/components/FloatingNeurons";

// Circular Progress Component
const CircularProgress = ({
  value,
  max = 100,
  size = 120,
  color = "url(#gradient)",
}: {
  value: number;
  max?: number;
  size?: number;
  color?: string;
}) => {
  const circumference = 2 * Math.PI * (size / 2 - 10);
  const offset = circumference - (value / max) * circumference;

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsla(var(--primary), 1)" />
          <stop offset="100%" stopColor="hsla(var(--secondary), 1)" />
        </linearGradient>
        <linearGradient id="gradient-red" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#dc2626" />
        </linearGradient>
        <linearGradient id="gradient-green" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>

      {/* Background circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 10}
        fill="none"
        stroke="hsl(var(--border) / 0.4)"
        strokeWidth="3"
      />

      {/* Progress circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 10}
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className="transition-all duration-500"
        filter="drop-shadow(0 0 8px rgba(139, 92, 246, 0.4))"
      />
    </svg>
  );
};

export default function Dashboard() {
  const [selectedPrediction, setSelectedPrediction] = useState<
    "marks" | "attendance" | "behavior" | "skills"
  >("marks");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Model input states (Automated from Provided Details)
  const [isProcessing, setIsProcessing] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [providedDetails, setProvidedDetails] = useState("");

  const handleDetailsChange = (val: string) => {
    setProvidedDetails(val);
    if (!isProcessing) {
      setIsProcessing(true);
      setTimeout(() => setIsProcessing(false), 2000);
    }
  };

  const predictions = {
    marks: {
      title: "Academic Hub",
      description: "Grades & Performance",
      icon: BarChart3,
      gradient: "from-purple-600 to-pink-600",
      prediction: 78,
      confidence: 92,
      risk: "low",
      insights: [
        "Strong study consistency detected",
        "Assignment completion above average",
        "GPA trend is positive",
        "Recommended: Maintain current pace",
      ],
      chartData: [
        { name: "Week 1", value: 65 },
        { name: "Week 2", value: 70 },
        { name: "Week 3", value: 75 },
        { name: "Week 4", value: 78 },
        { name: "Projected", value: 82 },
      ],
    },
    attendance: {
      title: "Attendance Tool",
      description: "Track commitment",
      icon: TrendingUp,
      gradient: "from-blue-600 to-cyan-600",
      prediction: 92,
      confidence: 88,
      risk: "low",
      insights: [
        "Excellent attendance consistency",
        "Minimal tardiness incidents",
        "No concerning absence patterns",
        "Trending: High reliability score",
      ],
      chartData: [
        { name: "Jan", value: 88 },
        { name: "Feb", value: 90 },
        { name: "Mar", value: 92 },
        { name: "Apr", value: 92 },
        { name: "May", value: 93 },
      ],
    },
    skills: {
      title: "Skill Analysis",
      description: "Growth & Progress",
      icon: Zap,
      gradient: "from-orange-600 to-red-600",
      prediction: 81,
      confidence: 87,
      risk: "low",
      insights: [
        "Well-rounded skill development",
        "Technical knowledge improving",
        "Leadership potential identified",
        "Recommended: Focus on advanced topics",
      ],
      chartData: [
        { skill: "Communication", value: 8.0 },
        { skill: "Problem Solving", value: 8.5 },
        { skill: "Technical", value: 7.8 },
        { skill: "Leadership", value: 8.2 },
      ],
    },
    behavior: {
      title: "Class Conduct",
      description: "Behavioral Insights",
      icon: Award,
      gradient: "from-green-600 to-emerald-600",
      prediction: 85,
      confidence: 85,
      risk: "low",
      insights: [
        "Positive peer relationships",
        "Strong classroom participation",
        "Few discipline incidents",
        "Recommended: Continue current engagement",
      ],
      chartData: [
        { name: "Q1", value: 78 },
        { name: "Q2", value: 81 },
        { name: "Q3", value: 84 },
        { name: "Q4", value: 85 },
      ],
    },
  };

  const current = predictions[selectedPrediction];
  const CurrentIcon = current.icon;


  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "from-green-500 to-emerald-500";
      case "medium":
        return "from-yellow-500 to-orange-500";
      case "high":
        return "from-red-500 to-rose-500";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  const getRiskBgColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-green-500/20 border-green-500/50 text-green-200";
      case "medium":
        return "bg-yellow-500/20 border-yellow-500/50 text-yellow-200";
      case "high":
        return "bg-red-500/20 border-red-500/50 text-red-200";
      default:
        return "bg-gray-500/20 border-gray-500/50 text-gray-200";
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-background">
      <FloatingNeurons />
      {/* Animated Blob Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute -top-24 -left-24 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] animate-blob"></div>
        <div className="absolute top-1/2 -right-24 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[100px] animate-blob" style={{ animationDelay: "2s" }}></div>
        <div className="absolute -bottom-24 left-1/4 w-[700px] h-[700px] bg-purple-600/5 rounded-full blur-[150px] animate-blob" style={{ animationDelay: "4s" }}></div>
      </div>
      {/* Header */}
      <main className="relative z-10 flex flex-col min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border backdrop-blur-md bg-background/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl blur-lg opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                <div className="relative bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl p-2 shadow-lg">
                  <Brain className="w-6 h-6 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-primary via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                  PredictAI
                </h1>
                <p className="text-xs text-muted-foreground font-medium">Premium Analytics</p>
              </div>
            </Link>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 glass-hover rounded-lg"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-foreground" />
                ) : (
                  <Menu className="w-5 h-5 text-foreground" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 relative z-10">
        <div className="grid lg:grid-cols-5 gap-6 sm:gap-8">
          {/* Sidebar - Desktop and Mobile Drawer */}
          <div
            className={`fixed inset-0 z-50 lg:relative lg:inset-auto lg:z-0 lg:col-span-1 transition-all duration-300 ${
              mobileMenuOpen ? "visible" : "invisible lg:visible"
            }`}
          >
            {/* Backdrop for Mobile */}
            <div 
              className={`absolute inset-0 bg-background/80 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
                mobileMenuOpen ? "opacity-100" : "opacity-0"
              }`}
              onClick={() => setMobileMenuOpen(false)}
            ></div>

            {/* Menu Content */}
            <div className={`absolute inset-y-0 left-0 w-72 bg-background border-r border-border p-6 lg:p-0 lg:relative lg:w-full lg:bg-transparent lg:border-0 transition-transform duration-300 ease-out lg:translate-x-0 ${
              mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}>
              <div className="flex items-center justify-between mb-8 lg:hidden">
                <div className="flex items-center gap-2">
                  <div className="bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg p-1.5">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-bold text-lg">PredictAI</span>
                </div>
                <button onClick={() => setMobileMenuOpen(false)} className="p-2 glass-hover rounded-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="lg:sticky lg:top-24 space-y-2">
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-3 mb-4">
                Predictions
              </h2>
              {(Object.keys(predictions) as Array<typeof selectedPrediction>).map(
                (key, i) => {
                  const pred = predictions[key];
                  const PredIcon = pred.icon;
                  const isActive = selectedPrediction === key;

                  return (
                    <button
                      key={key}
                      onClick={() => {
                        setSelectedPrediction(key);
                        setMobileMenuOpen(false);
                      }}
                      style={{ animationDelay: `${i * 100}ms` }}
                      className={`w-full text-left p-3.5 rounded-xl transition-all duration-300 group relative animate-slide-in-left ${
                        isActive
                          ? "bg-primary/10 border-primary/30 shadow-glow-sm"
                          : "hover:bg-muted/50 border border-transparent hover:border-border"
                      }`}
                    >
                      {isActive && (
                        <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${pred.gradient} opacity-5 -z-10`}></div>
                      )}
                      {!isActive && (
                        <div className={`absolute inset-0 rounded-xl bg-gradient-to-r ${pred.gradient} opacity-0 group-hover:opacity-5 transition-opacity -z-10`}></div>
                      )}
                      <div className="flex items-start gap-4">
                        <div
                          className={`mt-0.5 p-2.5 rounded-lg transition-all flex-shrink-0 relative overflow-hidden ${
                            isActive
                              ? `bg-gradient-to-br ${pred.gradient} shadow-glow`
                              : "bg-muted group-hover:bg-background"
                          }`}
                        >
                          {!isActive && (
                            <div className={`absolute inset-0 bg-gradient-to-br ${pred.gradient} opacity-[0.15] group-hover:opacity-[0.25] transition-opacity`}></div>
                          )}
                          <PredIcon className={`w-4 h-4 relative z-10 transition-colors ${isActive ? "text-white" : "text-foreground opacity-70 group-hover:opacity-100"}`} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3
                            className={`font-semibold text-sm truncate transition-colors ${
                              isActive ? "text-foreground font-bold" : "text-foreground/70 group-hover:text-foreground"
                            }`}
                          >
                            {pred.title}
                          </h3>
                          <p
                            className={`text-[10px] truncate mt-0.5 transition-colors uppercase tracking-wider font-medium font-mono ${
                              isActive ? "text-primary/70" : "text-muted-foreground/60 group-hover:text-muted-foreground/80"
                            }`}
                          >
                            {pred.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                }
              )}
              
              <div className="pt-4 mt-4 border-t border-border/40">
                <button
                  onClick={() => setIsChatOpen(!isChatOpen)}
                  className="w-full flex items-center gap-3 p-3.5 rounded-xl transition-all duration-300 group hover:bg-primary/5 border border-dashed border-primary/20 hover:border-primary/40"
                >
                  <div className="p-2.5 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <div className="text-left">
                    <span className="block text-sm font-bold text-foreground">Ask AI Assistant</span>
                    <span className="block text-[10px] text-muted-foreground uppercase tracking-widest font-medium">Model Query</span>
                  </div>
                </button>
              </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-4">
            <div className="space-y-6 sm:space-y-8 animate-fade-in">
              {/* Hero Prediction Card */}
              <div
                className={`glass-premium relative overflow-hidden group bg-gradient-to-br ${current.gradient} border-0 p-8 sm:p-12 animate-scale-in shadow-premium`}
              >
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
                </div>

                <div className="relative z-10 grid sm:grid-cols-2 gap-8 items-center">
                  {/* Left Side - Stats */}
                  <div className="space-y-6">
                    <div>
                      <p className="text-sm font-medium text-white/70 mb-2">
                        Predicted Outcome
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-6xl sm:text-7xl font-bold text-white">
                          {current.prediction}
                        </span>
                        <span className="text-2xl text-white/70">%</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-green-400"></div>
                        <span className="text-sm text-white/80">
                          Status: <strong>On Track</strong>
                        </span>
                      </div>
                      <div
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border ${getRiskBgColor(
                          current.risk
                        )}`}
                      >
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium capitalize">
                          {current.risk} Risk
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Side - Circular Progress */}
                  <div className="flex justify-center">
                    <div className="relative flex items-center justify-center">
                      <CircularProgress
                        value={current.prediction}
                        max={100}
                        size={140}
                        color={
                          current.risk === "low"
                            ? "url(#gradient-green)"
                            : current.risk === "medium"
                            ? "url(#gradient)"
                            : "url(#gradient-red)"
                        }
                      />
                      <div className="absolute text-center">
                        <p className="text-xs text-white/70 font-medium">
                          AI Confidence
                        </p>
                        <p className="text-xl font-bold text-white">
                          {current.confidence}%
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Model Provided Details Section */}
              <div className="space-y-4 animate-slide-up">
                <div className="flex items-center gap-2">
                  <div className={`w-1 h-6 bg-gradient-to-b ${current.gradient} rounded-full`}></div>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    Provided Details Context
                  </h2>
                </div>
                <div className="glass-premium p-6 sm:p-8 space-y-6 premium-shadow">
                  <div className="space-y-4">
                    <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Input details to initialize prediction hub</label>
                    <textarea 
                      placeholder="Give the ML model the provided details to function (e.g., student name, grade level, attendance history, recent test scores...)"
                      value={providedDetails}
                      onChange={(e) => handleDetailsChange(e.target.value)}
                      className="w-full h-32 bg-background/50 border border-border/50 rounded-2xl p-6 text-sm outline-none focus:border-primary/50 transition-all resize-none shadow-inner"
                    />
                  </div>
                  <div className="pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold opacity-60">
                      Neural weights automatically calibrating from provided context
                    </p>
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${isProcessing ? "bg-primary animate-ping" : "bg-primary/30"}`}></div>
                      <span className="text-[10px] font-bold text-primary">{isProcessing ? "INGESTING DATA" : "READY"}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Predictive ML Model Engine Visualizer */}
              <div className="space-y-4 animate-slide-up" style={{ animationDelay: "150ms" }}>
                <div className="flex items-center gap-2">
                  <div className={`w-1 h-6 bg-gradient-to-b ${current.gradient} rounded-full`}></div>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    Neural Engine Core
                  </h2>
                </div>
                <div className="glass-card relative overflow-hidden p-8 border-primary/20 premium-shadow">
                  <div className={`absolute inset-0 bg-gradient-to-br ${current.gradient} opacity-[0.05] pointer-events-none`}></div>
                  
                  <div className="grid md:grid-cols-3 gap-8 items-center relative z-10">
                    {/* Left: Input Features Scan */}
                    <div className="space-y-4 group">
                      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Processing Tensors</h3>
                      <div className="space-y-3 font-medium">
                        {["Synthetic Data Ingestion", "Feature Extraction", "Neural Weights Sync", "Inference Calibration"].map((layer, i) => (
                          <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-primary/20 transition-all">
                            <span className="text-sm font-semibold">{layer}</span>
                            <div className="flex items-center gap-2">
                              <div className={`w-2 h-2 rounded-full ${isProcessing ? "bg-primary animate-ping" : "bg-primary/40"}`}></div>
                              <span className="text-[10px] font-mono text-primary/70">{isProcessing ? "ACTIVE" : "STABLE"}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Center: Neural Node Animation */}
                    <div className="flex flex-col items-center justify-center py-6">
                      <div className="relative">
                        <div className={`absolute inset-0 rounded-full bg-primary/20 blur-3xl ${isProcessing ? "animate-pulse" : "opacity-30"}`}></div>
                        <div className={`relative w-32 h-32 rounded-full border-2 border-dashed border-primary/30 flex items-center justify-center ${isProcessing ? "animate-spin-slow" : ""}`}>
                          <div className={`w-24 h-24 rounded-full border border-primary/20 flex items-center justify-center ${isProcessing ? "animate-reverse-spin" : ""}`}>
                            <div className="relative">
                              <Brain className={`w-12 h-12 text-primary ${isProcessing ? "animate-float" : "opacity-40"}`} />
                            </div>
                          </div>
                        </div>
                        {/* Animated Scanning Lines */}
                        {isProcessing && <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent animate-scan"></div>}
                      </div>
                      <p className="mt-8 text-sm font-bold text-foreground tracking-wide">{isProcessing ? "Computing Matrix..." : "Model Standing By"}</p>
                      <span className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1 opacity-70">Neural Architecture Support</span>
                    </div>

                    {/* Right: Model diagnostic status */}
                    <div className="space-y-4">
                      <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Model Metrics</h3>
                      <div className="space-y-5">
                        <div className="flex items-start gap-3 group">
                          <div className="p-2 rounded-lg bg-green-500/10 border border-green-500/20 group-hover:bg-green-500/20 transition-all">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-foreground">Optimization: Active</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Model Weights Defined</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 group">
                          <div className="p-2 rounded-lg bg-blue-500/10 border border-blue-500/20 group-hover:bg-blue-500/20 transition-all">
                            <Target className="w-4 h-4 text-blue-500" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-foreground">Accuracy: {current.confidence}%</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">Cross-validated state</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 group">
                          <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 group-hover:bg-purple-500/20 transition-all">
                            <Zap className="w-4 h-4 text-purple-500" />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-foreground">Inference Speed</p>
                            <p className="text-[10px] text-muted-foreground mt-0.5">14ms latency</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Strategic Improvement Plan - Replaces AI Coach */}
              <div className="space-y-4 animate-slide-up" style={{ animationDelay: "300ms" }}>
                <div className="flex items-center gap-2">
                  <div className={`w-1 h-6 bg-gradient-to-b ${current.gradient} rounded-full`}></div>
                  <h2 className="text-lg sm:text-xl font-bold text-foreground">
                    AI Strategic Improvement Plan
                  </h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="glass-card p-5 border-l-4 border-l-primary group hover:shadow-glow-sm transition-all">
                    <div className="p-2 rounded-lg bg-primary/10 w-fit mb-3">
                      <Target className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-bold text-sm mb-1">Primary Optimization</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {selectedPrediction === "marks" ? "Focus on 'Previous Semester' gaps to unlock the next GPA tier." :
                       selectedPrediction === "attendance" ? "Reducing 'Tardiness' will result in a 5% overall commitment boost." :
                       selectedPrediction === "behavior" ? "High interpersonal intelligence but requires structured task frameworks." :
                       "Target 'Technical Knowledge' now for the highest growth ROI."}
                    </p>
                  </div>
                  <div className="glass-card p-5 border-l-4 border-l-emerald-500 group hover:shadow-glow-sm transition-all">
                    <div className="p-2 rounded-lg bg-emerald-500/10 w-fit mb-3">
                      <Zap className="w-5 h-5 text-emerald-500" />
                    </div>
                    <h3 className="font-bold text-sm mb-1">Recommended Action</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {selectedPrediction === "marks" ? "Daily 20-min review of core concepts." :
                       selectedPrediction === "attendance" ? "Automated morning reminders and route optimization." :
                       selectedPrediction === "behavior" ? "Implement structured time-blocking for individual tasks." :
                       "Enroll in an advanced problem-solving workshop."}
                    </p>
                  </div>
                  <div className="glass-card p-5 border-l-4 border-l-blue-500 group hover:shadow-glow-sm transition-all">
                    <div className="p-2 rounded-lg bg-blue-500/10 w-fit mb-3">
                      <TrendingUp className="w-5 h-5 text-blue-500" />
                    </div>
                    <h3 className="font-bold text-sm mb-1">Predicted Growth</h3>
                      Executing these steps is projected to increase performance and accuracy.
                  </div>
                </div>
              </div>

            {/* Results Section */}
              <div className="space-y-6">
                {/* Charts */}
                <div className="grid sm:grid-cols-2 gap-6">
                  {selectedPrediction === "skills" ? (
                    <div className="glass-card col-span-full sm:col-span-1 animate-slide-up">
                      <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <Target className="w-4 h-4 text-primary" />
                        Skill Distribution
                      </h3>
                      <ResponsiveContainer width="100%" height={250}>
                        <BarChart data={current.chartData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="hsl(var(--border) / 0.4)"
                          />
                          <XAxis dataKey="skill" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "hsl(var(--popover))",
                              border: "1px solid hsl(var(--border))",
                              borderRadius: "12px",
                              boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                              color: "hsl(var(--popover-foreground))"
                            }}
                            cursor={{ fill: "hsl(var(--primary) / 0.1)" }}
                          />
                          <Bar
                            dataKey="value"
                            fill="url(#gradient)"
                            radius={[8, 8, 0, 0]}
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="glass-card col-span-full sm:col-span-1 animate-slide-up">
                      <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        Performance Trend
                      </h3>
                      <ResponsiveContainer width="100%" height={250}>
                        <LineChart data={current.chartData}>
                          <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="hsl(var(--border) / 0.4)"
                          />
                          <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                          <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "rgba(20, 20, 40, 0.95)",
                              border: "1px solid rgba(139, 92, 246, 0.3)",
                              borderRadius: "8px",
                            }}
                            cursor={{ fill: "rgba(139, 92, 246, 0.1)" }}
                          />
                          <Line
                            type="monotone"
                            dataKey="value"
                            stroke="hsl(var(--primary))"
                            strokeWidth={3}
                            dot={{ fill: "hsl(var(--primary))", r: 5 }}
                            activeDot={{ r: 7 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  )}

                  {/* AI Confidence Details */}
                  <div className="glass-card animate-slide-up" style={{ animationDelay: "100ms" }}>
                    <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Brain className="w-4 h-4 text-primary" />
                      AI Confidence Score
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs text-muted-foreground font-medium">
                            Overall Confidence
                          </span>
                          <span className="text-sm font-bold text-primary">
                            {current.confidence}%
                          </span>
                        </div>
                        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 transition-all duration-500"
                            style={{ width: `${current.confidence}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="space-y-2 pt-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Data Quality</span>
                          <span className="text-foreground font-medium">95%</span>
                        </div>
                        <div className="flex items-center justify-between text-xs">
                          <span className="text-muted-foreground">Model Accuracy</span>
                          <span className="text-foreground font-medium">
                            {current.confidence}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <div className="w-1 h-6 bg-gradient-to-b from-cyan-500 to-blue-500 rounded-full"></div>
                    <h2 className="text-lg sm:text-xl font-bold text-foreground">
                      AI Insights
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {current.insights.map((insight, i) => (
                      <div
                        key={i}
                        className="glass-card flex items-start gap-3 animate-slide-up group hover:bg-white/12 hover:border-white/30 relative overflow-hidden"
                        style={{
                          animationDelay: `${(i + 3) * 100}ms`,
                        }}
                      >
                        <div className={`absolute inset-0 bg-gradient-to-br ${current.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity`}></div>
                        <div className="mt-0.5 p-2 rounded-lg bg-primary/10 border border-primary/20 flex-shrink-0 group-hover:bg-primary/20 transition-all relative z-10">
                          <Zap className="w-4 h-4 text-primary" />
                        </div>
                        <p className="text-sm text-foreground/80 leading-relaxed relative z-10">
                          {insight}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                </div>
                <div className="flex gap-3 pt-4">
                  <button className="flex-1 sm:flex-none bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 shadow-lg hover:shadow-glow-lg transform hover:scale-105 active:scale-95">
                    Generate Report
                  </button>
                  <button className="flex-1 sm:flex-none glass-hover text-foreground font-semibold py-3 px-6 rounded-lg transition-all duration-300">
                    Save Prediction
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

      {/* Footer */}
      <footer className="relative py-12 border-t border-border mt-20 bg-background/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-primary to-blue-600 rounded-lg p-1.5">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-lg bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">PredictAI</span>
              </div>
              <p className="text-xs text-muted-foreground max-w-xs leading-relaxed">
                Predictive intelligence platform for educational analysis and student insights.
              </p>
            </div>
          </div>
          <div className="pt-8 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
              © 2024 PredictAI. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
              <a href="#" className="hover:text-primary transition-colors">Privacy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms</a>
              <a href="#" className="hover:text-primary transition-colors">Support</a>
            </div>
          </div>
        </div>
      </footer>
      {/* Floating Chat Bot - Design Only */}
      <div className="fixed bottom-6 right-6 z-[60]">
        {!isChatOpen ? (
          <button
            onClick={() => setIsChatOpen(true)}
            className="w-14 h-14 bg-primary rounded-full flex items-center justify-center text-white shadow-glow hover:scale-110 transition-all animate-float"
          >
            <MessageSquare className="w-6 h-6" />
          </button>
        ) : (
          <div className="glass-card w-[350px] sm:w-[400px] h-[550px] flex flex-col border-primary/30 premium-shadow animate-scale-in origin-bottom-right overflow-hidden">
            {/* Chat Header */}
            <div className="p-4 bg-gradient-to-r from-primary to-blue-600 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white leading-none">PredictAI Assistant</h3>
                  <p className="text-[10px] text-white/70 mt-1 uppercase tracking-widest">Online</p>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="p-1.5 hover:bg-white/20 rounded-lg transition-colors text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-background/50 backdrop-blur-xl">
              <div className="flex gap-3 max-w-[85%]">
                <div className="p-2 rounded-lg bg-primary/10 h-fit">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <div className="p-3 rounded-2xl bg-muted/30 border border-border/50 text-xs leading-relaxed">
                  Hello! I'm your PredictAI advisor. How can I help you analyze the model outputs or optimize student performance today?
                </div>
              </div>

              <div className="flex gap-3 max-w-[85%] ml-auto flex-row-reverse">
                <div className="p-3 rounded-2xl bg-primary text-primary-foreground text-xs leading-relaxed shadow-glow-sm">
                  What specific factors are affecting the current {current.title} score?
                </div>
              </div>

              <div className="flex gap-3 max-w-[85%]">
                <div className="p-2 rounded-lg bg-primary/10 h-fit">
                  <Sparkles className="w-4 h-4 text-primary" />
                </div>
                <div className="p-3 rounded-2xl bg-muted/30 border border-border/50 text-xs leading-relaxed">
                  Based on the currently ingested feature set, I've identified that small variations across multiple inputs are converging on the current {current.prediction}% outcome. Try adjusting the primary optimization targets in your improvement plan.
                </div>
              </div>
              
              <div className="pt-2 italic text-[10px] text-muted-foreground text-center">
                PredictAI is active.
              </div>
            </div>

            {/* Chat Input */}
            <div className="p-4 bg-muted/20 border-t border-border">
              <div className="relative flex items-center">
                <input 
                  type="text" 
                  placeholder="Ask anything..."
                  className="w-full bg-background border border-border rounded-xl py-2.5 pl-4 pr-12 text-xs outline-none focus:border-primary/50 transition-all"
                />
                <button className="absolute right-1 p-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all shadow-glow-sm">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
      </main>
    </div>
  );
}
