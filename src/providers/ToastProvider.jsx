import { Toaster } from 'react-hot-toast';

export default function ToastProvider({ children }) {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            borderRadius: '18px',
            background: '#ffffff',
            color: '#111827',
            boxShadow: '0 20px 60px rgba(15, 23, 42, 0.12)'
          }
        }}
      />
      {children}
    </>
  );
}
