import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Activity,
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  Stethoscope,
  Wand2,
} from "lucide-react";
import PageTransition from "../../components/ui/PageTransition";
import GlassCard from "../../components/ui/GlassCard";
import AnimatedCounter from "../../components/ui/AnimatedCounter";
import AIThinkingLoader from "../../components/ui/AIThinkingLoader";
import Tooltip from "../../components/ui/Tooltip";
import { useBusiness } from "../../context/BusinessContext";
import { useToast } from "../../context/ToastContext";
import { runMarketingDoctorAI } from "../../services/api";

function HealthGauge({ score }) {
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.max(0, Math.min(100, score));
  const offset = circumference - (clamped / 100) * circumference;

  const color =
    clamped >= 78 ? "#10b981" : clamped >= 58 ? "#14b8a6" : "#f59e0b";

  return (
    <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
        <circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke="rgba(148, 163, 184, 0.18)"
          strokeWidth="14"
        />
        <motion.circle
          cx="90"
          cy="90"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.1, ease: "easeOut" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xs font-semibold uppercase tracking-wider dark:text-slate-400 text-slate-500">
          Health Score
        </span>
        <span className="font-display text-4xl font-extrabold dark:text-white text-slate-900">
          <AnimatedCounter value={clamped} />
        </span>
        <span className="text-xs font-semibold" style={{ color }}>
          out of 100
        </span>
      </div>
    </div>
  );
}

export default function MarketingDoctor() {
  const { profile, doctorReport, setDoctorReport } = useBusiness();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const passed = location.state?.metrics;

  const [metrics, setMetrics] = useState({
    reach: passed?.reach || 12400,
    engagement_rate: passed?.engagement || 2.6,
    clicks: passed?.clicks || 245,
    conversions: passed?.conversions || 24,
    ad_spend: passed?.adSpend || 4500,
    revenue_generated: passed?.revenue || 16200,
    top_channel: "Instagram",
    posting_frequency_per_week: 2,
  });

  const [loading, setLoading] = useState(false);

  const runCheckup = async (silent = false) => {
    setLoading(true);
    try {
      const res = await runMarketingDoctorAI({
        business_profile: profile,
        metrics: {
          ...metrics,
          reach: Number(metrics.reach),
          engagement_rate: Number(metrics.engagement_rate),
          clicks: Number(metrics.clicks),
          conversions: Number(metrics.conversions),
          ad_spend: Number(metrics.ad_spend),
          revenue_generated: Number(metrics.revenue_generated),
          posting_frequency_per_week: Number(metrics.posting_frequency_per_week),
        },
      });
      setDoctorReport(res);
      if (!silent) showToast("AI Marketing Doctor checkup complete!", "success");
    } catch {
      if (!silent) showToast("Couldn't run diagnosis right now.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!doctorReport) {
      runCheckup(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateMetric = (key, val) =>
    setMetrics((prev) => ({ ...prev, [key]: val }));

  const severityStyle = {
    high: "border-rose-500/35 bg-rose-500/10 text-rose-300",
    medium: "border-amber-500/35 bg-amber-500/10 text-amber-300",
    low: "border-sky-500/35 bg-sky-500/10 text-sky-300",
  };

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-gradient-to-r from-teal-400 to-violet-400 text-slate-950 mb-2">
            Signature AI Feature
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900 flex items-center gap-2.5">
            <Stethoscope className="w-7 h-7 text-teal-400" />
            AI Marketing Doctor
          </h1>
          <p className="text-sm dark:text-slate-400 text-slate-600 mt-1">
            Enter your latest numbers — get an instant 0–100 Health Score and clear steps to boost sales.
          </p>
        </div>
      </div>

      {/* Metrics Input Panel */}
      <GlassCard hover={false} className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-base dark:text-white text-slate-900 flex items-center gap-2">
            <Activity className="w-4 h-4 text-teal-400" />
            Your Recent Campaign Numbers
            <Tooltip text="Don't know exact numbers? Use our pre-filled estimate or enter rough weekly figures." />
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {[
            { key: "reach", label: "People Reached" },
            { key: "engagement_rate", label: "Engagement (%)" },
            { key: "clicks", label: "Link / DM Clicks" },
            { key: "conversions", label: "Orders / Visits" },
            { key: "ad_spend", label: "Promo Spend (₹)" },
            { key: "revenue_generated", label: "Sales Earned (₹)" },
            { key: "posting_frequency_per_week", label: "Posts / Week" },
          ].map((f) => (
            <div key={f.key}>
              <label className="block text-[11px] font-medium dark:text-slate-400 text-slate-600 mb-1">
                {f.label}
              </label>
              <input
                type="number"
                step="any"
                value={metrics[f.key]}
                onChange={(e) => updateMetric(f.key, e.target.value)}
                className="w-full px-3 py-2 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900/70 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
              />
            </div>
          ))}

          <div>
            <label className="block text-[11px] font-medium dark:text-slate-400 text-slate-600 mb-1">
              Main Channel
            </label>
            <select
              value={metrics.top_channel}
              onChange={(e) => updateMetric("top_channel", e.target.value)}
              className="w-full px-3 py-2 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
            >
              <option value="Instagram">Instagram</option>
              <option value="WhatsApp">WhatsApp</option>
              <option value="Facebook">Facebook</option>
              <option value="Google Maps">Google Maps</option>
            </select>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            onClick={() => runCheckup(false)}
            disabled={loading}
            className="px-6 py-2.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition inline-flex items-center gap-2 disabled:opacity-60"
          >
            <Sparkles className="w-4 h-4" />
            Run Diagnosis Now
          </button>
        </div>
      </GlassCard>

      {loading ? (
        <AIThinkingLoader
          label="AI Marketing Doctor is examining your numbers…"
          subtext="Checking reach, clicks, posting rhythm, and profit return"
          cards={2}
        />
      ) : (
        doctorReport && (
          <div className="grid lg:grid-cols-3 gap-6 items-start">
            {/* Health Score Gauge Card */}
            <GlassCard hover={false} className="p-6 text-center space-y-4 border-teal-500/30">
              <HealthGauge score={doctorReport.health_score} />
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-teal-500/15 text-teal-400 mb-2">
                  {doctorReport.grade_label}
                </span>
                <p className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
                  {doctorReport.summary}
                </p>
              </div>
              <button
                onClick={() => navigate("/app/content")}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition inline-flex items-center justify-center gap-2"
              >
                <Wand2 className="w-3.5 h-3.5" />
                Fix Posts with AI Writer
              </button>
            </GlassCard>

            {/* Problems & Actionable Improvements */}
            <div className="lg:col-span-2 space-y-5">
              <GlassCard hover={false} className="p-6 space-y-3">
                <h2 className="font-bold text-lg dark:text-white text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                  What Needs Attention
                </h2>
                <div className="space-y-3">
                  {doctorReport.problems.map((prob, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-xl border ${
                        severityStyle[prob.severity] || severityStyle.medium
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="font-bold text-sm dark:text-white text-slate-900">
                          {prob.title}
                        </h3>
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-black/20">
                          {prob.severity} priority
                        </span>
                      </div>
                      <p className="text-xs dark:text-slate-200 text-slate-700 leading-relaxed">
                        {prob.plain_explanation}
                      </p>
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard hover={false} className="p-6 space-y-3">
                <h2 className="font-bold text-lg dark:text-white text-slate-900 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  Exact Action Plan to Improve Sales
                </h2>
                <div className="space-y-3">
                  {doctorReport.improvements.map((imp, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl dark:bg-slate-900/60 bg-slate-100 border dark:border-slate-800 border-slate-200 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-400">
                          {imp.priority}
                        </span>
                        <span className="text-xs font-semibold text-teal-400">
                          Expected: {imp.expected_result}
                        </span>
                      </div>
                      <h3 className="font-bold text-sm dark:text-white text-slate-900">
                        {imp.action}
                      </h3>
                      <p className="text-xs dark:text-slate-300 text-slate-600 flex items-start gap-1.5">
                        <ArrowRight className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                        <span>{imp.how_to_do_it}</span>
                      </p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        )
      )}
    </PageTransition>
  );
}
