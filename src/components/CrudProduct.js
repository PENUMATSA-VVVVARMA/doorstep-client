import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  Grid,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Alert,
  Snackbar,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  Fab,
  Zoom,
  Fade,
  Slide
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Save,
  Cancel,
  Search,
  FilterList,
  Inventory,
  Category,
  AttachMoney,
  Description
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import axios from 'axios';

const StyledCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.8) 100%)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255,255,255,0.3)',
  borderRadius: '20px',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)',
  },
}));

const StyledTableContainer = styled(TableContainer)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.9)',
  backdropFilter: 'blur(10px)',
  borderRadius: '15px',
  border: '1px solid rgba(255, 255, 255, 0.3)',
  '& .MuiTableHead-root': {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    '& .MuiTableCell-head': {
      color: 'white',
      fontWeight: 'bold',
      fontSize: '1rem',
    }
  },
  '& .MuiTableBody-root .MuiTableRow-root': {
    transition: 'all 0.2s ease',
    '&:hover': {
      background: 'rgba(102, 126, 234, 0.1)',
      transform: 'scale(1.01)',
    }
  }
}));

const ActionButton = styled(IconButton)(({ theme, color = 'primary' }) => ({
  background: `rgba(${color === 'primary' ? '102, 126, 234' : color === 'error' ? '244, 67, 54' : '255, 152, 0'}, 0.1)`,
  margin: '0 4px',
  transition: 'all 0.2s ease',
  '&:hover': {
    background: `rgba(${color === 'primary' ? '102, 126, 234' : color === 'error' ? '244, 67, 54' : '255, 152, 0'}, 0.2)`,
    transform: 'scale(1.1)',
  }
}));

const CrudProduct = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [form, setForm] = useState({
    id: '',
    name: '',
    description: '',
    category: '',
    price: '',
    stock: '',
    brand: '',
    imageUrl: ''
  });
  const [isEdit, setIsEdit] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success'
  });
  const [animationTrigger, setAnimationTrigger] = useState(false);

  const categories = ['Electronics', 'Smartphones', 'Accessories', 'Computers', 'Tablets'];

  useEffect(() => {
    fetchProducts();
    setTimeout(() => setAnimationTrigger(true), 300);
  }, []);

  useEffect(() => {
    let filtered = products.filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (categoryFilter !== 'all') {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === categoryFilter.toLowerCase()
      );
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, categoryFilter]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:5000/api/products');
      setProducts(response.data);
      setFilteredProducts(response.data);
    } catch (error) {
      console.error('Error fetching products:', error);
      // Use sample data if API fails
      const sampleData = [
        {
          _id: '1',
          name: 'iPhone 16 Pro Max',
          description: 'Latest iPhone with A18 Pro chip',
          category: 'Smartphones',
          price: 1199,
          stock: 25,
          brand: 'Apple',
          imageUrl: '/images/iphone.png'
        },
        {
          _id: '2',
          name: 'Samsung Galaxy S25 Ultra',
          description: 'Premium Android smartphone',
          category: 'Smartphones',
          price: 1299,
          stock: 15,
          brand: 'Samsung',
          imageUrl: '/images/samsung.png'
        },
        {
          _id: '3',
          name: 'MacBook Pro M4',
          description: 'Professional laptop with M4 chip',
          category: 'Computers',
          price: 2499,
          stock: 10,
          brand: 'Apple',
          imageUrl: '/images/macbook.png'
        }
      ];
      setProducts(sampleData);
      setFilteredProducts(sampleData);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      
      if (isEdit) {
        await axios.put(`http://localhost:5000/api/products/${form.id}`, form);
        showSnackbar('Product updated successfully!', 'success');
      } else {
        await axios.post('http://localhost:5000/api/products', form);
        showSnackbar('Product added successfully!', 'success');
      }
      
      await fetchProducts();
      handleCloseDialog();
    } catch (error) {
      console.error('Error saving product:', error);
      showSnackbar('Error saving product!', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setForm({
      id: product._id,
      name: product.name,
      description: product.description,
      category: product.category,
      price: product.price,
      stock: product.stock,
      brand: product.brand,
      imageUrl: product.imageUrl || ''
    });
    setIsEdit(true);
    setDialogOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        setLoading(true);
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        showSnackbar('Product deleted successfully!', 'success');
        await fetchProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
        showSnackbar('Error deleting product!', 'error');
      } finally {
        setLoading(false);
      }
    }
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setIsEdit(false);
    setForm({
      id: '',
      name: '',
      description: '',
      category: '',
      price: '',
      stock: '',
      brand: '',
      imageUrl: ''
    });
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({
      open: true,
      message,
      severity
    });
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4, mt: 4 }}>
      {/* Header */}
      <Fade in={animationTrigger} timeout={800}>
        <Box textAlign="center" mb={4}>
          <Typography variant="h3" component="h1" fontWeight="bold" color="primary" gutterBottom>
            Product Inventory Management
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Manage your product catalog with full CRUD operations
          </Typography>
        </Box>
      </Fade>

      {/* Search and Filter Controls */}
      <Slide direction="up" in={animationTrigger} timeout={1000}>
        <StyledCard sx={{ mb: 3 }}>
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  placeholder="Search products by name, brand, or category..."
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
              <Grid item xs={12} md={3}>
                <FormControl fullWidth>
                  <InputLabel>Category Filter</InputLabel>
                  <Select
                    value={categoryFilter}
                    label="Category Filter"
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    startAdornment={<FilterList sx={{ mr: 1 }} />}
                    sx={{ borderRadius: '15px', bgcolor: 'white' }}
                  >
                    <MenuItem value="all">All Categories</MenuItem>
                    {categories.map((category) => (
                      <MenuItem key={category} value={category}>
                        {category}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={3}>
                <Typography variant="body1" color="text.secondary" textAlign="center">
                  Showing {filteredProducts.length} of {products.length} products
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </StyledCard>
      </Slide>

      {/* Products Table */}
      <Zoom in={animationTrigger} timeout={1200}>
        <StyledTableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Brand</TableCell>
                <TableCell>Price</TableCell>
                <TableCell>Stock</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredProducts.map((product, index) => (
                <TableRow key={product._id || index}>
                  <TableCell>
                    <Box>
                      <Typography variant="body1" fontWeight="600">
                        {product.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {product.description}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={product.category} 
                      color="primary" 
                      variant="outlined"
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1" fontWeight="500">
                      {product.brand}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body1" fontWeight="bold" color="primary">
                      ${product.price?.toLocaleString()}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography 
                      variant="body1" 
                      fontWeight="600"
                      color={product.stock > 10 ? 'success.main' : product.stock > 5 ? 'warning.main' : 'error.main'}
                    >
                      {product.stock}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                      color={product.stock > 0 ? 'success' : 'error'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <ActionButton
                      color="primary"
                      onClick={() => handleEdit(product)}
                      disabled={loading}
                    >
                      <Edit />
                    </ActionButton>
                    <ActionButton
                      color="error"
                      onClick={() => handleDelete(product._id)}
                      disabled={loading}
                    >
                      <Delete />
                    </ActionButton>
                  </TableCell>
                </TableRow>
              ))}
              {filteredProducts.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 4 }}>
                    <Typography variant="h6" color="text.secondary">
                      No products found
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Try adjusting your search or filter criteria
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </StyledTableContainer>
      </Zoom>

      {/* Floating Action Button */}
      <Fab
        color="primary"
        sx={{
          position: 'fixed',
          bottom: 32,
          right: 32,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
            transform: 'scale(1.1)',
          },
          transition: 'all 0.3s ease'
        }}
        onClick={() => setDialogOpen(true)}
      >
        <Add />
      </Fab>

      {/* Add/Edit Product Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={handleCloseDialog}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '20px',
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
          }
        }}
      >
        <DialogTitle>
          <Box display="flex" alignItems="center">
            <Inventory sx={{ mr: 1, color: 'primary.main' }} />
            <Typography variant="h5" fontWeight="bold">
              {isEdit ? 'Edit Product' : 'Add New Product'}
            </Typography>
          </Box>
        </DialogTitle>
        
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Product Name"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Inventory />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Brand"
                name="brand"
                value={form.brand}
                onChange={handleChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                name="description"
                value={form.description}
                onChange={handleChange}
                multiline
                rows={3}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Description />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <FormControl fullWidth required>
                <InputLabel>Category</InputLabel>
                <Select
                  name="category"
                  value={form.category}
                  label="Category"
                  onChange={handleChange}
                  startAdornment={<Category sx={{ mr: 1 }} />}
                >
                  {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Price"
                name="price"
                type="number"
                value={form.price}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <AttachMoney />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                label="Stock Quantity"
                name="stock"
                type="number"
                value={form.stock}
                onChange={handleChange}
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Inventory />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Image URL (Optional)"
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
              />
            </Grid>
          </Grid>
        </DialogContent>
        
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={handleCloseDialog}
            variant="outlined"
            startIcon={<Cancel />}
            sx={{ borderRadius: '25px', px: 3 }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            startIcon={<Save />}
            disabled={loading || !form.name || !form.category || !form.price}
            sx={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              borderRadius: '25px',
              px: 3,
            }}
          >
            {loading ? 'Saving...' : isEdit ? 'Update Product' : 'Add Product'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          sx={{ width: '100%', borderRadius: '10px' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default CrudProduct;
