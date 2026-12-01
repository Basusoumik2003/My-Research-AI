import { MotionConfig } from 'framer-motion';
import { BrowserRouter } from 'react-router-dom';
import { AppRouter } from '@/router';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppRouter />
      </BrowserRouter>
    </MotionConfig>
  );
}
