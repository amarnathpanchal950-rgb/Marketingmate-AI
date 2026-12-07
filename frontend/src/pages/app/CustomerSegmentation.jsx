import React, { useEffect, useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";
import { Clock, MessageSquare, RefreshCw, Sparkles, Users, Wallet } from "lucide-react";
import PageTransition from "../../components/ui/PageTransition";
import GlassCard from "../../components/ui/GlassCard";
import AIThinkingLoader from "../../components/ui/AIThinkingLoader";
import { useBusiness } from "../../context/BusinessContext";
import { useToast } from "../../context/ToastContext";
import { segmentCustomersAI } from "../../services/api";

export default function CustomerSegmentation() {
  const { profile, products, segments, setSegments } = useBusiness();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const runSegmentation = async (silent = false) => {
    setLoading(true);
    try {
      const res = await segmentCustomersAI({
        business_profile: profile,
        products,
      });
      setSegments(res.segments);
      if (!silent) showToast("Customer groups updated for your business!", "success");
    } catch {
      if (!silent) showToast("Could not analyze customer groups right now.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (segments.length === 0) {
      runSegmentation(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900 flex items-center gap-2.5">
            <Users className="w-7 h-7 text-teal-400" />
            Customer Groups
          </h1>
          <p className="text-sm dark:text-slate-400 text-slate-600 mt-1">
            Understand who buys from you, what they care about, and the best app to reach them.
          </p>
        </div>

        <button
          onClick={() => runSegmentation(false)}
          disabled={loading}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition self-start sm:self-auto disabled:opacity-60"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
          Re-Analyze Customers
        </button>
      </div>

      {loading ? (
        <AIThinkingLoader
          label="AI is identifying your buyer groups…"
          subtext={`Looking at ${profile?.business_type || "your business"} patterns in ${profile?.location || "your area"}`}
          cards={3}
        />
      ) : (
        <div className="grid lg:grid-cols-3 gap-6 items-start">
          {/* Donut Chart */}
          <GlassCard hover={false} className="p-6 lg:sticky lg:top-24">
            <h2 className="font-bold text-lg dark:text-white text-slate-900 mb-1">
              Customer Mix
            </h2>
            <p className="text-xs dark:text-slate-400 text-slate-500 mb-4">
              Share of your neighborhood buyers
            </p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={segments}
                    dataKey="size_percent"
                    nameKey="name"
                    innerRadius={62}
                    outerRadius={94}
                    paddingAngle={4}
                    stroke="none"
                  >
                    {segments.map((seg) => (
                      <Cell key={seg.id} fill={seg.color || "#14b8a6"} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: "#0f172a",
                      border: "1px solid rgba(20,184,166,0.3)",
                      borderRadius: "12px",
                      color: "#f8fafc",
                      fontSize: "12px",
                    }}
                    formatter={(value) => [`${value}% of customers`, "Share"]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 mt-2">
              {segments.map((seg) => (
                <div key={seg.id} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: seg.color }}
                    />
                    <span className="dark:text-slate-200 text-slate-700 font-medium truncate">
                      {seg.name}
                    </span>
                  </div>
                  <span className="font-bold text-teal-400">{seg.size_percent}%</span>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Segment Cards */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
            {segments.map((seg, idx) => (
              <GlassCard key={seg.id} delay={idx * 0.06} className="p-5 space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold mb-1.5"
                      style={{
                        backgroundColor: `${seg.color}22`,
                        color: seg.color,
                      }}
                    >
                      {seg.size_percent}% of Sales • Ages {seg.age_group}
                    </span>
                    <h3 className="font-bold text-base dark:text-white text-slate-900">
                      {seg.name}
                    </h3>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {seg.interests.map((interest) => (
                    <span
                      key={interest}
                      className="px-2.5 py-1 rounded-lg text-[11px] dark:bg-slate-800/80 bg-slate-200 dark:text-slate-300 text-slate-700"
                    >
                      {interest}
                    </span>
                  ))}
                </div>

                <div className="space-y-1.5 text-xs dark:text-slate-300 text-slate-700 pt-1">
                  <p className="flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                    <span>
                      <strong>Best Channel:</strong> {seg.best_channel}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                    <span>
                      <strong>Peak Time:</strong> {seg.peak_time}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Wallet className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>
                      <strong>Avg. Spend:</strong> {seg.avg_spend}
                    </span>
                  </p>
                </div>

                <div className="p-3 rounded-xl dark:bg-teal-500/10 bg-teal-500/10 border border-teal-500/20 text-xs dark:text-teal-200 text-teal-800 flex items-start gap-2">
                  <MessageSquare className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                  <span>{seg.messaging_tip}</span>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}
    </PageTransition>
  );
}
