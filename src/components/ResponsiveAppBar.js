import React, { useState } from 'react';
import {
  AppBar,
  Box,
  Toolbar,
  IconButton,
  Typography,
  Menu,
  Container,
  Button,
  MenuItem,
  Badge,
  Avatar,
  Tooltip,
  Fade,
  useScrollTrigger,
  Slide
} from '@mui/material';
import {
  Menu as MenuIcon,
  ShoppingCart,
  Notifications,
  AccountCircle,
  Store,
  Dashboard,
  Inventory,
  ShoppingBag,
  Settings,
  Logout
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router-dom';
import { styled } from '@mui/material/styles';

const StyledAppBar = styled(AppBar)(({ theme, scrolled }) => ({
  background: scrolled 
    ? 'rgba(255, 255, 255, 0.95)' 
    : 'linear-gradient(135deg, rgba(102, 126, 234, 0.9) 0%, rgba(118, 75, 162, 0.9) 100%)',
  backdropFilter: 'blur(10px)',
  border: 'none',
  boxShadow: scrolled 
    ? '0 4px 20px rgba(0, 0, 0, 0.1)' 
    : '0 4px 20px rgba(102, 126, 234, 0.3)',
  transition: 'all 0.3s ease-in-out',
  color: scrolled ? '#333' : 'white',
}));

const StyledButton = styled(Button)(({ theme, active, scrolled }) => ({
  borderRadius: '25px',
  padding: '8px 20px',
  margin: '0 5px',
  fontWeight: 600,
  textTransform: 'none',
  transition: 'all 0.3s ease',
  color: scrolled ? (active ? '#667eea' : '#333') : (active ? '#fff' : 'rgba(255,255,255,0.9)'),
  background: active 
    ? (scrolled ? 'rgba(102, 126, 234, 0.1)' : 'rgba(255, 255, 255, 0.2)')
    : 'transparent',
  '&:hover': {
    background: scrolled 
      ? 'rgba(102, 126, 234, 0.1)' 
      : 'rgba(255, 255, 255, 0.2)',
    transform: 'translateY(-2px)',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
  }
}));

const GlassMenuItem = styled(MenuItem)(({ theme }) => ({
  borderRadius: '10px',
  margin: '2px 8px',
  transition: 'all 0.2s ease',
  '&:hover': {
    background: 'rgba(102, 126, 234, 0.1)',
    transform: 'translateX(5px)',
  }
}));

const pages = [
  { label: 'Dashboard', path: '/', icon: <Dashboard /> },
  { label: 'Products', path: '/products', icon: <Store /> },
  { label: 'Orders', path: '/orders', icon: <ShoppingBag /> },
  { label: 'Inventory', path: '/crudproduct', icon: <Inventory /> }
];

function HideOnScroll(props) {
  const { children } = props;
  const trigger = useScrollTrigger();

  return (
    <Slide appear={false} direction="down" in={!trigger}>
      {children}
    </Slide>
  );
}

const ResponsiveAppBar = () => {
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);
  const [cartCount] = useState(3);
  const [notificationCount] = useState(5);
  
  const location = useLocation();
  const scrollTrigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 100,
  });

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  const isActivePage = (path) => {
    return location.pathname === path;
  };

  return (
    <HideOnScroll>
      <StyledAppBar position="fixed" scrolled={scrollTrigger}>
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ minHeight: '70px' }}>
            {/* Desktop Logo */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', mr: 4 }}>
              <Store sx={{ mr: 1, fontSize: 32, color: scrollTrigger ? '#667eea' : 'white' }} />
              <Typography
                variant="h5"
                component={Link}
                to="/"
                sx={{
                  fontWeight: 800,
                  background: scrollTrigger 
                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                    : 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.8) 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  textDecoration: 'none',
                  letterSpacing: '-1px'
                }}
              >
                DoorStep
              </Typography>
            </Box>

            {/* Mobile Menu */}
            <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
              <IconButton
                size="large"
                onClick={handleOpenNavMenu}
                sx={{ 
                  color: scrollTrigger ? '#333' : 'white',
                  background: 'rgba(255, 255, 255, 0.1)',
                  backdropFilter: 'blur(10px)',
                  '&:hover': {
                    background: 'rgba(255, 255, 255, 0.2)',
                  }
                }}
              >
                <MenuIcon />
              </IconButton>
              <Menu
                anchorEl={anchorElNav}
                open={Boolean(anchorElNav)}
                onClose={handleCloseNavMenu}
                sx={{
                  display: { xs: 'block', md: 'none' },
                  '& .MuiPaper-root': {
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '15px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    mt: 1,
                  }
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'left',
                }}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'left',
                }}
              >
                {pages.map((page) => (
                  <GlassMenuItem
                    key={page.label}
                    component={Link}
                    to={page.path}
                    onClick={handleCloseNavMenu}
                    sx={{
                      background: isActivePage(page.path) ? 'rgba(102, 126, 234, 0.1)' : 'transparent'
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {page.icon}
                      <Typography sx={{ ml: 1 }}>{page.label}</Typography>
                    </Box>
                  </GlassMenuItem>
                ))}
              </Menu>
            </Box>

            {/* Mobile Logo */}
            <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', flexGrow: 1 }}>
              <Store sx={{ mr: 1, color: scrollTrigger ? '#667eea' : 'white' }} />
              <Typography
                variant="h6"
                component={Link}
                to="/"
                sx={{
                  fontWeight: 700,
                  color: scrollTrigger ? '#667eea' : 'white',
                  textDecoration: 'none',
                }}
              >
                DoorStep
              </Typography>
            </Box>

            {/* Desktop Navigation */}
            <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center' }}>
              {pages.map((page) => (
                <StyledButton
                  key={page.label}
                  component={Link}
                  to={page.path}
                  onClick={handleCloseNavMenu}
                  active={isActivePage(page.path)}
                  scrolled={scrollTrigger}
                  startIcon={page.icon}
                >
                  {page.label}
                </StyledButton>
              ))}
            </Box>

            {/* Right Side Icons */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {/* Shopping Cart */}
              <Tooltip title="Shopping Cart">
                <IconButton
                  sx={{ 
                    color: scrollTrigger ? '#333' : 'white',
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.2)',
                      transform: 'scale(1.1)',
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Badge badgeContent={cartCount} color="error">
                    <ShoppingCart />
                  </Badge>
                </IconButton>
              </Tooltip>

              {/* Notifications */}
              <Tooltip title="Notifications">
                <IconButton
                  sx={{ 
                    color: scrollTrigger ? '#333' : 'white',
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.2)',
                      transform: 'scale(1.1)',
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Badge badgeContent={notificationCount} color="error">
                    <Notifications />
                  </Badge>
                </IconButton>
              </Tooltip>

              {/* User Menu */}
              <Tooltip title="Account">
                <IconButton
                  onClick={handleOpenUserMenu}
                  sx={{ 
                    ml: 1,
                    background: 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(10px)',
                    '&:hover': {
                      background: 'rgba(255, 255, 255, 0.2)',
                      transform: 'scale(1.1)',
                    },
                    transition: 'all 0.3s ease'
                  }}
                >
                  <Avatar 
                    sx={{ 
                      width: 32, 
                      height: 32,
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      fontSize: '1rem'
                    }}
                  >
                    V
                  </Avatar>
                </IconButton>
              </Tooltip>

              <Menu
                anchorEl={anchorElUser}
                open={Boolean(anchorElUser)}
                onClose={handleCloseUserMenu}
                sx={{
                  '& .MuiPaper-root': {
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '15px',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    mt: 1,
                    minWidth: 200,
                  }
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                anchorOrigin={{
                  vertical: 'bottom',
                  horizontal: 'right',
                }}
              >
                <GlassMenuItem onClick={handleCloseUserMenu}>
                  <AccountCircle sx={{ mr: 1 }} />
                  <Typography>Profile</Typography>
                </GlassMenuItem>
                <GlassMenuItem onClick={handleCloseUserMenu}>
                  <Settings sx={{ mr: 1 }} />
                  <Typography>Settings</Typography>
                </GlassMenuItem>
                <GlassMenuItem onClick={handleCloseUserMenu}>
                  <Logout sx={{ mr: 1 }} />
                  <Typography>Logout</Typography>
                </GlassMenuItem>
              </Menu>
            </Box>
          </Toolbar>
        </Container>
      </StyledAppBar>
    </HideOnScroll>
  );
};

export default ResponsiveAppBar;
