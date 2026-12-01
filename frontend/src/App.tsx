import { MotionConfig } from 'framer-motion';
import { BrowserRouter } from 'react-router-dom';
import { ToastProvider } from '@/context/ToastContext';
import { WorkspaceProvider } from '@/context/WorkspaceContext';
import { AppRouter } from '@/router';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ToastProvider>
        <WorkspaceProvider>
          <BrowserRouter>
            <AppRouter />
          </BrowserRouter>
        </WorkspaceProvider>
      </ToastProvider>
    </MotionConfig>
  );
}
