// Custom storage adapter for redux-persist that safely handles localStorage
const persistStorage = {
  getItem: (key) => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return Promise.resolve(null);
      }
      const item = window.localStorage.getItem(key);
      return Promise.resolve(item);
    } catch (error) {
      console.warn('Error reading from localStorage:', error);
      return Promise.resolve(null);
    }
  },
  setItem: (key, value) => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return Promise.resolve();
      }
      window.localStorage.setItem(key, value);
      return Promise.resolve();
    } catch (error) {
      console.warn('Error writing to localStorage:', error);
      return Promise.resolve();
    }
  },
  removeItem: (key) => {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return Promise.resolve();
      }
      window.localStorage.removeItem(key);
      return Promise.resolve();
    } catch (error) {
      console.warn('Error removing from localStorage:', error);
      return Promise.resolve();
    }
  }
};

export default persistStorage;
