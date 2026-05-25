import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import RouteLoadingFallback from "../components/common/RouteLoadingFallback";
import ErrorBoundary from "../components/common/ErrorBoundary";
import ProtectedRoute from "../components/common/ProtectedRoute";
import PublicRoute from "../components/common/PublicRoute";

// Auth — lazy
const SplashPage      = lazy(() => import("../pages/auth/SplashPage"));
const LoginPage       = lazy(() => import("../pages/auth/LoginPage"));
const OTPPage         = lazy(() => import("../pages/auth/OTPPage"));
const RegisterPage    = lazy(() => import("../pages/auth/RegisterPage"));

// TPIN — lazy
const CreateTPINPage  = lazy(() => import("../pages/tpin/CreateTPINPage"));
const VerifyTPINPage  = lazy(() => import("../pages/tpin/VerifyTPINPage"));

// App Shell — lazy
const AppShell        = lazy(() => import("../components/layout/AppShell"));

// Main Pages — lazy
const DashboardPage      = lazy(() => import("../pages/DashboardPage"));
const AddMoneyPage       = lazy(() => import("../pages/AddMoneyPage"));
const TransferPage       = lazy(() => import("../pages/TransferPage"));
const TransactionsPage   = lazy(() => import("../pages/TransactionsPage"));
const BeneficiariesPage  = lazy(() => import("../pages/BeneficiariesPage"));
const ProfilePage        = lazy(() => import("../pages/ProfilePage"));

// BBPS — lazy
const BBPSPage      = lazy(() => import("../pages/bbps/BBPSPage"));
const CategoryPage  = lazy(() => import("../pages/bbps/CategoryPage"));
const PayBillPage   = lazy(() => import("../pages/bbps/PayBillPage"));

// 404
const NotFoundPage  = lazy(() => import("../pages/NotFoundPage"));

function AppRoutes() {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            {/* Public — redirect to /dashboard if already logged in */}
            <Route path="/" element={<PublicRoute><SplashPage /></PublicRoute>} />
            <Route path="/login" element={<PublicRoute><LoginPage /></PublicRoute>} />
            <Route path="/login/otp" element={<PublicRoute><OTPPage /></PublicRoute>} />
            <Route path="/register" element={<PublicRoute><RegisterPage /></PublicRoute>} />

            {/* TPIN setup/verify — JWT required */}
            <Route path="/create-tpin" element={<ProtectedRoute><CreateTPINPage /></ProtectedRoute>} />
            <Route path="/verify-tpin" element={<ProtectedRoute><VerifyTPINPage /></ProtectedRoute>} />

            {/* App shell — JWT required */}
            <Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
              <Route path="/dashboard"     element={<DashboardPage />} />
              <Route path="/add-money"     element={<AddMoneyPage />} />
              <Route path="/transfer"      element={<TransferPage />} />
              <Route path="/transactions"  element={<TransactionsPage />} />
              <Route path="/beneficiaries" element={<BeneficiariesPage />} />
              <Route path="/profile"       element={<ProfilePage />} />
              <Route path="/bbps"          element={<BBPSPage />} />
              <Route path="/bbps/:categoryCode"    element={<CategoryPage />} />
              <Route path="/bbps/pay/:providerId"  element={<PayBillPage />} />
            </Route>

            {/* 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default AppRoutes;
