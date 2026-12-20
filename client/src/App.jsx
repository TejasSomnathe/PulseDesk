// Defines the public and protected application route map.
// AuthProvider supplies account state across every route.

import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import { Loader } from "./components/Feedback";
import ProtectedRoute from "./components/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

const LoginPage = lazy(() => import("./pages/AuthPages").then((pages) => ({ default: pages.LoginPage })));
const RegisterPage = lazy(() => import("./pages/AuthPages").then((pages) => ({ default: pages.RegisterPage })));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const ServiceDetailPage = lazy(() => import("./pages/ServiceDetailPage"));
const IncidentsPage = lazy(() => import("./pages/IncidentsPage").then((pages) => ({ default: pages.IncidentsPage })));
const IncidentDetailPage = lazy(() => import("./pages/IncidentsPage").then((pages) => ({ default: pages.IncidentDetailPage })));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const PublicStatusPage = lazy(() => import("./pages/PublicStatusPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Navbar />
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/status/:userId" element={<PublicStatusPage />} />
            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/services/:id" element={<ServiceDetailPage />} />
              <Route path="/incidents" element={<IncidentsPage />} />
              <Route path="/incidents/:id" element={<IncidentDetailPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </AuthProvider>
    </BrowserRouter>
  );
}
