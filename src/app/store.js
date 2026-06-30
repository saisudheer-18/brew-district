import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import persistStorage from '@/services/persistStorage.js';
import authReducer from '@/features/auth/store/authSlice.js';

const persistConfig = {
  key: 'brewDistrict',
  storage: persistStorage,
  whitelist: ['auth']
};

const persistedAuth = persistReducer(persistConfig, authReducer);

const store = configureStore({
  reducer: {
    auth: persistedAuth
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
      }
    })
});

export const persistor = persistStore(store);
export default store;
