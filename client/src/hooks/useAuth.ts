import { useAppSelector } from './useRedux';

export function useAuth() {
  const { user, isAuthenticated, isLoading } = useAppSelector((s) => s.auth);

  return {
    user,
    isAuthenticated,
    isLoading,
    isAdmin: user?.role === 'SUPER_ADMIN' || user?.role === 'TEAM_OWNER' || user?.role === 'TEAM_ADMIN',
  };
}
