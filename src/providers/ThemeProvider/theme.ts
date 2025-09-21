import { grey, red } from '@mui/material/colors';
import { createTheme } from '@mui/material/styles';
import 'react-toastify/dist/ReactToastify.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#556cd6'
    },

    secondary: {
      main: '#E60000'
    },

    error: {
      main: red.A400
    },

    background: {
      default: '#F5F5F5'
    }
  },
  components: {
    MuiInputBase: {
      styleOverrides: {
        root: {
          borderRadius: 5,
          border: '1px solid #ced4da',
          'Mui-error': {
            border: '1px solid red'
          }
        }
      }
    },
    MuiOutlinedInput: {
      styleOverrides: {
        notchedOutline: {
          display: 'none'
        },
        input: {
          padding: '10px 10px'
        },
        root: {
          padding: '0 !important'
        }
      }
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: 'rgba(0,0,0,0.8)',
          position: 'static'
        },
        formControl: {
          transform: 'none',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          fontSize: '12px',
          background: 'transparent',
          transition: 'none'
        }
      }
    },
    MuiFormControlLabel: {
      styleOverrides: {
        root: {
          position: 'static',
          transform: 'none',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          fontSize: '12px',
          background: 'transparent',
          transition: 'none'
        }
      }
    },
    MuiAutocomplete: {
      styleOverrides: {
        input: {
          minHeight: '26px',
          marginLeft: '10px'
        }
      }
    },
    MuiTabs: {
      styleOverrides: {
        indicator: { backgroundColor: '#E60000' }
      }
    },
    MuiTab: {
      styleOverrides: {
        root: {
          minHeight: 48,
          fontWeight: 'bold',
          color: 'rgba(0,0,0,0.8)',
          '&.Mui-selected': {
            color: '#E60000'
          }
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          '&.Mui-disabled': {
            pointerEvents: 'auto'
          }
        }
      }
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          marginRight: 0
        }
      }
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          '&.Mui-selected': {
            backgroundColor: grey.A200
          },
          '&.Mui-selected:hover': {
            backgroundColor: grey.A100
          }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          border: 'none',
          '*::-webkit-scrollbar-track': {
            marginTop: 40
          },
          '*::-webkit-scrollbar': {
            width: 14
          }
        }
      }
    },
    MuiToolbar: {
      styleOverrides: {
        regular: {
          '@media (min-width: 600px)': {
            paddingLeft: 12,
            paddingRight: 20
          }
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: { marginBottom: '30px', paddingBottom: '10px' }
      }
    },
    MuiCardHeader: {
      styleOverrides: {
        root: {
          borderBottom: 'solid 1px rgba(0,0,0,0.1)'
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        root: { backgroundColor: 'transparent' },
        head: { backgroundColor: 'white' }
      }
    }
  }
});

export default theme;
