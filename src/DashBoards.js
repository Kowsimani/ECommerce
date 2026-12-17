import React, { useState, useEffect } from 'react';
import axios from 'axios';

function DashBoards({ onOrderSuccess }) {
  const [products, setProducts] = useState([]);
  const [customerName, setCustomerName] = useState('');

  useEffect(() => {
    axios.get('http://localhost:5000/api/products')
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleBuy = async (product) => {
    const buyer = customerName.trim() || 'Guest User';
    try {
      await axios.post('http://localhost:5000/api/orders', {
        productName: product.name,
        price: product.price,
        customerName: buyer,
      });
      alert(`Order placed for ${product.name}!`);
      if (onOrderSuccess) onOrderSuccess();
    } catch (err) {
      alert('Failed to place order');
    }
  };

  return (
    <div className="container">
      <h2>User Dashboard - Available Products</h2>
      <input
        type="text"
        placeholder="Enter your name before ordering..."
        value={customerName}
        onChange={(e) => setCustomerName(e.target.value)}
        className="name-input"
      />

      <div className="product-grid">
        {products.length === 0 ? (
          <p>No products added by Admin yet.</p>
        ) : (
          products.map((item) => (
            <div key={item._id} className="product-card">
              <img src={item.image} alt={item.name} />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">₹{item.price}</p>
              <button onClick={() => handleBuy(item)}>Buy Now</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default DashBoards;
