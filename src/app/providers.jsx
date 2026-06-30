import ReduxProvider from '../providers/ReduxProvider.jsx';
import QueryProvider from '../providers/QueryProvider.jsx';
import ThemeProvider from '../providers/ThemeProvider.jsx';
import ToastProvider from '../providers/ToastProvider.jsx';
import { AuthProvider } from '../providers/AuthProvider.jsx';

export default function AppProviders({ children }) {
  return (
    <ReduxProvider>
      <AuthProvider>
        <QueryProvider>
          <ThemeProvider>
            <ToastProvider>{children}</ToastProvider>
          </ThemeProvider>
        </QueryProvider>
      </AuthProvider>
    </ReduxProvider>
  );
}
