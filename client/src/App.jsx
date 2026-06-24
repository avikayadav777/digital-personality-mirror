import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

const LandingPage = lazy(() => import("./pages/LandingPage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const DashboardPage = lazy(() => import("./pages/DashboardPage"));
const JournalHistoryPage = lazy(() =>import("./pages/JournalHistoryPage"));
const ForgotResetPage = lazy(() => import("./pages/ForgotResetPage"));

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<div className="page page-center subtle">Loading interface...</div>}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<AuthPage mode="login" />} />
          <Route path="/signup" element={<AuthPage mode="signup" />} />
          <Route path="/forgot-password" element={<ForgotResetPage />} />
          <Route path="/reset-password" element={<ForgotResetPage />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />
          <Route
  path="/journals"
  element={
    <ProtectedRoute>
      <JournalHistoryPage />
    </ProtectedRoute>
  }
/>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

export default App;
