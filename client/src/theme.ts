import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#4a9eed',
    },
    secondary: {
      main: '#73befb',
    },
  },
  typography: {
    fontFamily: '"Roboto Condensed", "Helvetica", "Arial", sans-serif',
    h1: { fontFamily: '"Rationale", sans-serif' },
    h2: { fontFamily: '"Rationale", sans-serif' },
    h3: { fontFamily: '"Rationale", sans-serif' },
    h4: { fontFamily: '"Rationale", sans-serif' },
    h5: { fontFamily: '"Rationale", sans-serif' },
    h6: { fontFamily: '"Rationale", sans-serif' },
  },
});

export default theme;
