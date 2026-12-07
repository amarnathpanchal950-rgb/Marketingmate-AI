import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  BarChart3,
  Eye,
  MousePointerClick,
  ShoppingBag,
  Stethoscope,
  TrendingUp,
} from "lucide-react";
import PageTransition from "../../components/ui/PageTransition";
import GlassCard from "../../components/ui/GlassCard";
import AnimatedCounter from "../../components/ui/AnimatedCounter";
import Tooltip from "../../components/ui/Tooltip";
import { ANALYTICS_DATA_BY_RANGE } from "../../data/sampleData";

const RANGES = [
  { id: "7d", label: "Last 7 Days" },
  { id: "30d", label: "Last 30 Days" },
  { id: "90d", label: "Last 90 Days" },
];

export default function AnalyticsDashboard() {
  const [range, setRange] = useState("30d");
  const navigate = useNavigate();

  const data = ANALYTICS_DATA_BY_RANGE[range];
  const { kpis } = data;

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900 flex items-center gap-2.5">
            <BarChart3 className="w-7 h-7 text-teal-400" />
            Analytics Dashboard
          </h1>
          <p className="text-sm dark:text-slate-400 text-slate-600 mt-1">
            Clear numbers showing how many neighbors saw, clicked, and bought from you.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex p-1 rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/70 bg-white">
            {RANGES.map((r) => (
              <button
                key={r.id}
                onClick={() => setRange(r.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  range === r.id
                    ? "bg-teal-500 text-slate-950"
                    : "dark:text-slate-300 text-slate-600"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => navigate("/app/doctor", { state: { metrics: kpis } })}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition inline-flex items-center gap-1.5"
          >
            <Stethoscope className="w-4 h-4" />
            Diagnose in AI Doctor
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <GlassCard className="p-4">
          <div className="flex items-center justify-between text-xs dark:text-slate-400 text-slate-500 mb-1">
            <span className="flex items-center">
              People Reached
              <Tooltip text="Total unique local people who saw your posts or offers." />
            </span>
            <Eye className="w-4 h-4 text-teal-400" />
          </div>
          <p className="font-display text-2xl font-bold dark:text-white text-slate-900">
            <AnimatedCounter value={kpis.reach} />
          </p>
        </GlassCard>

        <GlassCard className="p-4" delay={0.04}>
          <div className="flex items-center justify-between text-xs dark:text-slate-400 text-slate-500 mb-1">
            <span className="flex items-center">
              Engagement
              <Tooltip text="Percentage of viewers who liked, commented, saved, or shared." />
            </span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="font-display text-2xl font-bold dark:text-white text-slate-900">
            <AnimatedCounter value={kpis.engagement} decimals={1} suffix="%" />
          </p>
        </GlassCard>

        <GlassCard className="p-4" delay={0.08}>
          <div className="flex items-center justify-between text-xs dark:text-slate-400 text-slate-500 mb-1">
            <span>Link / DM Clicks</span>
            <MousePointerClick className="w-4 h-4 text-sky-400" />
          </div>
          <p className="font-display text-2xl font-bold dark:text-white text-slate-900">
            <AnimatedCounter value={kpis.clicks} />
          </p>
        </GlassCard>

        <GlassCard className="p-4" delay={0.12}>
          <div className="flex items-center justify-between text-xs dark:text-slate-400 text-slate-500 mb-1">
            <span>Orders / Visits</span>
            <ShoppingBag className="w-4 h-4 text-violet-400" />
          </div>
          <p className="font-display text-2xl font-bold dark:text-white text-slate-900">
            <AnimatedCounter value={kpis.conversions} />
          </p>
        </GlassCard>

        <GlassCard className="p-4 col-span-2 lg:col-span-1" delay={0.16}>
          <div className="flex items-center justify-between text-xs dark:text-slate-400 text-slate-500 mb-1">
            <span className="flex items-center">
              Return (ROI)
              <Tooltip text={`₹${kpis.revenue.toLocaleString("en-IN")} earned from ₹${kpis.adSpend.toLocaleString("en-IN")} spent.`} />
            </span>
          </div>
          <p className="font-display text-2xl font-bold gradient-text">
            <AnimatedCounter value={kpis.roi} decimals={1} suffix="x" />
          </p>
        </GlassCard>
      </div>

      {/* Line + Bar Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard hover={false} className="p-6">
          <h2 className="font-bold text-base dark:text-white text-slate-900 mb-1">
            Reach Growth Over Time
          </h2>
          <p className="text-xs dark:text-slate-400 text-slate-500 mb-4">
            How steadily your neighborhood visibility is growing
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.trend}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid rgba(20,184,166,0.3)",
                    borderRadius: "12px",
                    color: "#f8fafc",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="reach"
                  name="Reach"
                  stroke="#14b8a6"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#2dd4bf" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard hover={false} className="p-6">
          <h2 className="font-bold text-base dark:text-white text-slate-900 mb-1">
            Clicks & Orders by Platform
          </h2>
          <p className="text-xs dark:text-slate-400 text-slate-500 mb-4">
            See which app brings real customer action
          </p>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.channels}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.12)" />
                <XAxis dataKey="channel" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <RechartsTooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid rgba(139,92,246,0.3)",
                    borderRadius: "12px",
                    color: "#f8fafc",
                    fontSize: "12px",
                  }}
                />
                <Bar dataKey="clicks" name="Clicks" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
                <Bar dataKey="conversions" name="Orders" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Pie Chart */}
      <GlassCard hover={false} className="p-6">
        <div className="grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="font-bold text-lg dark:text-white text-slate-900 mb-1">
              Where Your Customers Come From
            </h2>
            <p className="text-xs dark:text-slate-400 text-slate-500 mb-5">
              Breakdown of total inquiries across your marketing channels
            </p>
            <div className="space-y-3">
              {data.trafficSplit.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="dark:text-slate-200 text-slate-700 font-medium">
                      {item.name}
                    </span>
                  </div>
                  <span className="font-bold text-teal-400">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.trafficSplit}
                  dataKey="value"
                  nameKey="name"
                  outerRadius={90}
                  stroke="none"
                >
                  {data.trafficSplit.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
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
                  formatter={(v) => [`${v}%`, "Share"]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </GlassCard>
    </PageTransition>
  );
}
