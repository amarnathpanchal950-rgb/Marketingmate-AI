import React, { useState } from "react";
import {
  CalendarRange,
  CheckCircle2,
  Coins,
  LayoutGrid,
  ListChecks,
  Sparkles,
  Target,
} from "lucide-react";
import PageTransition from "../../components/ui/PageTransition";
import GlassCard from "../../components/ui/GlassCard";
import AIThinkingLoader from "../../components/ui/AIThinkingLoader";
import EmptyState from "../../components/ui/EmptyState";
import { useBusiness } from "../../context/BusinessContext";
import { useToast } from "../../context/ToastContext";
import { suggestAICampaigns } from "../../services/api";

const GOALS = [
  "Increase weekend footfall",
  "Fill quiet weekday afternoons",
  "Launch a new product or collection",
  "Get more WhatsApp repeat orders",
];

export default function CampaignPlanner() {
  const { profile, products, campaigns, setCampaigns } = useBusiness();
  const { showToast } = useToast();

  const [goal, setGoal] = useState(GOALS[0]);
  const [view, setView] = useState("timeline"); // timeline | cards
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const res = await suggestAICampaigns({
        business_profile: profile,
        products,
        goal,
        duration_days: 14,
      });
      setCampaigns(res.campaigns);
      showToast("Your 14-day AI campaign plan is ready!", "success");
    } catch {
      showToast("Could not build campaign plan right now.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900 flex items-center gap-2.5">
            <CalendarRange className="w-7 h-7 text-teal-400" />
            Campaign Planner
          </h1>
          <p className="text-sm dark:text-slate-400 text-slate-600 mt-1">
            A clear 14-day roadmap tailored to your products, budget & customers.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/70 bg-white self-start">
          <button
            onClick={() => setView("timeline")}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
              view === "timeline" ? "bg-teal-500 text-slate-950" : "dark:text-slate-300 text-slate-600"
            }`}
          >
            <ListChecks className="w-3.5 h-3.5" />
            14-Day Timeline
          </button>
          <button
            onClick={() => setView("cards")}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${
              view === "cards" ? "bg-teal-500 text-slate-950" : "dark:text-slate-300 text-slate-600"
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            Card View
          </button>
        </div>
      </div>

      <GlassCard hover={false} className="p-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="flex-1">
          <label className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-400 text-slate-500 mb-2">
            What's your main goal for the next 2 weeks?
          </label>
          <select
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
          >
            {GOALS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          className="px-6 py-2.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
        >
          <Sparkles className="w-4 h-4" />
          {campaigns.length ? "Refresh Campaign Plan" : "Suggest 14-Day Plan"}
        </button>
      </GlassCard>

      {loading ? (
        <AIThinkingLoader
          label="AI is mapping out your 14-day campaign calendar…"
          subtext="Balancing your budget across Instagram, WhatsApp, and local walk-ins"
        />
      ) : campaigns.length === 0 ? (
        <EmptyState
          icon={CalendarRange}
          title="No campaigns planned yet"
          description="Pick a goal above and let MarketMate AI build a simple 2-week step-by-step calendar for your shop."
          actionLabel="Create My Campaign Plan"
          onAction={handleGenerate}
        />
      ) : view === "timeline" ? (
        <GlassCard hover={false} className="p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-bold text-lg dark:text-white text-slate-900">
              14-Day Campaign Timeline
            </h2>
            <span className="text-xs dark:text-slate-400 text-slate-500">
              Budget friendly • Step-by-step
            </span>
          </div>

          {/* 14-day bar grid */}
          <div className="space-y-4">
            {campaigns.map((c, idx) => {
              const startPct = ((Math.max(1, c.start_day || idx * 3 + 1) - 1) / 14) * 100;
              const spanDays = Math.max(2, (c.end_day || idx * 3 + 4) - (c.start_day || idx * 3 + 1) + 1);
              const widthPct = Math.min(100 - startPct, (spanDays / 14) * 100);

              return (
                <div
                  key={c.id}
                  className="p-4 rounded-2xl dark:bg-slate-900/55 bg-slate-100/80 border dark:border-slate-800 border-slate-200 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-teal-400">{c.duration}</span>
                      <h3 className="font-bold text-base dark:text-white text-slate-900">
                        {c.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 font-semibold">
                        Budget: {c.budget}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-violet-500/15 text-violet-300 font-semibold">
                        {c.channels.join(" + ")}
                      </span>
                    </div>
                  </div>

                  {/* Visual Timeline Bar */}
                  <div className="w-full h-3 rounded-full dark:bg-slate-800 bg-slate-200 relative overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-teal-400 via-emerald-400 to-violet-400"
                      style={{ left: `${startPct}%`, width: `${widthPct}%` }}
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-3 text-xs">
                    <p className="dark:text-slate-300 text-slate-700">
                      <span className="font-semibold text-teal-400">Expected Result:</span>{" "}
                      {c.expected_outcome}
                    </p>
                    <p className="dark:text-slate-300 text-slate-700">
                      <span className="font-semibold text-violet-400">Who it reaches:</span>{" "}
                      {c.target_segment}
                    </p>
                  </div>

                  <div className="pt-1 space-y-1">
                    {c.action_steps.map((step) => (
                      <p key={step} className="text-xs dark:text-slate-400 text-slate-600 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {campaigns.map((c, idx) => (
            <GlassCard key={c.id} delay={idx * 0.05} className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/15 text-teal-400">
                    {c.duration}
                  </span>
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                    <Coins className="w-3.5 h-3.5" /> {c.budget}
                  </span>
                </div>
                <h3 className="text-lg font-bold dark:text-white text-slate-900">{c.title}</h3>
                <p className="text-xs dark:text-slate-400 text-slate-600 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-violet-400" />
                  Goal: {c.goal} • {c.target_segment}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {c.channels.map((ch) => (
                    <span key={ch} className="px-2.5 py-0.5 rounded-md text-xs dark:bg-slate-800 bg-slate-200 dark:text-slate-200 text-slate-700">
                      {ch}
                    </span>
                  ))}
                </div>
                <div className="space-y-1.5 pt-1">
                  {c.action_steps.map((s) => (
                    <p key={s} className="text-xs dark:text-slate-300 text-slate-700 flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{s}</span>
                    </p>
                  ))}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-teal-500/10 border border-teal-500/20 text-xs font-medium text-teal-300">
                Expected Outcome: {c.expected_outcome}
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
