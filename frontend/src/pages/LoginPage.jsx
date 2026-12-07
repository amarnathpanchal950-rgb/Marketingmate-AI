import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Sparkles,
  User,
  Zap,
} from "lucide-react";
import PageTransition from "../components/ui/PageTransition";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

export default function LoginPage() {
  const {
    loginWithEmail,
    signupWithEmail,
    loginWithGoogle,
    resetPassword,
    loginAsDemo,
  } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login"); // login | signup | forgot
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      if (mode === "forgot") {
        const res = await resetPassword(email);
        showToast(
          res.simulated
            ? "Demo mode: Password reset link simulated for your email!"
            : "Password reset link sent! Check your inbox.",
          "success"
        );
        setMode("login");
      } else if (mode === "signup") {
        await signupWithEmail(name, email, password);
        showToast("Account created! Let's set up your business.", "success");
        navigate("/app/profile");
      } else {
        await loginWithEmail(email, password);
        showToast("Welcome back to MarketMate AI!", "success");
        navigate("/app");
      }
    } catch (err) {
      setError(err.message || "Unable to continue. Please check your details.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setError("");
    setSubmitting(true);
    try {
      const res = await loginWithGoogle();
      showToast(
        res.usedFallback
          ? "Signed in with Demo Google Account!"
          : "Signed in with Google!",
        "success"
      );
      navigate("/app");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemo = () => {
    loginAsDemo();
    showToast("Entered Demo Account: Chai & Crumb Café!", "success");
    navigate("/app");
  };

  return (
    <PageTransition>
      <div className="min-h-screen dark:bg-[#070b16] bg-slate-50 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
        {/* Background gradient orbs */}
        <div className="pointer-events-none fixed inset-0">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-teal-500/15 blur-[120px]" />
          <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-violet-600/15 blur-[120px]" />
        </div>

        <div className="relative z-10 w-full max-w-md">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm dark:text-slate-400 text-slate-600 hover:text-teal-400 transition mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-7 sm:p-8"
          >
            <div className="flex items-center gap-2.5 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 via-emerald-400 to-violet-500 flex items-center justify-center text-slate-950 shadow-glow">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h1 className="font-display font-bold text-xl dark:text-white text-slate-900">
                  {mode === "signup"
                    ? "Create Your Free Account"
                    : mode === "forgot"
                    ? "Reset Password"
                    : "Welcome Back"}
                </h1>
                <p className="text-xs dark:text-slate-400 text-slate-500">
                  Your friendly AI marketing helper awaits
                </p>
              </div>
            </div>

            {/* Instant Judge / Demo CTA */}
            <button
              type="button"
              onClick={handleDemo}
              className="w-full mb-5 py-3 px-4 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-teal-400 via-emerald-400 to-teal-300 hover:shadow-glow transition active:scale-[0.99] flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              Try Demo Account (Instant Access)
            </button>

            <div className="relative flex items-center justify-center my-5">
              <div className="border-t dark:border-slate-800 border-slate-200 w-full" />
              <span className="px-3 text-xs dark:text-slate-500 text-slate-400 dark:bg-[#0d1426] bg-white rounded-full">
                or use your email
              </span>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-xs sm:text-sm text-rose-300">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === "signup" && (
                <div>
                  <label className="block text-xs font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Priya Nair"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border dark:border-slate-700/80 border-slate-300 dark:bg-slate-900/70 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium dark:text-slate-300 text-slate-700 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@yourshop.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border dark:border-slate-700/80 border-slate-300 dark:bg-slate-900/70 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                  />
                </div>
              </div>

              {mode !== "forgot" && (
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-medium dark:text-slate-300 text-slate-700">
                      Password
                    </label>
                    {mode === "login" && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode("forgot");
                          setError("");
                        }}
                        className="text-xs text-teal-400 hover:underline"
                      >
                        Forgot password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPass ? "text" : "password"}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                      className="w-full pl-10 pr-10 py-2.5 rounded-xl border dark:border-slate-700/80 border-slate-300 dark:bg-slate-900/70 bg-white text-sm dark:text-white text-slate-900 focus:outline-none focus:border-teal-400"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                      aria-label={showPass ? "Hide password" : "Show password"}
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2.5 rounded-xl font-semibold text-sm dark:bg-slate-800 bg-slate-900 text-white hover:bg-slate-700 border dark:border-slate-700 border-slate-800 transition disabled:opacity-60"
              >
                {submitting
                  ? "Please wait…"
                  : mode === "signup"
                  ? "Create Account"
                  : mode === "forgot"
                  ? "Send Reset Link"
                  : "Sign In"}
              </button>
            </form>

            {mode !== "forgot" && (
              <button
                type="button"
                onClick={handleGoogle}
                disabled={submitting}
                className="mt-3 w-full py-2.5 px-4 rounded-xl border dark:border-slate-700/80 border-slate-300 dark:bg-slate-900/40 bg-white text-sm font-medium dark:text-slate-200 text-slate-800 hover:border-teal-400/50 transition flex items-center justify-center gap-2.5"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.7-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4C17.9 1.2 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.7-4.9 6.8-4.9z"
                  />
                </svg>
                Continue with Google
              </button>
            )}

            <div className="mt-5 text-center text-xs dark:text-slate-400 text-slate-600">
              {mode === "login" ? (
                <>
                  New to MarketMate AI?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("signup");
                      setError("");
                    }}
                    className="text-teal-400 font-semibold hover:underline"
                  >
                    Create free account
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{" "}
                  <button
                    type="button"
                    onClick={() => {
                      setMode("login");
                      setError("");
                    }}
                    className="text-teal-400 font-semibold hover:underline"
                  >
                    Sign in
                  </button>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  );
}
