import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Container,
  Grid,
  Card,
  CardContent,
  IconButton,
  Fade,
  Zoom
} from '@mui/material';
import {
  ShoppingCart,
  Inventory,
  LocalShipping,
  People,
  Store,
  ArrowForward,
  Refresh
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255,255,255,0.3)',
  borderRadius: '20px',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
  },
}));

const ActionCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.8) 100%)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255,255,255,0.3)',
  borderRadius: '20px',
  cursor: 'pointer',
  transition: 'all 0.3s ease-in-out',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '30px',
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
  },
}));

const Dashboard = ({ name = "User" }) => {
  const [animationTrigger, setAnimationTrigger] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setAnimationTrigger(true), 300);
  }, []);

  const quickActions = [
    {
      title: 'Manage Products',
      description: 'Add, edit, and manage your product inventory',
      icon: <Inventory sx={{ fontSize: 60, color: '#667eea' }} />,
      path: '/products',
      color: '#667eea'
    },
    {
      title: 'View Orders',
      description: 'Track and manage customer orders',
      icon: <ShoppingCart sx={{ fontSize: 60, color: '#4caf50' }} />,
      path: '/orders',
      color: '#4caf50'
    },
    {
      title: 'Product Inventory',
      description: 'Full CRUD operations for products',
      icon: <Store sx={{ fontSize: 60, color: '#ff9800' }} />,
      path: '/crudproduct',
      color: '#ff9800'
    },
    {
      title: 'Shipping Management',
      description: 'Track shipments and deliveries',
      icon: <LocalShipping sx={{ fontSize: 60, color: '#9c27b0' }} />,
      path: '/orders',
      color: '#9c27b0'
    }
  ];

  const handleActionClick = (path) => {
    navigate(path);
  };

  return (
    <Box sx={{ minHeight: '100vh', background: 'transparent', py: 4 }}>
      <Container maxWidth="xl">
        {/* Hero Section */}
        <Fade in={animationTrigger} timeout={1000}>
          <Box className="hero-section" sx={{ mb: 6, borderRadius: '20px' }}>
            <div className="hero-content">
              <Typography className="hero-title" variant="h2" component="h1">
                Welcome to DoorStep! 👋
              </Typography>
              <Typography className="hero-subtitle" variant="h5">
                Hello {name}, manage your e-commerce store with ease
              </Typography>
              <Box className="hero-cta" sx={{ mt: 4 }}>
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<Store />}
                  onClick={() => navigate('/products')}
                  sx={{
                    background: 'rgba(255,255,255,0.2)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '25px',
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    '&:hover': {
                      background: 'rgba(255,255,255,0.3)',
                      transform: 'translateY(-2px)',
                    }
                  }}
                >
                  Explore Products
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  startIcon={<ShoppingCart />}
                  onClick={() => navigate('/orders')}
                  sx={{
                    borderColor: 'rgba(255,255,255,0.5)',
                    color: 'white',
                    borderRadius: '25px',
                    px: 4,
                    py: 1.5,
                    fontSize: '1.1rem',
                    '&:hover': {
                      borderColor: 'white',
                      background: 'rgba(255,255,255,0.1)',
                      transform: 'translateY(-2px)',
                    }
                  }}
                >
                  View Orders
                </Button>
              </Box>
            </div>
          </Box>
        </Fade>

        {/* Welcome Message */}
        <Fade in={animationTrigger} timeout={1200}>
          <StyledCard sx={{ mb: 4, textAlign: 'center' }}>
            <CardContent sx={{ py: 4 }}>
              <Typography variant="h4" component="h2" fontWeight="bold" color="primary" gutterBottom>
                Your E-Commerce Command Center
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 800, mx: 'auto' }}>
                Everything you need to manage your online store efficiently. Access products, orders, 
                inventory management, and more from this central dashboard.
              </Typography>
            </CardContent>
          </StyledCard>
        </Fade>

        {/* Quick Actions Grid */}
        <Fade in={animationTrigger} timeout={1400}>
          <Box mb={4}>
            <Typography variant="h4" component="h2" fontWeight="bold" color="primary" gutterBottom textAlign="center">
              Quick Actions
            </Typography>
            <Typography variant="h6" color="text.secondary" textAlign="center" mb={4}>
              Choose what you'd like to do today
            </Typography>
            
            <Grid container spacing={4}>
              {quickActions.map((action, index) => (
                <Grid item xs={12} sm={6} md={3} key={action.title}>
                  <Zoom in={animationTrigger} timeout={1000 + index * 200}>
                    <ActionCard onClick={() => handleActionClick(action.path)}>
                      <Box textAlign="center">
                        {action.icon}
                        <Typography variant="h5" fontWeight="bold" color="primary" mt={2} mb={1}>
                          {action.title}
                        </Typography>
                        <Typography variant="body1" color="text.secondary" mb={3}>
                          {action.description}
                        </Typography>
                        <Button
                          variant="contained"
                          endIcon={<ArrowForward />}
                          sx={{
                            background: `linear-gradient(135deg, ${action.color} 0%, ${action.color}cc 100%)`,
                            borderRadius: '25px',
                            px: 3,
                            '&:hover': {
                              background: `linear-gradient(135deg, ${action.color}dd 0%, ${action.color}bb 100%)`,
                            }
                          }}
                        >
                          Go
                        </Button>
                      </Box>
                    </ActionCard>
                  </Zoom>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Fade>

        {/* Getting Started Section */}
        <Fade in={animationTrigger} timeout={1600}>
          <StyledCard>
            <CardContent sx={{ p: 4 }}>
              <Grid container spacing={4} alignItems="center">
                <Grid item xs={12} md={8}>
                  <Typography variant="h4" component="h3" fontWeight="bold" color="primary" gutterBottom>
                    Ready to Get Started?
                  </Typography>
                  <Typography variant="h6" color="text.secondary" paragraph>
                    Your DoorStep e-commerce platform is fully set up and ready to use. You can:
                  </Typography>
                  <Box component="ul" sx={{ pl: 3, '& li': { mb: 1 } }}>
                    <Typography component="li" variant="body1" color="text.secondary">
                      Browse and manage your product catalog
                    </Typography>
                    <Typography component="li" variant="body1" color="text.secondary">
                      Track customer orders and their status
                    </Typography>
                    <Typography component="li" variant="body1" color="text.secondary">
                      Add new products to your inventory
                    </Typography>
                    <Typography component="li" variant="body1" color="text.secondary">
                      Manage shipping and deliveries
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12} md={4} textAlign="center">
                  <Box sx={{ fontSize: '120px' }}>🚀</Box>
                  <Typography variant="h6" color="primary" fontWeight="bold">
                    Let's Build Something Amazing!
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </StyledCard>
        </Fade>
      </Container>
    </Box>
  );
};

export default Dashboard;
