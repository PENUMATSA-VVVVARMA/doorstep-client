import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ServerData = () => {
  const [products, setProducts] = useState([]);
  const [serverMessage, setServerMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const SERVER_URL = 'http://localhost:5000';

  useEffect(() => {
    fetchServerData();
  }, []);

  const fetchServerData = async () => {
    try {
      setLoading(true);
      
      const messageResponse = await axios.get(`${SERVER_URL}/`);
      setServerMessage(messageResponse.data["Welcome to the Doorstep API"]);
      
      const productsResponse = await axios.get(`${SERVER_URL}/productlist`);
      setProducts(productsResponse.data);
      
      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to connect to server. Make sure the server is running on port 5000.');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: '20px', textAlign: 'center' }}>
        <h2>Loading server data...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '20px' }}>
        <div style={{ backgroundColor: '#ffebee', padding: '16px', borderRadius: '4px', color: '#c62828' }}>
          {error}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      {/* Server Message */}
      <div style={{ backgroundColor: '#f5f5f5', padding: '20px', marginBottom: '20px', borderRadius: '8px' }}>
        <h1 style={{ color: '#000509ff' }}> DoorStep Server</h1>
        <h3>{serverMessage}</h3>
      </div>

      {/* Products from Server */}
      <h2>Products from Server</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {products.map((product) => (
          <div 
            key={product.id}
            style={{ 
              border: '1px solid #ddd', 
              borderRadius: '8px', 
              padding: '16px',
              backgroundColor: 'white',
              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}
          >
            <h3>{product.name}</h3>
            <p style={{ color: '#666' }}>{product.description}</p>
            <h4 style={{ color: '#1976d2' }}>${product.price}</h4>
            <p><strong>Category:</strong> {product.category}</p>
            <p style={{ color: product.inStock ? 'green' : 'red' }}>
              {product.inStock ? ' In Stock' : ' Out of Stock'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ServerData;
