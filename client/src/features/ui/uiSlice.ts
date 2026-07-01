import { createSlice, PayloadAction } from '@reduxjs/toolkit';

type Theme = 'light' | 'dark';

interface UIState {
  sidebarOpen: boolean;
  theme: Theme;
  activeTeamId: string | null;
}

const initialState: UIState = {
  sidebarOpen: true,
  theme: (localStorage.getItem('theme') as Theme) || 'light',
  activeTeamId: localStorage.getItem('activeTeamId'),
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload;
      localStorage.setItem('theme', action.payload);
      document.documentElement.classList.toggle('dark', action.payload === 'dark');
    },
    setActiveTeamId: (state, action: PayloadAction<string | null>) => {
      state.activeTeamId = action.payload;
      if (action.payload) {
        localStorage.setItem('activeTeamId', action.payload);
      } else {
        localStorage.removeItem('activeTeamId');
      }
    },
  },
});

export const { toggleSidebar, setSidebarOpen, setTheme, setActiveTeamId } = uiSlice.actions;
export default uiSlice.reducer;
