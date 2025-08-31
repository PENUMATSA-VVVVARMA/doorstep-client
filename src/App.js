import React from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Components
import Dashboard from './components/Dashboard';
import Products from './components/Products';
import ProductList from './components/ProductList';
import Orders from './components/Orders';
import ResponsiveAppBar from './components/ResponsiveAppBar';
import ProductCard from './components/ProductCard';
import Weather from './components/Weather';
import DummyData from './components/DummyData';
import CrudProduct from './components/CrudProduct';

// Create custom theme
const theme = createTheme({
  palette: {
    primary: {
      main: '#667eea',
      light: '#9bb3f0',
      dark: '#4a5cb8',
    },
    secondary: {
      main: '#764ba2',
      light: '#a478d1',
      dark: '#523471',
    },
    background: {
      default: 'transparent',
      paper: 'rgba(255, 255, 255, 0.9)',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 700,
    },
    h2: {
      fontWeight: 700,
    },
    h3: {
      fontWeight: 600,
    },
    h4: {
      fontWeight: 600,
    },
    h5: {
      fontWeight: 500,
    },
    h6: {
      fontWeight: 500,
    },
  },
  shape: {
    borderRadius: 15,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 25,
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%)',
          backdropFilter: 'blur(10px)',
        },
      },
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">
        <Router>
          <ResponsiveAppBar />
          <Routes>
            <Route path="/" element={<Dashboard name="Varma" />} />
            <Route path="/orders" element={<Orders />} />
            <Route 
              path="/products" 
              element={
                <>
                  <Products />
                </>
              } 
            />
            <Route path="/productcard" element={<ProductCard />} />
            <Route path="/dummydata" element={<DummyData />} />
            <Route path="/weather" element={<Weather />} />
            <Route path="/crudproduct" element={<CrudProduct />} />
            <Route path="/productlist" element={<ProductList />} />
          </Routes>
        </Router>
      </div>
    </ThemeProvider>
  );
}

export default App;
