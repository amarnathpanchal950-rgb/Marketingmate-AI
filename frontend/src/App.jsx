import React from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import { ToastProvider } from "./context/ToastContext";
import { AuthProvider } from "./context/AuthContext";
import { BusinessProvider } from "./context/BusinessContext";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";

import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import DashboardHome from "./pages/app/DashboardHome";
import OnboardingProfile from "./pages/app/OnboardingProfile";
import ProductInput from "./pages/app/ProductInput";
import ContentGenerator from "./pages/app/ContentGenerator";
import CampaignPlanner from "./pages/app/CampaignPlanner";
import CustomerSegmentation from "./pages/app/CustomerSegmentation";
import OffersRecommender from "./pages/app/OffersRecommender";
import AnalyticsDashboard from "./pages/app/AnalyticsDashboard";
import MarketingDoctor from "./pages/app/MarketingDoctor";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/app"
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="profile" element={<OnboardingProfile />} />
          <Route path="products" element={<ProductInput />} />
          <Route path="content" element={<ContentGenerator />} />
          <Route path="campaigns" element={<CampaignPlanner />} />
          <Route path="segments" element={<CustomerSegmentation />} />
          <Route path="offers" element={<OffersRecommender />} />
          <Route path="analytics" element={<AnalyticsDashboard />} />
          <Route path="doctor" element={<MarketingDoctor />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <BusinessProvider>
              <BrowserRouter>
                <AnimatedRoutes />
              </BrowserRouter>
            </BusinessProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </MotionConfig>
  );
}
