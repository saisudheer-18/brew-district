import { createContext, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logout as logoutAction } from '../features/auth/store/authSlice.js';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const auth = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const value = useMemo(() => ({
    ...auth,
    logout: () => dispatch(logoutAction())
  }), [auth, dispatch]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
