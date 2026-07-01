import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { Toaster } from 'react-hot-toast';
import { store } from './app/store';
import { useAppSelector } from './hooks/useRedux';
import ErrorBoundary from './components/shared/ErrorBoundary';
import LoadingScreen from './components/shared/LoadingScreen';
import AppLayout from './components/layout/AppLayout';

const LoginPage = lazy(() => import('./pages/auth/LoginPage'));
const RegisterPage = lazy(() => import('./pages/auth/RegisterPage'));
const ForgotPasswordPage = lazy(() => import('./pages/auth/ForgotPasswordPage'));
const ResetPasswordPage = lazy(() => import('./pages/auth/ResetPasswordPage'));
const VerifyEmailPage = lazy(() => import('./pages/auth/VerifyEmailPage'));
const DashboardPage = lazy(() => import('./pages/dashboard/DashboardPage'));
const TeamListPage = lazy(() => import('./pages/teams/TeamListPage'));
const CreateTeamPage = lazy(() => import('./pages/teams/CreateTeamPage'));
const TeamDetailPage = lazy(() => import('./pages/teams/TeamDetailPage'));
const PlayerListPage = lazy(() => import('./pages/players/PlayerListPage'));
const CreatePlayerPage = lazy(() => import('./pages/players/CreatePlayerPage'));
const PlayerDetailPage = lazy(() => import('./pages/players/PlayerDetailPage'));
const MatchListPage = lazy(() => import('./pages/matches/MatchListPage'));
const CreateMatchPage = lazy(() => import('./pages/matches/CreateMatchPage'));
const MatchDetailPage = lazy(() => import('./pages/matches/MatchDetailPage'));
const FundManagementPage = lazy(() => import('./pages/funds/FundManagementPage'));
const ExpenseManagementPage = lazy(() => import('./pages/expenses/ExpenseManagementPage'));
const StatisticsPage = lazy(() => import('./pages/statistics/StatisticsPage'));
const ReportsPage = lazy(() => import('./pages/reports/ReportsPage'));
const NotificationsPage = lazy(() => import('./pages/notifications/NotificationsPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 30 * 60 * 1000,
      retry: 2,
      retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 10000),
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
    },
    mutations: {
      retry: 1,
    },
  },
});

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAppSelector((s) => s.auth);
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function PublicRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAppSelector((s) => s.auth);
  if (isAuthenticated) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}

function AppContent() {
  const { theme } = useAppSelector((s) => s.ui);

  return (
    <div className={theme}>
      <ErrorBoundary>
        <Routes>
          <Route path="/login" element={<PublicRoute><Suspense fallback={<LoadingScreen />}><LoginPage /></Suspense></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Suspense fallback={<LoadingScreen />}><RegisterPage /></Suspense></PublicRoute>} />
          <Route path="/forgot-password" element={<PublicRoute><Suspense fallback={<LoadingScreen />}><ForgotPasswordPage /></Suspense></PublicRoute>} />
          <Route path="/reset-password" element={<PublicRoute><Suspense fallback={<LoadingScreen />}><ResetPasswordPage /></Suspense></PublicRoute>} />
          <Route path="/verify-email" element={<PublicRoute><Suspense fallback={<LoadingScreen />}><VerifyEmailPage /></Suspense></PublicRoute>} />
          <Route element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>
            <Route path="/dashboard" element={<Suspense fallback={<LoadingScreen />}><DashboardPage /></Suspense>} />
            <Route path="/teams" element={<Suspense fallback={<LoadingScreen />}><TeamListPage /></Suspense>} />
            <Route path="/teams/create" element={<Suspense fallback={<LoadingScreen />}><CreateTeamPage /></Suspense>} />
            <Route path="/teams/:id" element={<Suspense fallback={<LoadingScreen />}><TeamDetailPage /></Suspense>} />
            <Route path="/players" element={<Suspense fallback={<LoadingScreen />}><PlayerListPage /></Suspense>} />
            <Route path="/players/add" element={<Suspense fallback={<LoadingScreen />}><CreatePlayerPage /></Suspense>} />
            <Route path="/players/:id" element={<Suspense fallback={<LoadingScreen />}><PlayerDetailPage /></Suspense>} />
            <Route path="/matches" element={<Suspense fallback={<LoadingScreen />}><MatchListPage /></Suspense>} />
            <Route path="/matches/create" element={<Suspense fallback={<LoadingScreen />}><CreateMatchPage /></Suspense>} />
            <Route path="/matches/:id" element={<Suspense fallback={<LoadingScreen />}><MatchDetailPage /></Suspense>} />
            <Route path="/funds" element={<Suspense fallback={<LoadingScreen />}><FundManagementPage /></Suspense>} />
            <Route path="/expenses" element={<Suspense fallback={<LoadingScreen />}><ExpenseManagementPage /></Suspense>} />
            <Route path="/statistics" element={<Suspense fallback={<LoadingScreen />}><StatisticsPage /></Suspense>} />
            <Route path="/reports" element={<Suspense fallback={<LoadingScreen />}><ReportsPage /></Suspense>} />
            <Route path="/notifications" element={<Suspense fallback={<LoadingScreen />}><NotificationsPage /></Suspense>} />
          </Route>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="*" element={<Suspense fallback={<LoadingScreen />}><NotFoundPage /></Suspense>} />
        </Routes>
      </ErrorBoundary>
      <Toaster position="top-right" toastOptions={{
        style: {
          borderRadius: '10px',
          background: '#333',
          color: '#fff',
        },
      }} />
    </div>
  );
}

export default function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}
