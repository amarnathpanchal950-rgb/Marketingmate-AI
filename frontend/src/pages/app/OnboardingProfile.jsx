import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles, Store } from "lucide-react";
import PageTransition from "../../components/ui/PageTransition";
import GlassCard from "../../components/ui/GlassCard";
import Tooltip from "../../components/ui/Tooltip";
import { useBusiness } from "../../context/BusinessContext";
import { useToast } from "../../context/ToastContext";

const BUSINESS_TYPES = [
  "Café & Bakery",
  "Restaurant / Cloud Kitchen",
  "Clothing & Boutique",
  "Local Retail Shop",
  "Home Business (Food / Crafts)",
  "Salon / Wellness Studio",
];

const BUDGET_OPTIONS = [
  "₹0 (Organic / Free posts only)",
  "₹1,000 - ₹3,000",
  "₹3,000 - ₹8,000",
  "₹8,000 - ₹20,000",
];

const TONES = [
  { id: "Friendly", desc: "Warm, neighborly, everyday language" },
  { id: "Fun", desc: "Playful, energetic, emoji-rich" },
  { id: "Premium", desc: "Refined, quality-focused, elegant" },
];

export default function OnboardingProfile() {
  const { profile, saveProfile } = useBusiness();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [form, setForm] = useState(profile);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setForm(profile);
  }, [profile]);

  const totalSteps = 4;
  const progress = Math.round((step / totalSteps) * 100);

  const update = (field, val) => setForm((prev) => ({ ...prev, [field]: val }));

  const handleNext = () => {
    if (step === 1 && !form.business_name.trim()) {
      showToast("Please enter your business name first!", "error");
      return;
    }
    if (step < totalSteps) setStep((s) => s + 1);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveProfile(form);
      showToast("Business profile saved! Your AI tools are now personalized.", "success");
      navigate("/app/products");
    } catch {
      showToast("Couldn't save right now. Please try again.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageTransition className="max-w-3xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900 flex items-center gap-2.5">
            <Store className="w-7 h-7 text-teal-400" />
            Business Profile Wizard
          </h1>
          <p className="text-sm dark:text-slate-400 text-slate-600 mt-1">
            Tell us about your shop once — every AI tool adapts automatically.
          </p>
        </div>
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-teal-500/15 text-teal-400 self-start sm:self-auto">
          Step {step} of {totalSteps}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="glass-card p-4">
        <div className="flex justify-between text-xs font-medium dark:text-slate-400 text-slate-500 mb-2">
          <span>Setup Progress</span>
          <span className="text-teal-400 font-bold">{progress}%</span>
        </div>
        <div className="w-full h-2.5 rounded-full dark:bg-slate-800 bg-slate-200 overflow-hidden">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35 }}
            className="h-full bg-gradient-to-r from-teal-400 via-emerald-400 to-violet-400 rounded-full"
          />
        </div>
      </div>

      <GlassCard hover={false} className="p-6 sm:p-8">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              className="space-y-5"
            >
              <h2 className="text-xl font-bold dark:text-white text-slate-900">
                1. What is your business called?
              </h2>
              <div>
                <label className="block text-sm font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                  Business / Shop Name
                </label>
                <input
                  type="text"
                  value={form.business_name}
                  onChange={(e) => update("business_name", e.target.value)}
                  placeholder="e.g., Chai & Crumb Café or Meera Silks"
                  className="w-full px-4 py-3 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900/70 bg-white dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium dark:text-slate-300 text-slate-700 mb-2">
                  Type of Business
                </label>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {BUSINESS_TYPES.map((type) => (
                    <button
                      type="button"
                      key={type}
                      onClick={() => update("business_type", type)}
                      className={`p-3 rounded-xl text-left text-sm font-medium border transition ${
                        form.business_type === type
                          ? "border-teal-400 bg-teal-500/15 text-teal-300"
                          : "dark:border-slate-700/80 border-slate-300 dark:text-slate-300 text-slate-700 hover:border-teal-500/40"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              className="space-y-5"
            >
              <h2 className="text-xl font-bold dark:text-white text-slate-900">
                2. Where are you located & what do you sell?
              </h2>
              <div>
                <label className="block text-sm font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                  Neighborhood & City
                  <Tooltip text="Adding your area helps AI mention local landmarks & neighborhood hashtags." />
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => update("location", e.target.value)}
                  placeholder="e.g., Indiranagar, Bengaluru or Bandra, Mumbai"
                  className="w-full px-4 py-3 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900/70 bg-white dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                  Main Products or Services
                </label>
                <textarea
                  rows={3}
                  value={form.products_summary}
                  onChange={(e) => update("products_summary", e.target.value)}
                  placeholder="e.g., Fresh masala chai, butter croissants, cold brew, weekend pastry boxes"
                  className="w-full px-4 py-3 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900/70 bg-white dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                />
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              className="space-y-5"
            >
              <h2 className="text-xl font-bold dark:text-white text-slate-900">
                3. Who buys from you & what's your monthly budget?
              </h2>
              <div>
                <label className="block text-sm font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                  Your Ideal Customers
                </label>
                <input
                  type="text"
                  value={form.target_audience}
                  onChange={(e) => update("target_audience", e.target.value)}
                  placeholder="e.g., College students, remote workers, local families"
                  className="w-full px-4 py-3 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900/70 bg-white dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                />
              </div>

              <div>
                <label className="block text-sm font-medium dark:text-slate-300 text-slate-700 mb-2">
                  Monthly Marketing Budget
                  <Tooltip text="Even ₹0 works! AI prioritizes free local posts and WhatsApp first." />
                </label>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {BUDGET_OPTIONS.map((b) => (
                    <button
                      type="button"
                      key={b}
                      onClick={() => update("monthly_budget", b)}
                      className={`p-3 rounded-xl text-left text-sm font-medium border transition ${
                        form.monthly_budget === b
                          ? "border-teal-400 bg-teal-500/15 text-teal-300"
                          : "dark:border-slate-700/80 border-slate-300 dark:text-slate-300 text-slate-700 hover:border-teal-500/40"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              className="space-y-5"
            >
              <h2 className="text-xl font-bold dark:text-white text-slate-900">
                4. Pick your brand voice & review
              </h2>
              <div className="grid sm:grid-cols-3 gap-3">
                {TONES.map((t) => (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => update("brand_tone", t.id)}
                    className={`p-4 rounded-xl text-left border transition ${
                      form.brand_tone === t.id
                        ? "border-teal-400 bg-teal-500/15"
                        : "dark:border-slate-700/80 border-slate-300 hover:border-teal-500/40"
                    }`}
                  >
                    <p className="font-bold text-sm dark:text-white text-slate-900">{t.id}</p>
                    <p className="text-xs dark:text-slate-400 text-slate-600 mt-1">{t.desc}</p>
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-xl dark:bg-slate-900/60 bg-slate-100 border dark:border-slate-800 border-slate-200 space-y-1.5 text-sm">
                <p className="font-semibold text-teal-400 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" /> Profile Summary
                </p>
                <p><span className="dark:text-slate-400 text-slate-500">Business:</span> {form.business_name} ({form.business_type})</p>
                <p><span className="dark:text-slate-400 text-slate-500">Location:</span> {form.location || "Not specified"}</p>
                <p><span className="dark:text-slate-400 text-slate-500">Audience:</span> {form.target_audience || "Local shoppers"}</p>
                <p><span className="dark:text-slate-400 text-slate-500">Budget & Tone:</span> {form.monthly_budget} • {form.brand_tone}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="mt-8 pt-5 border-t dark:border-slate-800 border-slate-200 flex items-center justify-between">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => s - 1)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium border dark:border-slate-700 border-slate-300 dark:text-slate-300 text-slate-700 disabled:opacity-40 hover:border-teal-400/50 transition"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {step < totalSteps ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition"
            >
              Next Step
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition"
            >
              <CheckCircle2 className="w-4 h-4" />
              {saving ? "Saving…" : "Save & Add Products"}
            </button>
          )}
        </div>
      </GlassCard>
    </PageTransition>
  );
}
