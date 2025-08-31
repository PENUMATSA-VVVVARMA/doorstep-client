import React, { useState, useEffect } from 'react';
import {
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Container,
  Grid,
  Chip,
  IconButton,
  Badge,
  Rating,
  Tooltip,
  Zoom,
  Fade,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Skeleton
} from '@mui/material';
import {
  ShoppingCart,
  Favorite,
  FavoriteBorder,
  Share,
  Visibility,
  Star,
  Search,
  FilterList,
  Sort
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import iphone from '../images/iphone.png';

const StyledProductCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.8) 100%)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255,255,255,0.3)',
  borderRadius: '20px',
  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
  position: 'relative',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-12px) scale(1.02)',
    boxShadow: '0 25px 50px rgba(0,0,0,0.2)',
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
    opacity: 0,
    transition: 'opacity 0.3s ease',
    zIndex: 1,
  },
  '&:hover::before': {
    opacity: 1,
  },
}));

const StyledCardMedia = styled(CardMedia)(({ theme }) => ({
  position: 'relative',
  transition: 'transform 0.6s ease',
  '&:hover': {
    transform: 'scale(1.1)',
  },
}));

const PriceTag = styled(Box)(({ theme }) => ({
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  color: 'white',
  padding: '8px 16px',
  borderRadius: '20px',
  fontWeight: 'bold',
  fontSize: '1.1rem',
  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
}));

const ActionButton = styled(IconButton)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(102, 126, 234, 0.9)',
    color: 'white',
    transform: 'scale(1.1)',
  },
}));

const items = [
  {
    id: "123",
    name: "iPhone 16 Pro Max",
    category: "Smartphones",
    brand: "Apple",
    quantity: 15,
    price: 1199,
    originalPrice: 1299,
    availability: "In Stock",
    rating: 4.8,
    reviews: 2847,
    discount: 8,
    features: ["5G Ready", "Pro Camera", "A18 Chip", "Titanium Build"],
    image: iphone,
    isNew: true,
    isFeatured: true
  },
  {
    id: "124",
    name: "Samsung Galaxy S25 Ultra",
    category: "Smartphones",
    brand: "Samsung",
    quantity: 0,
    price: 1299,
    originalPrice: 1399,
    availability: "Out of Stock",
    rating: 4.7,
    reviews: 1956,
    discount: 7,
    features: ["S Pen", "200MP Camera", "120Hz Display", "Ultra Wide"],
    image: iphone,
    isNew: false,
    isFeatured: true
  },
  {
    id: "125",
    name: "OnePlus 12 Pro",
    category: "Smartphones",
    brand: "OnePlus",
    quantity: 8,
    price: 899,
    originalPrice: 999,
    availability: "In Stock",
    rating: 4.6,
    reviews: 1234,
    discount: 10,
    features: ["Fast Charging", "Hasselblad Camera", "OxygenOS", "120Hz AMOLED"],
    image: iphone,
    isNew: false,
    isFeatured: false
  },
  {
    id: "126",
    name: "Google Pixel 9 Pro",
    category: "Smartphones",
    brand: "Google",
    quantity: 12,
    price: 999,
    originalPrice: 1099,
    availability: "In Stock",
    rating: 4.5,
    reviews: 876,
    discount: 9,
    features: ["AI Photography", "Pure Android", "Titan M Chip", "Wireless Charging"],
    image: iphone,
    isNew: true,
    isFeatured: false
  },
  {
    id: "127",
    name: "Xiaomi 14 Ultra",
    category: "Smartphones",
    brand: "Xiaomi",
    quantity: 20,
    price: 699,
    originalPrice: 799,
    availability: "In Stock",
    rating: 4.4,
    reviews: 654,
    discount: 13,
    features: ["Leica Camera", "Snapdragon 8 Gen 3", "67W Charging", "MIUI 15"],
    image: iphone,
    isNew: false,
    isFeatured: true
  },
  {
    id: "128",
    name: "iPhone 16 Plus",
    category: "Smartphones",
    brand: "Apple",
    quantity: 25,
    price: 899,
    originalPrice: 999,
    availability: "In Stock",
    rating: 4.7,
    reviews: 1543,
    discount: 10,
    features: ["Large Display", "A18 Chip", "Dual Camera", "All-Day Battery"],
    image: iphone,
    isNew: true,
    isFeatured: false
  }
];

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [favorites, setFavorites] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [filterBy, setFilterBy] = useState('all');
  const [animationTrigger, setAnimationTrigger] = useState(false);

  useEffect(() => {
    // Simulate loading
    setTimeout(() => {
      setProducts(items);
      setFilteredProducts(items);
      setLoading(false);
      setAnimationTrigger(true);
    }, 1500);
  }, []);

  useEffect(() => {
    let filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filterBy !== 'all') {
      switch (filterBy) {
        case 'in-stock':
          filtered = filtered.filter(p => p.quantity > 0);
          break;
        case 'featured':
          filtered = filtered.filter(p => p.isFeatured);
          break;
        case 'new':
          filtered = filtered.filter(p => p.isNew);
          break;
        default:
          break;
      }
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price;
        case 'price-high':
          return b.price - a.price;
        case 'rating':
          return b.rating - a.rating;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

    setFilteredProducts(filtered);
  }, [products, searchTerm, sortBy, filterBy]);

  const toggleFavorite = (productId) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const handleAddToCart = (product) => {
    // Add to cart logic here
    console.log('Added to cart:', product);
  };

  if (loading) {
    return (
      <Container maxWidth="xl" sx={{ py: 4 }}>
        <Grid container spacing={3}>
          {[...Array(6)].map((_, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card sx={{ borderRadius: '20px' }}>
                <Skeleton variant="rectangular" height={250} />
                <CardContent>
                  <Skeleton variant="text" height={32} />
                  <Skeleton variant="text" height={24} />
                  <Skeleton variant="text" height={20} width="60%" />
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header Section */}
      <Fade in={animationTrigger} timeout={800}>
        <Box textAlign="center" mb={4}>
          <Typography variant="h3" component="h1" fontWeight="bold" color="primary" gutterBottom>
            Premium Products Collection
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto' }}>
            Discover our curated selection of cutting-edge technology and premium devices
          </Typography>
        </Box>
      </Fade>

      {/* Search and Filter Controls */}
      <Fade in={animationTrigger} timeout={1000}>
        <Box sx={{ mb: 4, p: 3, borderRadius: '20px', bgcolor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)' }}>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search color="primary" />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '25px',
                    bgcolor: 'white',
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel>Sort By</InputLabel>
                <Select
                  value={sortBy}
                  label="Sort By"
                  onChange={(e) => setSortBy(e.target.value)}
                  startAdornment={<Sort />}
                  sx={{ borderRadius: '15px', bgcolor: 'white' }}
                >
                  <MenuItem value="name">Name</MenuItem>
                  <MenuItem value="price-low">Price: Low to High</MenuItem>
                  <MenuItem value="price-high">Price: High to Low</MenuItem>
                  <MenuItem value="rating">Rating</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <FormControl fullWidth>
                <InputLabel>Filter</InputLabel>
                <Select
                  value={filterBy}
                  label="Filter"
                  onChange={(e) => setFilterBy(e.target.value)}
                  startAdornment={<FilterList />}
                  sx={{ borderRadius: '15px', bgcolor: 'white' }}
                >
                  <MenuItem value="all">All Products</MenuItem>
                  <MenuItem value="in-stock">In Stock</MenuItem>
                  <MenuItem value="featured">Featured</MenuItem>
                  <MenuItem value="new">New Arrivals</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>
      </Fade>

      {/* Products Grid */}
      <Grid container spacing={3}>
        {filteredProducts.map((item, index) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Zoom in={animationTrigger} timeout={600 + index * 100}>
              <StyledProductCard>
                {/* Badges */}
                <Box sx={{ position: 'absolute', top: 16, left: 16, zIndex: 2 }}>
                  {item.isNew && (
                    <Chip label="NEW" size="small" sx={{ bgcolor: '#ff4757', color: 'white', mr: 1 }} />
                  )}
                  {item.isFeatured && (
                    <Chip label="FEATURED" size="small" sx={{ bgcolor: '#ffa726', color: 'white' }} />
                  )}
                </Box>

                {/* Discount Badge */}
                {item.discount > 0 && (
                  <Box sx={{ position: 'absolute', top: 16, right: 16, zIndex: 2 }}>
                    <Chip 
                      label={`-${item.discount}%`} 
                      size="small" 
                      sx={{ bgcolor: '#4caf50', color: 'white', fontWeight: 'bold' }} 
                    />
                  </Box>
                )}

                {/* Action Buttons */}
                <Box sx={{ position: 'absolute', top: 60, right: 16, zIndex: 2, display: 'flex', flexDirection: 'column', gap: 1 }}>
                  <Tooltip title={favorites.has(item.id) ? "Remove from favorites" : "Add to favorites"}>
                    <ActionButton
                      size="small"
                      onClick={() => toggleFavorite(item.id)}
                    >
                      {favorites.has(item.id) ? <Favorite color="error" /> : <FavoriteBorder />}
                    </ActionButton>
                  </Tooltip>
                  <Tooltip title="Quick view">
                    <ActionButton size="small">
                      <Visibility />
                    </ActionButton>
                  </Tooltip>
                  <Tooltip title="Share">
                    <ActionButton size="small">
                      <Share />
                    </ActionButton>
                  </Tooltip>
                </Box>

                <CardHeader
                  title={
                    <Typography variant="h6" fontWeight="bold" sx={{ fontSize: '1.1rem' }}>
                      {item.name}
                    </Typography>
                  }
                  subheader={
                    <Box>
                      <Typography variant="body2" color="text.secondary">
                        {item.brand} • {item.category}
                      </Typography>
                      <Box display="flex" alignItems="center" mt={1}>
                        <Rating value={item.rating} precision={0.1} size="small" readOnly />
                        <Typography variant="caption" sx={{ ml: 1 }}>
                          ({item.reviews})
                        </Typography>
                      </Box>
                    </Box>
                  }
                  sx={{ pb: 1 }}
                />

                <StyledCardMedia
                  component="img"
                  height="200"
                  image={item.image}
                  alt={item.name}
                  sx={{ objectFit: 'contain', p: 2 }}
                />

                <CardContent sx={{ pt: 1 }}>
                  {/* Features */}
                  <Box mb={2}>
                    <Box display="flex" flexWrap="wrap" gap={0.5}>
                      {item.features.slice(0, 3).map((feature, idx) => (
                        <Chip
                          key={idx}
                          label={feature}
                          size="small"
                          variant="outlined"
                          sx={{ fontSize: '0.75rem' }}
                        />
                      ))}
                    </Box>
                  </Box>

                  {/* Price and Stock */}
                  <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                    <Box>
                      <PriceTag>
                        ${item.price}
                      </PriceTag>
                      {item.originalPrice > item.price && (
                        <Typography
                          variant="body2"
                          sx={{
                            textDecoration: 'line-through',
                            color: 'text.secondary',
                            mt: 0.5
                          }}
                        >
                          ${item.originalPrice}
                        </Typography>
                      )}
                    </Box>
                    <Typography
                      variant="body2"
                      sx={{
                        color: item.quantity > 0 ? 'success.main' : 'error.main',
                        fontWeight: 'bold'
                      }}
                    >
                      {item.quantity > 0 ? `${item.quantity} left` : 'Out of Stock'}
                    </Typography>
                  </Box>
                </CardContent>

                <CardActions sx={{ p: 2, pt: 0 }}>
                  <Button
                    variant="contained"
                    fullWidth
                    size="large"
                    disabled={item.quantity === 0}
                    onClick={() => handleAddToCart(item)}
                    startIcon={<ShoppingCart />}
                    sx={{
                      background: item.quantity > 0 
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                        : 'inherit',
                      borderRadius: '25px',
                      py: 1.5,
                      '&:hover': {
                        background: item.quantity > 0 
                          ? 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)'
                          : 'inherit',
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {item.quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </Button>
                </CardActions>
              </StyledProductCard>
            </Zoom>
          </Grid>
        ))}
      </Grid>

      {/* No Results */}
      {filteredProducts.length === 0 && !loading && (
        <Fade in={true} timeout={800}>
          <Box textAlign="center" py={8}>
            <Typography variant="h4" color="text.secondary" gutterBottom>
              No products found
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Try adjusting your search or filter criteria
            </Typography>
          </Box>
        </Fade>
      )}
    </Container>
  );
};

export default Products;
