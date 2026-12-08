import { MotionConfig } from 'framer-motion';
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from '@/context/ToastContext';
import { AuthProvider } from '@/context/AuthContext';
import { WorkspaceProvider } from '@/context/WorkspaceContext';
import { AppRouter } from '@/router';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <AuthProvider>
          <WorkspaceProvider>
            <BrowserRouter><AppRouter /></BrowserRouter>
          </WorkspaceProvider>
        </AuthProvider>
      </ToastProvider>
    </MotionConfig>
  );
}
