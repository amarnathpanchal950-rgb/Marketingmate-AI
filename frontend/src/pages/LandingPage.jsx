import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CalendarRange,
  Check,
  ChevronDown,
  Coffee,
  Home,
  Minus,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Store,
  Tag,
  Users,
  Utensils,
  Wand2,
  X,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";
import ScrollReveal from "../components/ui/ScrollReveal";
import GlassCard from "../components/ui/GlassCard";
import PageTransition from "../components/ui/PageTransition";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import {
  COMPETITOR_ROWS,
  FAQ_ITEMS,
  LANDING_FEATURES,
  PRICING_PLANS,
} from "../data/sampleData";

const TYPING_PHRASES = [
  "Your Local Café",
  "Your Clothing Boutique",
  "Your Family Restaurant",
  "Your Home Business",
];

const FEATURE_ICONS = [
  Store,
  Wand2,
  CalendarRange,
  Users,
  Tag,
  BarChart3,
  Stethoscope,
];

const TARGET_CUSTOMERS = [
  { name: "Cafés & Bakeries", icon: Coffee, desc: "Fill quiet afternoon hours with tempting combos & Reels." },
  { name: "Local Shops", icon: Store, desc: "Turn neighborhood passersby into loyal WhatsApp regulars." },
  { name: "Restaurants", icon: Utensils, desc: "Promote weekend specials, family platters & dine-in offers." },
  { name: "Clothing Stores", icon: ShoppingBag, desc: "Launch festive collections & lookbook captions in seconds." },
  { name: "Home Businesses", icon: Home, desc: "Grow homemade food, crafts & baking orders from your phone." },
];

export default function LandingPage() {
  const prefersReduced = useReducedMotion();
  const { loginAsDemo } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typed, setTyped] = useState(prefersReduced ? TYPING_PHRASES[0] : "");
  const [isDeleting, setIsDeleting] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (prefersReduced) {
      setTyped(TYPING_PHRASES[0]);
      return;
    }

    const current = TYPING_PHRASES[phraseIdx];
    const speed = isDeleting ? 42 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        const next = current.slice(0, typed.length + 1);
        setTyped(next);
        if (next === current) {
          setTimeout(() => setIsDeleting(true), 1400);
        }
      } else {
        const next = current.slice(0, typed.length - 1);
        setTyped(next);
        if (next === "") {
          setIsDeleting(false);
          setPhraseIdx((i) => (i + 1) % TYPING_PHRASES.length);
        }
      }
    }, speed);

    return () => clearTimeout(timer);
  }, [typed, isDeleting, phraseIdx, prefersReduced]);

  const handleInstantDemo = () => {
    loginAsDemo();
    showToast("Welcome to Chai & Crumb Café demo!", "success");
    navigate("/app");
  };

  const renderCompareCell = (val) => {
    if (val === true)
      return <Check className="w-5 h-5 text-emerald-400 mx-auto" />;
    if (val === false)
      return <X className="w-5 h-5 text-rose-400/80 mx-auto" />;
    if (val === "Partial" || val === "Basic")
      return <span className="inline-flex items-center gap-1 text-amber-400 text-xs font-medium"><Minus className="w-3.5 h-3.5" /> {val}</span>;
    return <span className="text-xs sm:text-sm font-medium">{val}</span>;
  };

  return (
    <PageTransition>
      <div className="min-h-screen dark:bg-[#070b16] bg-slate-50 relative overflow-x-hidden">
        <Navbar />

        {/* HERO SECTION */}
        <section className="relative pt-16 pb-24 sm:pt-24 sm:pb-32 overflow-hidden bg-grid-pattern">
          {/* Floating gradient orbs */}
          {!prefersReduced && (
            <>
              <motion.div
                animate={{ x: [0, 35, 0], y: [0, -25, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -top-24 left-1/4 w-80 h-80 rounded-full bg-teal-500/20 blur-[110px]"
              />
              <motion.div
                animate={{ x: [0, -30, 0], y: [0, 35, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute top-28 right-[18%] w-96 h-96 rounded-full bg-violet-600/20 blur-[120px]"
              />
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute -bottom-20 left-1/2 -translate-x-1/2 w-[28rem] h-56 rounded-full bg-emerald-500/15 blur-[120px]"
              />
            </>
          )}

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-xs sm:text-sm font-medium mb-6"
            >
              <Sparkles className="w-4 h-4" />
              Made for Non-Technical Small Business Owners • Powered by Gemini AI
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight dark:text-white text-slate-900 max-w-4xl mx-auto leading-[1.12]"
            >
              Smart AI Marketing Built for{" "}
              <span className="block mt-2 gradient-text min-h-[1.25em]">
                {typed}
                <span className="inline-block w-0.5 h-9 sm:h-12 bg-teal-400 ml-1 align-middle animate-pulse" />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="mt-6 text-base sm:text-lg dark:text-slate-300 text-slate-600 max-w-2xl mx-auto leading-relaxed"
            >
              No agencies, no jargon, no guesswork. Write Instagram & WhatsApp posts, plan 14-day campaigns, discover customer groups, and get an AI Marketing Doctor checkup in minutes.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button
                onClick={handleInstantDemo}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-semibold text-slate-950 bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-300 hover:shadow-glow transition active:scale-95 inline-flex items-center justify-center gap-2"
              >
                Try Live Demo Instantly
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                to="/login"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl font-semibold border dark:border-slate-700 border-slate-300 dark:text-slate-100 text-slate-800 hover:border-teal-400/60 hover:bg-teal-500/10 transition inline-flex items-center justify-center gap-2"
              >
                Create Free Account
              </Link>
            </motion.div>

            {/* Quick metric preview strip */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
            >
              {[
                { label: "Setup Time", val: "2 Mins" },
                { label: "Starting Price", val: "₹0 Free" },
                { label: "AI Channels", val: "IG • FB • WA" },
                { label: "Signature Tool", val: "AI Doctor 0–100" },
              ].map((stat) => (
                <div key={stat.label} className="glass-card p-4 text-center">
                  <p className="text-lg sm:text-xl font-bold gradient-text">{stat.val}</p>
                  <p className="text-xs dark:text-slate-400 text-slate-500 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* PROBLEM / SOLUTION */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-400">
                Why MarketMate AI?
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 dark:text-white text-slate-900">
                Small Businesses Deserve Agency-Level Growth Without Agency Prices
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6">
            <ScrollReveal delay={0.05}>
              <GlassCard className="p-7 border-rose-500/20 h-full">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-rose-500/15 text-rose-400 mb-4">
                  The Everyday Struggle
                </span>
                <h3 className="text-xl font-bold dark:text-white text-slate-900 mb-4">
                  What Shop Owners Deal With Today
                </h3>
                <ul className="space-y-3 text-sm dark:text-slate-300 text-slate-600">
                  <li>• Too busy serving customers to figure out what to post on Instagram or WhatsApp.</li>
                  <li>• Marketing agencies charge ₹20,000+/month — out of reach for neighborhood shops.</li>
                  <li>• Confusing analytics tools use jargon like "CTR" and "ROAS" with zero clear advice.</li>
                  <li>• Random discounts hurt profit margins instead of bringing repeat buyers.</li>
                </ul>
              </GlassCard>
            </ScrollReveal>

            <ScrollReveal delay={0.12}>
              <GlassCard className="p-7 border-teal-500/30 h-full">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-teal-500/15 text-teal-400 mb-4">
                  The MarketMate Way
                </span>
                <h3 className="text-xl font-bold dark:text-white text-slate-900 mb-4">
                  Your Friendly AI Marketing Partner
                </h3>
                <ul className="space-y-3 text-sm dark:text-slate-300 text-slate-600">
                  <li>• Generates ready-to-post captions, hashtags & WhatsApp offers in 10 seconds.</li>
                  <li>• Plans your 14-day calendar, target customer groups & combos automatically.</li>
                  <li>• Shows plain-English numbers and a 0–100 Health Score via AI Marketing Doctor.</li>
                  <li>• Costs less than one cup of coffee a day (Free tier + ₹299/mo Starter).</li>
                </ul>
              </GlassCard>
            </ScrollReveal>
          </div>
        </section>

        {/* 7 FEATURE CARDS */}
        <section id="features" className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-400">
                7 Guided Tools in One Workspace
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 dark:text-white text-slate-900">
                Everything You Need to Attract & Keep Local Customers
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {LANDING_FEATURES.map((feat, i) => {
              const Icon = FEATURE_ICONS[i] || Sparkles;
              const isLast = i === 6;
              return (
                <ScrollReveal
                  key={feat.title}
                  delay={i * 0.05}
                  className={isLast ? "sm:col-span-2 lg:col-span-3" : ""}
                >
                  <GlassCard
                    className={`p-6 h-full ${
                      isLast
                        ? "border-teal-400/40 bg-gradient-to-r from-teal-500/10 via-emerald-500/5 to-violet-500/10"
                        : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-teal-400/20 to-violet-500/20 border border-teal-500/30 flex items-center justify-center text-teal-400">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-teal-500/15 text-teal-400">
                        {feat.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold dark:text-white text-slate-900 mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
                      {feat.desc}
                    </p>
                  </GlassCard>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-400">
                How It Works
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 dark:text-white text-slate-900">
                From Zero to Full Marketing Plan in 3 Simple Steps
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                title: "Tell Us About Your Shop",
                desc: "Enter your business name, city, products, and friendly tone in our 2-minute guided wizard.",
              },
              {
                step: "02",
                title: "Generate Posts, Offers & Plans",
                desc: "Click once to get Instagram captions, WhatsApp promos, customer groups, and combo deals.",
              },
              {
                step: "03",
                title: "Check Your Marketing Doctor",
                desc: "Track clicks & sales in simple charts, get a 0–100 Health Score, and apply quick weekly fixes.",
              },
            ].map((item, idx) => (
              <ScrollReveal key={item.step} delay={idx * 0.08}>
                <GlassCard className="p-7 h-full relative overflow-hidden">
                  <span className="font-display text-5xl font-extrabold text-teal-500/15 absolute top-4 right-5">
                    {item.step}
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-teal-500/20 text-teal-400 font-bold flex items-center justify-center mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold dark:text-white text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* TARGET CUSTOMERS */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-400">
                Who It's Built For
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 dark:text-white text-slate-900">
                Tailored for Every Neighborhood Business
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {TARGET_CUSTOMERS.map((cust, i) => {
              const Icon = cust.icon;
              return (
                <ScrollReveal key={cust.name} delay={i * 0.05}>
                  <GlassCard className="p-5 text-center h-full flex flex-col items-center">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-teal-400/20 to-emerald-400/20 text-teal-400 flex items-center justify-center mb-3">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-bold text-sm dark:text-white text-slate-900 mb-1.5">
                      {cust.name}
                    </h3>
                    <p className="text-xs dark:text-slate-400 text-slate-600 leading-relaxed">
                      {cust.desc}
                    </p>
                  </GlassCard>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* PRICING + REVENUE MODEL */}
        <section id="pricing" className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-400">
                Simple, Honest Pricing
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 dark:text-white text-slate-900">
                Start Free, Upgrade Only When You Grow
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {PRICING_PLANS.map((plan, idx) => (
              <ScrollReveal key={plan.name} delay={idx * 0.08}>
                <GlassCard
                  className={`p-7 h-full flex flex-col ${
                    plan.popular
                      ? "border-teal-400/60 shadow-glow relative"
                      : ""
                  }`}
                >
                  {plan.popular && (
                    <span className="absolute -top-3 right-6 px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-xl font-bold dark:text-white text-slate-900">
                    {plan.name}
                  </h3>
                  <div className="mt-3 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-extrabold gradient-text">
                      {plan.price}
                    </span>
                    <span className="text-sm dark:text-slate-400 text-slate-500">
                      {plan.period}
                    </span>
                  </div>
                  <p className="mt-3 text-sm dark:text-slate-300 text-slate-600">
                    {plan.desc}
                  </p>
                  <ul className="mt-6 space-y-2.5 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm dark:text-slate-200 text-slate-700">
                        <Check className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/login"
                    className={`mt-7 w-full py-3 rounded-xl font-semibold text-sm text-center transition ${
                      plan.popular
                        ? "bg-gradient-to-r from-teal-400 to-emerald-400 text-slate-950 hover:shadow-glow"
                        : "border dark:border-slate-700 border-slate-300 dark:text-white text-slate-900 hover:border-teal-400/60"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </GlassCard>
              </ScrollReveal>
            ))}
          </div>

          {/* Revenue Model */}
          <ScrollReveal delay={0.15} className="mt-10">
            <GlassCard className="p-6 sm:p-8 border-violet-500/25">
              <div className="grid md:grid-cols-3 gap-6 items-center">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-violet-400">
                    Sustainable Revenue Model
                  </span>
                  <h3 className="text-xl font-bold dark:text-white text-slate-900 mt-1">
                    Built to Scale Across 60M+ SMBs
                  </h3>
                </div>
                <div className="md:col-span-2 grid sm:grid-cols-3 gap-4 text-sm">
                  <div className="p-4 rounded-xl dark:bg-slate-900/60 bg-slate-100">
                    <p className="font-bold text-teal-400">Freemium SaaS</p>
                    <p className="text-xs dark:text-slate-400 text-slate-600 mt-1">
                      ₹0 entry hooks owners; ₹299–₹699/mo unlocks unlimited AI & campaigns.
                    </p>
                  </div>
                  <div className="p-4 rounded-xl dark:bg-slate-900/60 bg-slate-100">
                    <p className="font-bold text-emerald-400">Festival Add-on Packs</p>
                    <p className="text-xs dark:text-slate-400 text-slate-600 mt-1">
                      One-tap Diwali, Eid, Onam & New Year campaign bundles (₹99/pack).
                    </p>
                  </div>
                  <div className="p-4 rounded-xl dark:bg-slate-900/60 bg-slate-100">
                    <p className="font-bold text-violet-400">B2B POS Partners</p>
                    <p className="text-xs dark:text-slate-400 text-slate-600 mt-1">
                      White-label distribution via billing apps, payment & merchant networks.
                    </p>
                  </div>
                </div>
              </div>
            </GlassCard>
          </ScrollReveal>
        </section>

        {/* COMPETITOR COMPARISON TABLE */}
        <section id="compare" className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-400">
                Side-by-Side Comparison
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 dark:text-white text-slate-900">
                Why Owners Switch to MarketMate AI
              </h2>
            </div>
          </ScrollReveal>

          <ScrollReveal>
            <GlassCard hover={false} className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[640px]">
                <thead>
                  <tr className="border-b dark:border-slate-800 border-slate-200 text-xs uppercase tracking-wider">
                    <th className="p-4 dark:text-slate-400 text-slate-500">Capability</th>
                    <th className="p-4 text-center text-teal-400 font-bold bg-teal-500/10">
                      MarketMate AI
                    </th>
                    <th className="p-4 text-center dark:text-slate-300 text-slate-700">
                      Agencies
                    </th>
                    <th className="p-4 text-center dark:text-slate-300 text-slate-700">
                      Canva
                    </th>
                    <th className="p-4 text-center dark:text-slate-300 text-slate-700">
                      Buffer / Hootsuite
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y dark:divide-slate-800/70 divide-slate-200 text-sm">
                  {COMPETITOR_ROWS.map((row) => (
                    <tr key={row.feature} className="hover:bg-teal-500/5 transition">
                      <td className="p-4 font-medium dark:text-slate-200 text-slate-800">
                        {row.feature}
                      </td>
                      <td className="p-4 text-center bg-teal-500/5 font-semibold text-teal-300">
                        {renderCompareCell(row.marketmate)}
                      </td>
                      <td className="p-4 text-center dark:text-slate-400 text-slate-600">
                        {renderCompareCell(row.agencies)}
                      </td>
                      <td className="p-4 text-center dark:text-slate-400 text-slate-600">
                        {renderCompareCell(row.canva)}
                      </td>
                      <td className="p-4 text-center dark:text-slate-400 text-slate-600">
                        {renderCompareCell(row.buffer)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </GlassCard>
          </ScrollReveal>
        </section>

        {/* FAQ */}
        <section id="faq" className="py-20 max-w-4xl mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <div className="text-center mb-10">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-400">
                Got Questions?
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 dark:text-white text-slate-900">
                Frequently Asked Questions
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <ScrollReveal key={item.q} delay={idx * 0.04}>
                  <GlassCard hover={false} className="overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full p-5 text-left flex items-center justify-between gap-4"
                    >
                      <span className="font-semibold text-sm sm:text-base dark:text-white text-slate-900">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-teal-400 shrink-0 transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm dark:text-slate-300 text-slate-600 leading-relaxed border-t dark:border-slate-800/70 border-slate-200 pt-3">
                        {item.a}
                      </div>
                    )}
                  </GlassCard>
                </ScrollReveal>
              );
            })}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t dark:border-slate-800/80 border-slate-200 py-10 mt-10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm dark:text-slate-400 text-slate-600">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span className="font-display font-bold dark:text-white text-slate-900">
                MarketMate AI
              </span>
              <span>• Smart Marketing for Small Businesses</span>
            </div>
            <div className="flex items-center gap-6">
              <a href="#features" className="hover:text-teal-400 transition">Features</a>
              <a href="#pricing" className="hover:text-teal-400 transition">Pricing</a>
              <Link to="/login" className="hover:text-teal-400 transition">Try Demo</Link>
            </div>
          </div>
        </footer>
      </div>
    </PageTransition>
  );
}
