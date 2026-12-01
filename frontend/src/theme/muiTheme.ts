import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#D4564D',
      dark: '#BF4840',
      light: '#F9EAE7',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#172B45',
      light: '#2B415F',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FAF9F6',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#172B45',
      secondary: '#5E6672',
    },
    divider: '#E5E7EB',
    success: { main: '#287A57' },
    warning: { main: '#A96A16' },
    error: { main: '#B83D3D' },
    info: { main: '#3F668F' },
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 600,
      color: '#172B45',
    },
    h2: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 600,
      color: '#172B45',
    },
    h3: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 600,
      color: '#172B45',
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 10,
  },
});
