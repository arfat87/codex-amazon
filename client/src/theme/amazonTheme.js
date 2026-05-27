import { createTheme } from '@mui/material/styles';

export const amazonColors = {
  primaryOrange: '#FF9900',
  darkNav: '#131921',
  secondaryNav: '#232F3E',
  linkBlue: '#007185',
  hoverOrange: '#F08804',
  pageBackground: '#EAEDED',
  white: '#FFFFFF',
  borderGrey: '#D5D9D9',
  textPrimary: '#0F1111',
  textSecondary: '#565959',
  successGreen: '#067D62',
  errorRed: '#CC0C39',
  dealBadge: '#CC0C39',
  primeBlue: '#00A8E1',
  ratingStar: '#FF9900',
  amazonYellow: '#FFD814',
  amazonYellowHover: '#F7CA00',
  buyOrange: '#FFA41C',
  buyOrangeHover: '#FA8900',
  priceRed: '#B12704'
};

export const amazonTheme = createTheme({
  palette: {
    mode: 'light',
    primary: { main: amazonColors.primaryOrange, contrastText: amazonColors.textPrimary },
    secondary: { main: amazonColors.secondaryNav, contrastText: amazonColors.white },
    background: { default: amazonColors.pageBackground, paper: amazonColors.white },
    text: { primary: amazonColors.textPrimary, secondary: amazonColors.textSecondary },
    success: { main: amazonColors.successGreen },
    error: { main: amazonColors.errorRed },
    divider: amazonColors.borderGrey
  },
  typography: {
    fontFamily: '"Amazon Ember", "Helvetica Neue", Inter, Arial, sans-serif',
    h1: { fontSize: 28, fontWeight: 700, lineHeight: 1.25 },
    h2: { fontSize: 21, fontWeight: 700, lineHeight: 1.3 },
    h3: { fontSize: 18, fontWeight: 700, lineHeight: 1.3 },
    body1: { fontSize: 14, lineHeight: 1.45 },
    body2: { fontSize: 13, lineHeight: 1.4 },
    button: { textTransform: 'none', fontWeight: 500 }
  },
  shape: {
    borderRadius: 4
  },
  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 }
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 3,
          boxShadow: 'none',
          minHeight: 32,
          '&:hover': { boxShadow: 'none' }
        }
      },
      defaultProps: {
        disableElevation: true
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none'
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 4,
          border: `1px solid ${amazonColors.borderGrey}`,
          boxShadow: '0 2px 5px rgba(15,17,17,0.15)'
        }
      }
    },
    MuiTextField: {
      defaultProps: {
        size: 'small'
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 3,
          backgroundColor: amazonColors.white
        }
      }
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: amazonColors.linkBlue,
          cursor: 'pointer',
          '&:hover': { color: amazonColors.hoverOrange, textDecorationColor: amazonColors.hoverOrange }
        }
      }
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: `1px solid ${amazonColors.borderGrey}`,
          '&:before': { display: 'none' }
        }
      }
    }
  }
});
