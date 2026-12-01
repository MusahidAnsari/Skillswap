import { useEffect } from 'react';

const ClearStorage = () => {
  useEffect(() => {
    // Clear only tokens from other tabs, keep current tab's token
    const currentTabId = window.tabId;
    const keysToRemove = [];
    
    // Find all token keys in localStorage
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('token_') && !key.includes(currentTabId)) {
        keysToRemove.push(key);
      }
    }
    
    // Remove old tab tokens
    keysToRemove.forEach(key => localStorage.removeItem(key));
    
    // Clear old token format
    localStorage.removeItem('token');
  }, []);

  return null;
};

export default ClearStorage;