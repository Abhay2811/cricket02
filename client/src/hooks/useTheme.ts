import { useAppSelector, useAppDispatch } from './useRedux';
import { setTheme } from '../features/ui/uiSlice';

export function useTheme() {
  const dispatch = useAppDispatch();
  const { theme } = useAppSelector((s) => s.ui);

  return {
    theme,
    isDark: theme === 'dark',
    toggleTheme: () => dispatch(setTheme(theme === 'dark' ? 'light' : 'dark')),
    setTheme: (t: 'light' | 'dark') => dispatch(setTheme(t)),
  };
}
