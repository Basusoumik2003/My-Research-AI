import { createTheme } from '@mui/material/styles';

export const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#E97861',
      dark: '#D5644E',
      light: '#FDF0ED',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#202B3C',
      light: '#33445E',
      contrastText: '#FFFFFF',
    },
    background: {
      default: '#FAF9F6',
      paper: '#FFFFFF',
    },
    text: {
      primary: '#202B3C',
      secondary: '#6B7280',
    },
    divider: '#EAE7E1',
    success: { main: '#2E7D5B' },
    warning: { main: '#B06A14' },
    error: { main: '#C03F3F' },
    info: { main: '#3F668F' },
  },
  typography: {
    fontFamily: '"Poppins", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    h1: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 600,
      color: '#202B3C',
    },
    h2: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 600,
      color: '#202B3C',
    },
    h3: {
      fontFamily: '"Playfair Display", Georgia, serif',
      fontWeight: 600,
      color: '#202B3C',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#FFFFFF',
          '& .MuiOutlinedInput-notchedOutline': {
            borderColor: '#EAE7E1',
          },
          '&:hover .MuiOutlinedInput-notchedOutline': {
            borderColor: '#CFC9BE',
          },
          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
            borderColor: '#E97861',
            borderWidth: '1.5px',
          },
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: '#202B3C',
          color: '#FFFFFF',
          fontSize: '0.75rem',
          fontWeight: 500,
          borderRadius: '8px',
          padding: '6px 10px',
        },
      },
    },
  },
});
