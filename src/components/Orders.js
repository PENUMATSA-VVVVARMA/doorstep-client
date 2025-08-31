import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Card,
  CardContent,
  Box,
  Grid,
  Chip,
  Button,
  Avatar,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Fade,
  Slide,
  Zoom,
  TextField,
  InputAdornment,
  Tab,
  Tabs,
  Badge
} from '@mui/material';
import {
  LocalShipping,
  CheckCircle,
  Schedule,
  Cancel,
  Visibility,
  Search,
  FilterList,
  Receipt,
  Phone,
  Email,
  LocationOn,
  ArrowForward
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const StyledCard = styled(Card)(({ theme }) => ({
  background: 'linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.8) 100%)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255,255,255,0.3)',
  borderRadius: '20px',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-5px)',
    boxShadow: '0 15px 35px rgba(0,0,0,0.15)',
  },
}));

const StatusChip = styled(Chip)(({ theme, status }) => {
  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered': return { bg: '#4caf50', color: 'white' };
      case 'shipped': return { bg: '#2196f3', color: 'white' };
      case 'processing': return { bg: '#ff9800', color: 'white' };
      case 'cancelled': return { bg: '#f44336', color: 'white' };
      case 'pending': return { bg: '#9e9e9e', color: 'white' };
      default: return { bg: '#e0e0e0', color: 'black' };
    }
  };

  const colors = getStatusColor(status);
  return {
    backgroundColor: colors.bg,
    color: colors.color,
    fontWeight: 'bold',
    padding: '8px 16px',
    '&:hover': {
      backgroundColor: colors.bg,
      transform: 'scale(1.05)',
    },
    transition: 'all 0.2s ease',
  };
});

const orders = [
  {
    id: 'ORD-2024-001',
    customerName: 'John Doe',
    customerEmail: 'john.doe@email.com',
    customerPhone: '+1 234 567 8900',
    products: [
      { id: 1, name: 'iPhone 16 Pro Max', quantity: 1, price: 1199 },
      { id: 2, name: 'AirPods Pro', quantity: 2, price: 249 }
    ],
    totalAmount: 1697,
    status: 'Delivered',
    orderDate: '2024-01-15',
    deliveryDate: '2024-01-18',
    shippingAddress: '123 Main St, New York, NY 10001',
    trackingNumber: 'TRK123456789',
    paymentMethod: 'Credit Card',
    estimatedDelivery: '2024-01-20'
  },
  {
    id: 'ORD-2024-002',
    customerName: 'Jane Smith',
    customerEmail: 'jane.smith@email.com',
    customerPhone: '+1 234 567 8901',
    products: [
      { id: 3, name: 'Samsung Galaxy S25 Ultra', quantity: 1, price: 1299 }
    ],
    totalAmount: 1299,
    status: 'Shipped',
    orderDate: '2024-01-16',
    deliveryDate: null,
    shippingAddress: '456 Oak Ave, Los Angeles, CA 90210',
    trackingNumber: 'TRK123456790',
    paymentMethod: 'PayPal',
    estimatedDelivery: '2024-01-22'
  },
  {
    id: 'ORD-2024-003',
    customerName: 'Mike Johnson',
    customerEmail: 'mike.johnson@email.com',
    customerPhone: '+1 234 567 8902',
    products: [
      { id: 4, name: 'OnePlus 12 Pro', quantity: 1, price: 899 },
      { id: 5, name: 'Wireless Charger', quantity: 1, price: 59 }
    ],
    totalAmount: 958,
    status: 'Processing',
    orderDate: '2024-01-17',
    deliveryDate: null,
    shippingAddress: '789 Pine Rd, Chicago, IL 60601',
    trackingNumber: 'TRK123456791',
    paymentMethod: 'Credit Card',
    estimatedDelivery: '2024-01-25'
  },
  {
    id: 'ORD-2024-004',
    customerName: 'Sarah Wilson',
    customerEmail: 'sarah.wilson@email.com',
    customerPhone: '+1 234 567 8903',
    products: [
      { id: 6, name: 'Google Pixel 9 Pro', quantity: 1, price: 999 }
    ],
    totalAmount: 999,
    status: 'Pending',
    orderDate: '2024-01-18',
    deliveryDate: null,
    shippingAddress: '321 Elm St, Miami, FL 33101',
    trackingNumber: 'TRK123456792',
    paymentMethod: 'Apple Pay',
    estimatedDelivery: '2024-01-26'
  },
  {
    id: 'ORD-2024-005',
    customerName: 'David Brown',
    customerEmail: 'david.brown@email.com',
    customerPhone: '+1 234 567 8904',
    products: [
      { id: 7, name: 'Xiaomi 14 Ultra', quantity: 1, price: 699 }
    ],
    totalAmount: 699,
    status: 'Cancelled',
    orderDate: '2024-01-19',
    deliveryDate: null,
    shippingAddress: '654 Maple Dr, Seattle, WA 98101',
    trackingNumber: null,
    paymentMethod: 'Credit Card',
    estimatedDelivery: null
  }
];

const Orders = () => {
  const [filteredOrders, setFilteredOrders] = useState(orders);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [tabValue, setTabValue] = useState(0);
  const [animationTrigger, setAnimationTrigger] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimationTrigger(true), 300);
  }, []);

  useEffect(() => {
    let filtered = orders.filter(order =>
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerEmail.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (statusFilter !== 'all') {
      filtered = filtered.filter(order => order.status.toLowerCase() === statusFilter);
    }

    setFilteredOrders(filtered);
  }, [searchTerm, statusFilter]);

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setDialogOpen(true);
  };

  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'delivered': return <CheckCircle />;
      case 'shipped': return <LocalShipping />;
      case 'processing': return <Schedule />;
      case 'cancelled': return <Cancel />;
      default: return <Schedule />;
    }
  };

  const getOrderSteps = (order) => {
    const steps = [
      { label: 'Order Placed', completed: true, date: order.orderDate },
      { label: 'Processing', completed: ['processing', 'shipped', 'delivered'].includes(order.status.toLowerCase()), date: order.orderDate },
      { label: 'Shipped', completed: ['shipped', 'delivered'].includes(order.status.toLowerCase()), date: order.status === 'Shipped' ? 'Today' : null },
      { label: 'Delivered', completed: order.status.toLowerCase() === 'delivered', date: order.deliveryDate }
    ];
    return steps;
  };

  const statusCounts = {
    all: orders.length,
    pending: orders.filter(o => o.status.toLowerCase() === 'pending').length,
    processing: orders.filter(o => o.status.toLowerCase() === 'processing').length,
    shipped: orders.filter(o => o.status.toLowerCase() === 'shipped').length,
    delivered: orders.filter(o => o.status.toLowerCase() === 'delivered').length,
    cancelled: orders.filter(o => o.status.toLowerCase() === 'cancelled').length,
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4, mt: 4 }}>
      {/* Header */}
      <Fade in={animationTrigger} timeout={800}>
        <Box textAlign="center" mb={4}>
          <Typography variant="h3" component="h1" fontWeight="bold" color="primary" gutterBottom>
            Order Management
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Track and manage all customer orders in one place
          </Typography>
        </Box>
      </Fade>

      {/* Status Tabs */}
      <Slide direction="up" in={animationTrigger} timeout={1000}>
        <StyledCard sx={{ mb: 3 }}>
          <CardContent sx={{ p: 2 }}>
            <Tabs
              value={tabValue}
              onChange={(e, newValue) => {
                setTabValue(newValue);
                const statuses = ['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'];
                setStatusFilter(statuses[newValue]);
              }}
              variant="scrollable"
              scrollButtons="auto"
              sx={{
                '& .MuiTab-root': {
                  textTransform: 'none',
                  fontWeight: 600,
                  minWidth: 'auto',
                  mx: 1,
                  borderRadius: '15px',
                  '&.Mui-selected': {
                    bgcolor: 'rgba(102, 126, 234, 0.1)',
                    color: '#667eea',
                  }
                }
              }}
            >
              <Tab label={<Badge badgeContent={statusCounts.all} color="primary">All Orders</Badge>} />
              <Tab label={<Badge badgeContent={statusCounts.pending} color="secondary">Pending</Badge>} />
              <Tab label={<Badge badgeContent={statusCounts.processing} color="warning">Processing</Badge>} />
              <Tab label={<Badge badgeContent={statusCounts.shipped} color="info">Shipped</Badge>} />
              <Tab label={<Badge badgeContent={statusCounts.delivered} color="success">Delivered</Badge>} />
              <Tab label={<Badge badgeContent={statusCounts.cancelled} color="error">Cancelled</Badge>} />
            </Tabs>
          </CardContent>
        </StyledCard>
      </Slide>

      {/* Search and Filter */}
      <Slide direction="up" in={animationTrigger} timeout={1200}>
        <StyledCard sx={{ mb: 3 }}>
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={8}>
                <TextField
                  fullWidth
                  placeholder="Search orders by ID, customer name, or email..."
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
              <Grid item xs={12} md={4}>
                <Typography variant="body1" color="text.secondary" textAlign="center">
                  Showing {filteredOrders.length} of {orders.length} orders
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </StyledCard>
      </Slide>

      {/* Orders Grid */}
      <Grid container spacing={3}>
        {filteredOrders.map((order, index) => (
          <Grid item xs={12} md={6} lg={4} key={order.id}>
            <Zoom in={animationTrigger} timeout={800 + index * 100}>
              <StyledCard>
                <CardContent>
                  {/* Order Header */}
                  <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                    <Typography variant="h6" fontWeight="bold" color="primary">
                      {order.id}
                    </Typography>
                    <StatusChip
                      label={order.status}
                      status={order.status}
                      icon={getStatusIcon(order.status)}
                    />
                  </Box>

                  {/* Customer Info */}
                  <Box display="flex" alignItems="center" mb={2}>
                    <Avatar sx={{ bgcolor: '#667eea', mr: 2 }}>
                      {order.customerName.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="body1" fontWeight="600">
                        {order.customerName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {order.customerEmail}
                      </Typography>
                    </Box>
                  </Box>

                  {/* Order Details */}
                  <Divider sx={{ my: 2 }} />
                  
                  <Box mb={2}>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Products ({order.products.length} items)
                    </Typography>
                    {order.products.slice(0, 2).map((product, idx) => (
                      <Typography key={idx} variant="body2" sx={{ ml: 1 }}>
                        • {product.name} (Qty: {product.quantity})
                      </Typography>
                    ))}
                    {order.products.length > 2 && (
                      <Typography variant="body2" color="primary" sx={{ ml: 1 }}>
                        +{order.products.length - 2} more items
                      </Typography>
                    )}
                  </Box>

                  {/* Order Info */}
                  <Grid container spacing={1} mb={2}>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary">
                        Order Date
                      </Typography>
                      <Typography variant="body2" fontWeight="600">
                        {new Date(order.orderDate).toLocaleDateString()}
                      </Typography>
                    </Grid>
                    <Grid item xs={6}>
                      <Typography variant="body2" color="text.secondary">
                        Total Amount
                      </Typography>
                      <Typography variant="body1" fontWeight="bold" color="primary">
                        ${order.totalAmount.toLocaleString()}
                      </Typography>
                    </Grid>
                  </Grid>

                  {/* Progress Bar for non-cancelled orders */}
                  {order.status.toLowerCase() !== 'cancelled' && (
                    <Box mb={2}>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Order Progress
                      </Typography>
                      <LinearProgress
                        variant="determinate"
                        value={
                          order.status.toLowerCase() === 'delivered' ? 100 :
                          order.status.toLowerCase() === 'shipped' ? 75 :
                          order.status.toLowerCase() === 'processing' ? 50 : 25
                        }
                        sx={{
                          height: 8,
                          borderRadius: 4,
                          bgcolor: 'rgba(0,0,0,0.1)',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: '#667eea',
                            borderRadius: 4,
                          }
                        }}
                      />
                    </Box>
                  )}

                  {/* Action Button */}
                  <Button
                    fullWidth
                    variant="outlined"
                    onClick={() => handleViewOrder(order)}
                    startIcon={<Visibility />}
                    endIcon={<ArrowForward />}
                    sx={{
                      borderColor: '#667eea',
                      color: '#667eea',
                      borderRadius: '25px',
                      py: 1,
                      '&:hover': {
                        bgcolor: '#667eea',
                        color: 'white',
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    View Details
                  </Button>
                </CardContent>
              </StyledCard>
            </Zoom>
          </Grid>
        ))}
      </Grid>

      {/* Order Details Dialog */}
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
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
        {selectedOrder && (
          <>
            <DialogTitle sx={{ pb: 1 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="h5" fontWeight="bold">
                  Order Details - {selectedOrder.id}
                </Typography>
                <StatusChip
                  label={selectedOrder.status}
                  status={selectedOrder.status}
                  icon={getStatusIcon(selectedOrder.status)}
                />
              </Box>
            </DialogTitle>
            
            <DialogContent>
              <Grid container spacing={3}>
                {/* Customer Information */}
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom color="primary">
                    Customer Information
                  </Typography>
                  <List dense>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: '#667eea' }}>
                          {selectedOrder.customerName.charAt(0)}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={selectedOrder.customerName}
                        secondary="Customer Name"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: '#4caf50' }}>
                          <Email />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={selectedOrder.customerEmail}
                        secondary="Email Address"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: '#ff9800' }}>
                          <Phone />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={selectedOrder.customerPhone}
                        secondary="Phone Number"
                      />
                    </ListItem>
                    <ListItem>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: '#f44336' }}>
                          <LocationOn />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={selectedOrder.shippingAddress}
                        secondary="Shipping Address"
                      />
                    </ListItem>
                  </List>
                </Grid>

                {/* Order Tracking */}
                <Grid item xs={12} md={6}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom color="primary">
                    Order Tracking
                  </Typography>
                  <Stepper orientation="vertical" activeStep={
                    selectedOrder.status.toLowerCase() === 'delivered' ? 3 :
                    selectedOrder.status.toLowerCase() === 'shipped' ? 2 :
                    selectedOrder.status.toLowerCase() === 'processing' ? 1 : 0
                  }>
                    {getOrderSteps(selectedOrder).map((step, index) => (
                      <Step key={step.label}>
                        <StepLabel>
                          <Box>
                            <Typography variant="body1" fontWeight={step.completed ? 'bold' : 'normal'}>
                              {step.label}
                            </Typography>
                            {step.date && (
                              <Typography variant="caption" color="text.secondary">
                                {typeof step.date === 'string' && step.date !== 'Today' 
                                  ? new Date(step.date).toLocaleDateString()
                                  : step.date
                                }
                              </Typography>
                            )}
                          </Box>
                        </StepLabel>
                      </Step>
                    ))}
                  </Stepper>
                  
                  {selectedOrder.trackingNumber && (
                    <Box mt={2} p={2} bgcolor="rgba(102, 126, 234, 0.1)" borderRadius="10px">
                      <Typography variant="body2" color="text.secondary">
                        Tracking Number
                      </Typography>
                      <Typography variant="body1" fontWeight="bold" color="primary">
                        {selectedOrder.trackingNumber}
                      </Typography>
                    </Box>
                  )}
                </Grid>

                {/* Products */}
                <Grid item xs={12}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom color="primary">
                    Ordered Products
                  </Typography>
                  <List>
                    {selectedOrder.products.map((product, index) => (
                      <ListItem key={index} divider>
                        <ListItemText
                          primary={
                            <Box display="flex" justifyContent="space-between" alignItems="center">
                              <Typography variant="body1" fontWeight="600">
                                {product.name}
                              </Typography>
                              <Typography variant="body1" fontWeight="bold">
                                ${(product.price * product.quantity).toLocaleString()}
                              </Typography>
                            </Box>
                          }
                          secondary={`Quantity: ${product.quantity} × $${product.price}`}
                        />
                      </ListItem>
                    ))}
                    <ListItem>
                      <ListItemText
                        primary={
                          <Box display="flex" justifyContent="space-between" alignItems="center">
                            <Typography variant="h6" fontWeight="bold">
                              Total Amount
                            </Typography>
                            <Typography variant="h6" fontWeight="bold" color="primary">
                              ${selectedOrder.totalAmount.toLocaleString()}
                            </Typography>
                          </Box>
                        }
                      />
                    </ListItem>
                  </List>
                </Grid>
              </Grid>
            </DialogContent>
            
            <DialogActions sx={{ p: 3 }}>
              <Button
                onClick={() => setDialogOpen(false)}
                variant="outlined"
                sx={{ borderRadius: '25px', px: 3 }}
              >
                Close
              </Button>
              <Button
                variant="contained"
                startIcon={<Receipt />}
                sx={{
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  borderRadius: '25px',
                  px: 3,
                }}
              >
                Print Invoice
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>

      {/* No Results */}
      {filteredOrders.length === 0 && (
        <Fade in={true} timeout={800}>
          <Box textAlign="center" py={8}>
            <Typography variant="h4" color="text.secondary" gutterBottom>
              No orders found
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

export default Orders;
