import { create } from 'zustand';

// Generate unique tab ID for each browser tab
const generateTabId = () => {
  return 'tab_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
};

const getTabId = () => {
  if (!window.tabId) {
    window.tabId = generateTabId();
  }
  return window.tabId;
};

const useAuthStore = create((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: false,
  tabId: getTabId(),
  
  login: (userData) => {
    const tabId = getTabId();
    const tokenKey = `token_${tabId}`;
    localStorage.setItem(tokenKey, userData.token);
    set({ 
      user: userData, 
      token: userData.token, 
      isAuthenticated: true,
      isLoading: false
    });
  },
  
  logout: () => {
    const tabId = getTabId();
    const tokenKey = `token_${tabId}`;
    localStorage.removeItem(tokenKey);
    set({ user: null, token: null, isAuthenticated: false, isLoading: false });
  },
  
  setUser: (userData) => {
    set({ 
      user: userData, 
      isAuthenticated: true,
      isLoading: false
    });
  },
  
  clearAuth: () => {
    const tabId = getTabId();
    const tokenKey = `token_${tabId}`;
    localStorage.removeItem(tokenKey);
    set({ user: null, token: null, isAuthenticated: false, isLoading: false });
  },
  
  setLoading: (loading) => set({ isLoading: loading }),
  
  // Get token for current tab
  getToken: () => {
    const tabId = getTabId();
    const tokenKey = `token_${tabId}`;
    return localStorage.getItem(tokenKey);
  },
}));

export default useAuthStore;
