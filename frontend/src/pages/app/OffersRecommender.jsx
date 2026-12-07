import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, Sparkles, Tag, TrendingUp, Wand2 } from "lucide-react";
import PageTransition from "../../components/ui/PageTransition";
import GlassCard from "../../components/ui/GlassCard";
import AIThinkingLoader from "../../components/ui/AIThinkingLoader";
import { useBusiness } from "../../context/BusinessContext";
import { useToast } from "../../context/ToastContext";
import { recommendOffersAI } from "../../services/api";

const OCCASIONS = [
  "Upcoming Weekend & Local Footfall",
  "Slow Midweek Afternoons",
  "Festive Season & Gifting",
  "Customer Appreciation Week",
];

export default function OffersRecommender() {
  const { profile, products, offers, setOffers } = useBusiness();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [occasion, setOccasion] = useState(OCCASIONS[0]);
  const [loading, setLoading] = useState(false);

  const loadOffers = async (silent = false) => {
    setLoading(true);
    try {
      const res = await recommendOffersAI({
        business_profile: profile,
        products,
        occasion,
      });
      setOffers(res.offers);
      if (!silent) showToast("Fresh profit-safe offer ideas generated!", "success");
    } catch {
      if (!silent) showToast("Couldn't fetch offer ideas right now.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (offers.length === 0) {
      loadOffers(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const badgeColors = {
    Combo: "bg-teal-500/15 text-teal-400",
    BOGO: "bg-violet-500/15 text-violet-300",
    Loyalty: "bg-emerald-500/15 text-emerald-400",
    "Festival Deal": "bg-amber-500/15 text-amber-300",
  };

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900 flex items-center gap-2.5">
            <Tag className="w-7 h-7 text-teal-400" />
            Offers & Discounts Recommender
          </h1>
          <p className="text-sm dark:text-slate-400 text-slate-600 mt-1">
            Smart combos, BOGO & loyalty deals designed to boost orders without hurting profit margins.
          </p>
        </div>
      </div>

      <GlassCard hover={false} className="p-5 flex flex-col md:flex-row md:items-end gap-4">
        <div className="flex-1">
          <label className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-400 text-slate-500 mb-2">
            Choose an Occasion or Goal
          </label>
          <select
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
          >
            {OCCASIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
        <button
          onClick={() => loadOffers(false)}
          disabled={loading}
          className="px-6 py-2.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
        >
          <Sparkles className="w-4 h-4" />
          Recommend Smart Offers
        </button>
      </GlassCard>

      {loading ? (
        <AIThinkingLoader
          label="AI is calculating profit-safe offers…"
          subtext="Designing BOGO, combos, and loyalty perks around your menu & pricing"
          cards={4}
        />
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {offers.map((offer, idx) => (
            <GlassCard key={offer.id} delay={idx * 0.05} className="p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      badgeColors[offer.offer_type] || "bg-teal-500/15 text-teal-400"
                    }`}
                  >
                    {offer.offer_type}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-400">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {offer.expected_impact}
                  </span>
                </div>

                <h3 className="text-lg font-bold dark:text-white text-slate-900">
                  {offer.title}
                </h3>
                <p className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed">
                  {offer.description}
                </p>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="px-3 py-1 rounded-lg text-xs font-mono font-bold dark:bg-slate-800 bg-slate-200 text-teal-400 border border-teal-500/30">
                    CODE: {offer.promo_code}
                  </span>
                  <span className="text-xs dark:text-slate-400 text-slate-500">
                    Best for: {offer.best_for}
                  </span>
                </div>

                <div className="p-3 rounded-xl dark:bg-emerald-500/10 bg-emerald-500/10 border border-emerald-500/20 text-xs dark:text-emerald-300 text-emerald-800 flex items-start gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    <strong>Margin Safety Tip:</strong> {offer.margin_tip}
                  </span>
                </div>
              </div>

              <button
                onClick={() =>
                  navigate("/app/content", {
                    state: {
                      offerNote: `Promote offer "${offer.title}" using code ${offer.promo_code}`,
                    },
                  })
                }
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-teal-500/15 text-teal-300 hover:bg-teal-500/25 transition inline-flex items-center justify-center gap-2"
              >
                <Wand2 className="w-3.5 h-3.5" />
                Write Promo Post for This Offer
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </GlassCard>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
