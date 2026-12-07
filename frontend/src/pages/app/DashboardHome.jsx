import React from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BarChart3,
  CalendarRange,
  CheckCircle2,
  Circle,
  Package,
  Sparkles,
  Stethoscope,
  TrendingUp,
  Users,
  Wand2,
} from "lucide-react";
import PageTransition from "../../components/ui/PageTransition";
import GlassCard from "../../components/ui/GlassCard";
import AnimatedCounter from "../../components/ui/AnimatedCounter";
import Tooltip from "../../components/ui/Tooltip";
import { useAuth } from "../../context/AuthContext";
import { useBusiness } from "../../context/BusinessContext";

export default function DashboardHome() {
  const { user } = useAuth();
  const { profile, products, savedContent, campaigns, doctorReport } = useBusiness();
  const navigate = useNavigate();

  const quickActions = [
    {
      title: "Create Post",
      desc: "Write Instagram, Facebook & WhatsApp captions in seconds",
      icon: Wand2,
      to: "/app/content",
      gradient: "from-teal-400 to-emerald-400",
    },
    {
      title: "Plan Campaign",
      desc: "Get a guided 14-day promotion timeline for your shop",
      icon: CalendarRange,
      to: "/app/campaigns",
      gradient: "from-violet-400 to-indigo-400",
    },
    {
      title: "See Insights",
      desc: "Check reach, clicks, and run your AI Marketing Doctor",
      icon: BarChart3,
      to: "/app/analytics",
      gradient: "from-sky-400 to-teal-400",
    },
  ];

  const checklist = [
    {
      done: Boolean(profile?.business_name),
      label: "Complete your Business Profile",
      to: "/app/profile",
    },
    {
      done: products.length > 0,
      label: "Add at least 1 product or service",
      to: "/app/products",
    },
    {
      done: savedContent.length > 0,
      label: "Generate & save your first AI post",
      to: "/app/content",
    },
    {
      done: Boolean(doctorReport),
      label: "Run an AI Marketing Doctor checkup",
      to: "/app/doctor",
    },
  ];

  const completedSteps = checklist.filter((c) => c.done).length;

  return (
    <PageTransition className="space-y-6">
      {/* Greeting Banner */}
      <GlassCard hover={false} className="p-6 sm:p-8 bg-gradient-to-r from-teal-500/10 via-emerald-500/5 to-violet-500/10 border-teal-500/25">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-400">
              <Sparkles className="w-3.5 h-3.5" />
              Welcome back, {user?.displayName || "Business Owner"}
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900">
              {profile?.business_name
                ? `Let's grow ${profile.business_name} today`
                : "Let's set up your shop in 2 minutes"}
            </h1>
            <p className="text-sm dark:text-slate-300 text-slate-600 max-w-xl">
              Pick a quick action below — everything is written in plain language so you can focus on your customers.
            </p>
          </div>

          <button
            onClick={() => navigate("/app/doctor")}
            className="shrink-0 inline-flex items-center gap-3 px-5 py-3.5 rounded-2xl bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950 font-semibold text-sm hover:shadow-glow transition active:scale-95"
          >
            <Stethoscope className="w-5 h-5" />
            <div className="text-left">
              <p className="leading-tight">Run AI Marketing Doctor</p>
              <p className="text-[11px] opacity-80 font-medium">
                {doctorReport ? `Last Score: ${doctorReport.health_score}/100` : "Get your 0–100 Health Score"}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>
      </GlassCard>

      {/* Quick Actions */}
      <div>
        <h2 className="text-sm font-semibold uppercase tracking-wider dark:text-slate-400 text-slate-500 mb-3">
          Quick Actions
        </h2>
        <div className="grid md:grid-cols-3 gap-4">
          {quickActions.map((act, i) => {
            const Icon = act.icon;
            return (
              <GlassCard
                key={act.title}
                delay={i * 0.05}
                onClick={() => navigate(act.to)}
                className="p-5 flex items-start gap-4 group"
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${act.gradient} text-slate-950 flex items-center justify-center shrink-0 group-hover:scale-105 transition`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-base dark:text-white text-slate-900">
                      {act.title}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-teal-400 group-hover:translate-x-1 transition" />
                  </div>
                  <p className="text-xs dark:text-slate-400 text-slate-600 mt-1 leading-relaxed">
                    {act.desc}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>

      {/* Animated Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <GlassCard className="p-5">
          <div className="flex items-center justify-between text-xs dark:text-slate-400 text-slate-500 mb-1">
            <span>Products Listed</span>
            <Package className="w-4 h-4 text-teal-400" />
          </div>
          <p className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900">
            <AnimatedCounter value={products.length} />
          </p>
          <p className="text-xs text-emerald-400 mt-1">Ready for AI posts</p>
        </GlassCard>

        <GlassCard className="p-5" delay={0.05}>
          <div className="flex items-center justify-between text-xs dark:text-slate-400 text-slate-500 mb-1">
            <span>Saved AI Posts</span>
            <Wand2 className="w-4 h-4 text-violet-400" />
          </div>
          <p className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900">
            <AnimatedCounter value={savedContent.length} />
          </p>
          <p className="text-xs dark:text-slate-400 text-slate-500 mt-1">Copy anytime</p>
        </GlassCard>

        <GlassCard className="p-5" delay={0.1}>
          <div className="flex items-center justify-between text-xs dark:text-slate-400 text-slate-500 mb-1">
            <span className="flex items-center">
              30-Day Reach
              <Tooltip text="How many local people saw your posts in the last 30 days." />
            </span>
            <Users className="w-4 h-4 text-sky-400" />
          </div>
          <p className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900">
            <AnimatedCounter value={32600} />
          </p>
          <p className="text-xs text-emerald-400 mt-1">+18% vs last month</p>
        </GlassCard>

        <GlassCard className="p-5" delay={0.15}>
          <div className="flex items-center justify-between text-xs dark:text-slate-400 text-slate-500 mb-1">
            <span className="flex items-center">
              Estimated ROI
              <Tooltip text="For every ₹1 you spend on promotions, you earn ₹3.1 back in sales." />
            </span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="font-display text-2xl sm:text-3xl font-bold gradient-text">
            <AnimatedCounter value={3.1} decimals={1} suffix="x" />
          </p>
          <p className="text-xs text-emerald-400 mt-1">Healthy return</p>
        </GlassCard>
      </div>

      {/* Checklist + Next Tip */}
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard hover={false} className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-bold text-lg dark:text-white text-slate-900">
                Your Growth Checklist
              </h3>
              <p className="text-xs dark:text-slate-400 text-slate-500">
                {completedSteps} of {checklist.length} simple steps completed
              </p>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/15 text-teal-400">
              {Math.round((completedSteps / checklist.length) * 100)}%
            </span>
          </div>

          <div className="w-full h-2 rounded-full dark:bg-slate-800 bg-slate-200 mb-4 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 transition-all duration-500"
              style={{ width: `${(completedSteps / checklist.length) * 100}%` }}
            />
          </div>

          <div className="space-y-2.5">
            {checklist.map((item) => (
              <button
                key={item.label}
                onClick={() => navigate(item.to)}
                className="w-full flex items-center justify-between p-3 rounded-xl dark:bg-slate-900/50 bg-slate-100/80 hover:border-teal-500/40 border border-transparent transition text-left"
              >
                <div className="flex items-center gap-3">
                  {item.done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-500 shrink-0" />
                  )}
                  <span
                    className={`text-sm font-medium ${
                      item.done
                        ? "line-through dark:text-slate-400 text-slate-500"
                        : "dark:text-slate-100 text-slate-800"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-teal-400" />
              </button>
            ))}
          </div>
        </GlassCard>

        <GlassCard hover={false} className="p-6 flex flex-col justify-between">
          <div>
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/15 text-violet-400 mb-3">
              Today's Friendly Tip
            </span>
            <h3 className="font-bold text-lg dark:text-white text-slate-900 mb-2">
              {campaigns.length > 0
                ? `Active Plan: ${campaigns[0].title}`
                : "Fill quiet weekday afternoons without hurting your profits"}
            </h3>
            <p className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
              {campaigns.length > 0
                ? campaigns[0].expected_outcome
                : "Instead of giving flat discounts all week, create a 2-hour 'Happy Hour Combo' on Tuesday–Thursday afternoon and share it on WhatsApp Status."}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              onClick={() => navigate("/app/offers")}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition"
            >
              See Smart Offer Ideas
            </button>
            <button
              onClick={() => navigate("/app/segments")}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold border dark:border-slate-700 border-slate-300 dark:text-slate-200 text-slate-800 hover:border-teal-400/50 transition"
            >
              Explore Customer Groups
            </button>
          </div>
        </GlassCard>
      </div>
    </PageTransition>
  );
}
