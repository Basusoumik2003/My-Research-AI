import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CssBaseline, ThemeProvider } from '@mui/material';
import App from './App';
import { muiTheme } from './theme/muiTheme';
import './theme/tokens.css';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root mount element (#root) was not found.');
}

createRoot(rootElement).render(
  <StrictMode>
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </StrictMode>
);
