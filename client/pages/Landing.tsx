import { Link } from "react-router-dom";
import { Brain, TrendingUp, BarChart3, Award, Zap, ArrowRight, Sparkles, CheckCircle } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { FloatingNeurons } from "@/components/FloatingNeurons";

export default function Landing() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Predictions",
      description: "Advanced machine learning algorithms predict student performance trends",
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description: "Track academic performance, attendance, behavior, and skills in real-time",
    },
    {
      icon: Award,
      title: "Intelligent Insights",
      description: "Get actionable AI insights to identify strengths and improvement areas",
    },
    {
      icon: TrendingUp,
      title: "Trend Analysis",
      description: "Visualize performance trends and predict future outcomes with confidence",
    },
  ];


  return (
    <div className="min-h-screen relative overflow-hidden">
      <FloatingNeurons />
      {/* Header */}
      <main className="relative z-10">
      <header className="fixed top-0 w-full z-50 border-b border-border backdrop-blur-md bg-background/80">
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
              </div>
            </Link>
            <div className="flex items-center gap-4">
              <ThemeToggle />
              <Link
                to="/dashboard"
                className="hidden sm:inline-flex items-center gap-2 px-6 py-2 rounded-lg bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-500 text-white font-semibold transition-all duration-300 hover:scale-105 active:scale-95 shadow-glow hover:shadow-glow-lg"
              >
                Launch Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-32 overflow-hidden">
        {/* Animated Blob Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-blob"></div>
          <div className="absolute top-1/3 -right-20 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] animate-blob" style={{ animationDelay: "2s" }}></div>
          <div className="absolute -bottom-40 left-1/3 w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[150px] animate-blob" style={{ animationDelay: "4s" }}></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="space-y-8 sm:space-y-12 text-center animate-slide-down">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/50 bg-purple-500/10 backdrop-blur-md mx-auto animate-scale-in">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground/80">Autonomous Predictive Intelligence</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-6">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-primary via-blue-500 to-cyan-400 bg-clip-text text-transparent animate-fade-in">
                  Predict Student Performance
                </span>
                <br />
                <span className="text-foreground">with AI-Powered Analytics</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-fade-in" style={{ animationDelay: "200ms" }}>
                Harness the power of artificial intelligence to accurately predict academic performance, attendance patterns, behavior, and skill development.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-slide-up" style={{ animationDelay: "400ms" }}>
              <Link
                to="/dashboard"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold transition-all duration-300 hover:shadow-glow-lg hover:scale-105 active:scale-95"
              >
                Launch Dashboard <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="w-full sm:w-auto px-8 py-4 rounded-lg glass-hover text-foreground font-semibold transition-all duration-300 hover:scale-105 active:scale-95">
                View Demo
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-20 sm:py-32 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 sm:mb-20 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
              Powerful Features
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to predict and optimize student performance
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <div
                  key={i}
                  className="glass-card group hover:border-purple-500/50 animate-slide-up cursor-pointer"
                  style={{
                    animationDelay: `${i * 100}ms`,
                  }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 group-hover:from-purple-600/40 group-hover:to-blue-600/40 group-hover:border-purple-500/50 transition-all flex-shrink-0">
                      <Icon className="w-6 h-6 text-purple-300 group-hover:text-purple-200 transition-colors" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative py-20 sm:py-32 border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-12 sm:gap-16 items-center">
            {/* Left */}
            <div className="space-y-8 animate-slide-up">
              <div>
                <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
                  Why Choose PredictAI?
                </h2>
                <p className="text-muted-foreground text-lg">
                  Trusted by educators and institutions worldwide to make data-driven decisions
                </p>
              </div>

              <div className="space-y-4">
                {[
                  "High prediction accuracy with advanced ML models",
                  "Real-time monitoring and instant notifications",
                  "Beautiful, intuitive dashboard interface",
                  "Actionable AI insights for interventions",
                  "Enterprise-grade security and privacy",
                ].map((benefit, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 animate-slide-up"
                    style={{
                      animationDelay: `${i * 100}ms`,
                    }}
                  >
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-foreground/90">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 sm:py-32 border-t border-white/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8 animate-slide-up">
            <h2 className="text-4xl sm:text-5xl font-bold text-foreground">
              Ready to Transform Your{" "}
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                Prediction System?
              </span>
            </h2>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Start using PredictAI today and make smarter, data-driven decisions about student performance
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link
                to="/dashboard"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold transition-all duration-300 hover:shadow-glow-lg hover:scale-105 active:scale-95"
              >
                Start Predicting Now <ArrowRight className="w-5 h-5" />
              </Link>
              <button className="w-full sm:w-auto px-8 py-4 rounded-lg glass-hover text-foreground font-semibold transition-all duration-300 hover:scale-105 active:scale-95">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 border-t border-border bg-background/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-4">
                <div className="bg-gradient-to-br from-primary to-blue-600 rounded-lg p-1.5">
                  <Brain className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">PredictAI</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs leading-relaxed">
                Empowering world-class educational institutions with predictive intelligence and actionable student insights.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4 uppercase tracking-widest text-foreground/80">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/dashboard" className="hover:text-primary transition-colors">Dashboard</Link></li>
                <li><a href="#" className="hover:text-primary transition-colors">Analytics</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">API Access</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-sm mb-4 uppercase tracking-widest text-foreground/80">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Security</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-border/50 text-center">
            <p className="text-xs text-muted-foreground">
              © 2024 PredictAI. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
      </main>

      {/* Background Decorations */}
      <div className="fixed top-0 -right-96 w-96 h-96 bg-gradient-to-br from-purple-600/10 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="fixed -bottom-96 -left-96 w-96 h-96 bg-gradient-to-tr from-blue-600/10 to-transparent rounded-full blur-3xl -z-10 pointer-events-none"></div>
    </div>
  );
}
