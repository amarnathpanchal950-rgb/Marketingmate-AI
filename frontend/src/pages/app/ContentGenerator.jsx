import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import {
  Bookmark,
  Camera,
  Check,
  Clock,
  Copy,
  RefreshCw,
  Sparkles,
  Trash2,
  Wand2,
} from "lucide-react";
import PageTransition from "../../components/ui/PageTransition";
import GlassCard from "../../components/ui/GlassCard";
import AIThinkingLoader from "../../components/ui/AIThinkingLoader";
import EmptyState from "../../components/ui/EmptyState";
import Tooltip from "../../components/ui/Tooltip";
import { useBusiness } from "../../context/BusinessContext";
import { useToast } from "../../context/ToastContext";
import { generateAIContent } from "../../services/api";

const PLATFORMS = ["Instagram", "Facebook", "WhatsApp"];
const TONES = ["Friendly", "Fun", "Premium"];

export default function ContentGenerator() {
  const { profile, products, savedContent, saveGeneratedPost, removeSavedPost } = useBusiness();
  const { showToast } = useToast();
  const location = useLocation();

  const initialProduct = location.state?.product || products[0] || null;
  const initialNotes = location.state?.offerNote || "";

  const [tab, setTab] = useState("generate"); // generate | saved
  const [platform, setPlatform] = useState("Instagram");
  const [tone, setTone] = useState(profile?.brand_tone || "Friendly");
  const [selectedProdId, setSelectedProdId] = useState(initialProduct?.id || "custom");
  const [customProductName, setCustomProductName] = useState(initialProduct?.name || "");
  const [customNotes, setCustomNotes] = useState(initialNotes);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [copiedIdx, setCopiedIdx] = useState(null);

  const selectedProduct = products.find((p) => p.id === selectedProdId);

  const handleGenerate = async () => {
    const prodName = selectedProduct?.name || customProductName.trim() || "Weekend Special";
    setLoading(true);
    try {
      const data = await generateAIContent({
        business_profile: profile,
        product_name: prodName,
        product_price: selectedProduct?.price || null,
        product_description: selectedProduct?.description || "",
        platform,
        tone,
        custom_notes: customNotes,
      });
      setResults(data);
      showToast(`Generated ${data.variants.length} ready-to-post ${platform} ideas!`, "success");
    } catch {
      showToast("Couldn't generate posts right now. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = (variant, idx) => {
    const fullText = `${variant.caption}\n\n${variant.promo_text}\n\n${variant.hashtags.join(" ")}`;
    navigator.clipboard.writeText(fullText);
    setCopiedIdx(idx);
    showToast("Copied caption & hashtags to clipboard!", "success");
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  const handleSave = async (variant) => {
    await saveGeneratedPost({
      ...variant,
      platform,
      tone,
      productName: selectedProduct?.name || customProductName || "Special",
    });
    showToast("Saved to your Post Library!", "success");
  };

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold dark:text-white text-slate-900 flex items-center gap-2.5">
            <Wand2 className="w-7 h-7 text-teal-400" />
            AI Content Writer
          </h1>
          <p className="text-sm dark:text-slate-400 text-slate-600 mt-1">
            Create scroll-stopping captions, hashtags & WhatsApp promos in 1 click.
          </p>
        </div>

        <div className="inline-flex p-1 rounded-xl border dark:border-slate-800 border-slate-200 dark:bg-slate-900/70 bg-white self-start">
          <button
            onClick={() => setTab("generate")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
              tab === "generate"
                ? "bg-teal-500 text-slate-950"
                : "dark:text-slate-300 text-slate-600"
            }`}
          >
            Create New
          </button>
          <button
            onClick={() => setTab("saved")}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${
              tab === "saved"
                ? "bg-teal-500 text-slate-950"
                : "dark:text-slate-300 text-slate-600"
            }`}
          >
            Saved Posts ({savedContent.length})
          </button>
        </div>
      </div>

      {tab === "generate" ? (
        <>
          <GlassCard hover={false} className="p-6 space-y-5">
            <div className="grid md:grid-cols-3 gap-5">
              {/* Platform */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-400 text-slate-500 mb-2">
                  1. Where will you post?
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {PLATFORMS.map((p) => (
                    <button
                      type="button"
                      key={p}
                      onClick={() => setPlatform(p)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition ${
                        platform === p
                          ? "border-teal-400 bg-teal-500/15 text-teal-300"
                          : "dark:border-slate-700 border-slate-300 dark:text-slate-300 text-slate-700"
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>

              {/* Tone */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-400 text-slate-500 mb-2">
                  2. Pick a Tone
                  <Tooltip text="Fun = playful emojis; Friendly = warm neighborhood feel; Premium = classy & polished." />
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {TONES.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setTone(t)}
                      className={`py-2.5 px-2 rounded-xl text-xs font-semibold border transition ${
                        tone === t
                          ? "border-violet-400 bg-violet-500/15 text-violet-300"
                          : "dark:border-slate-700 border-slate-300 dark:text-slate-300 text-slate-700"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider dark:text-slate-400 text-slate-500 mb-2">
                  3. Product / Offer
                </label>
                <select
                  value={selectedProdId}
                  onChange={(e) => setSelectedProdId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                >
                  {products.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} (₹{p.price})
                    </option>
                  ))}
                  <option value="custom">+ Type custom product/topic</option>
                </select>
              </div>
            </div>

            {selectedProdId === "custom" && (
              <div>
                <label className="block text-xs font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                  Custom Item or Announcement
                </label>
                <input
                  type="text"
                  value={customProductName}
                  onChange={(e) => setCustomProductName(e.target.value)}
                  placeholder="e.g., Festive Silk Saree Collection or Sunday Brunch"
                  className="w-full px-4 py-2.5 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900/70 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                />
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
              <div className="flex-1">
                <label className="block text-xs font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                  Optional Extra Note (e.g., "10% off till Sunday")
                </label>
                <input
                  type="text"
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  placeholder="Mention any discount, timing, or festive occasion…"
                  className="w-full px-4 py-2.5 rounded-xl border dark:border-slate-700 border-slate-300 dark:bg-slate-900/70 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                />
              </div>
              <button
                type="button"
                disabled={loading}
                onClick={handleGenerate}
                className="px-6 py-2.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-teal-400 to-emerald-400 hover:shadow-glow transition active:scale-95 inline-flex items-center justify-center gap-2 shrink-0 disabled:opacity-60"
              >
                <Sparkles className="w-4 h-4" />
                {results ? "Regenerate Posts" : "Generate AI Posts"}
              </button>
            </div>
          </GlassCard>

          {loading ? (
            <AIThinkingLoader
              label="AI is writing your posts…"
              subtext={`Crafting ${tone.toLowerCase()} ${platform} captions & hashtags for ${profile?.business_name || "your shop"}`}
            />
          ) : results ? (
            <div className="grid md:grid-cols-3 gap-5">
              {results.variants.map((v, idx) => (
                <GlassCard key={idx} delay={idx * 0.06} className="p-5 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-teal-500/15 text-teal-400">
                        {v.title}
                      </span>
                      <span className="text-[11px] dark:text-slate-400 text-slate-500">
                        {results.platform}
                      </span>
                    </div>

                    <p className="text-sm dark:text-slate-200 text-slate-800 whitespace-pre-line leading-relaxed">
                      {v.caption}
                    </p>

                    <div className="p-3 rounded-xl dark:bg-emerald-500/10 bg-emerald-500/10 border border-emerald-500/20 text-xs dark:text-emerald-300 text-emerald-700 font-medium">
                      🎁 Promo Line: {v.promo_text}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {v.hashtags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded-md dark:bg-slate-800 bg-slate-200 text-teal-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-2 space-y-1 text-xs dark:text-slate-400 text-slate-600">
                      <p className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                        Best time: {v.best_time_to_post}
                      </p>
                      <p className="flex items-start gap-1.5">
                        <Camera className="w-3.5 h-3.5 text-violet-400 shrink-0 mt-0.5" />
                        Photo tip: {v.visual_tip}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t dark:border-slate-800 border-slate-200 flex items-center gap-2">
                    <button
                      onClick={() => handleCopy(v, idx)}
                      className="flex-1 py-2 px-3 rounded-xl text-xs font-semibold bg-teal-500/15 text-teal-300 hover:bg-teal-500/25 transition inline-flex items-center justify-center gap-1.5"
                    >
                      {copiedIdx === idx ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedIdx === idx ? "Copied" : "Copy"}
                    </button>
                    <button
                      onClick={() => handleSave(v)}
                      className="py-2 px-3 rounded-xl text-xs font-semibold border dark:border-slate-700 border-slate-300 dark:text-slate-200 text-slate-700 hover:border-teal-400/50 transition inline-flex items-center gap-1.5"
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      Save
                    </button>
                    <button
                      onClick={handleGenerate}
                      className="p-2 rounded-xl border dark:border-slate-700 border-slate-300 text-slate-400 hover:text-teal-400 transition"
                      title="Regenerate"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </GlassCard>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Wand2}
              title="Ready to write your next customer-winning post"
              description="Pick Instagram, Facebook, or WhatsApp above, choose a friendly tone, and click 'Generate AI Posts'."
              actionLabel="Generate My First Post"
              onAction={handleGenerate}
            />
          )}
        </>
      ) : savedContent.length === 0 ? (
        <EmptyState
          icon={Bookmark}
          title="No saved posts yet"
          description="Generate a post and click 'Save' to keep your best captions handy for busy days."
          actionLabel="Create a Post Now"
          onAction={() => setTab("generate")}
        />
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {savedContent.map((post) => (
            <GlassCard key={post.id} className="p-5 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-teal-500/15 text-teal-400">
                    {post.platform} • {post.tone}
                  </span>
                  <button
                    onClick={() => removeSavedPost(post.id)}
                    className="p-1 text-slate-400 hover:text-rose-400"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs font-semibold text-violet-400">{post.productName}</p>
                <p className="text-sm dark:text-slate-200 text-slate-800 whitespace-pre-line">
                  {post.caption}
                </p>
              </div>
              <button
                onClick={() => handleCopy(post, post.id)}
                className="mt-4 w-full py-2 rounded-xl text-xs font-semibold bg-teal-500/15 text-teal-300 hover:bg-teal-500/25 transition inline-flex items-center justify-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy Post
              </button>
            </GlassCard>
          ))}
        </div>
      )}
    </PageTransition>
  );
}
