import React, { useState, useEffect } from 'react';
import axios from 'axios';
function AdminPage() {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const[image,setImage] = useState('');
   const response = await axios.post(
  "http://localhost:5000/api/admin/login",
  {
    email: email,
    password: password
  }
);
  const [description, setDescription] = useState('');
  const [orders, setOrders] = useState([]);

  // Fetch orders so Admin can update tracking status
  const fetchOrders = async () => {
    const res = await axios.get('http://localhost:5000/api/orders');
    setOrders(res.data);
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // Add Product Handler
  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/products', {
        name,
        price,
        image,
        description,
      });
      alert('Product Added Successfully!');
      setName('');
      setPrice('');
      setImage('');
      setDescription('');
    } catch (err) {
      alert('Error adding product');
    }
  };

  // Update Order Tracking Status
  const handleStatusChange = async (orderId, newStatus) => {
    await axios.put(`http://localhost:5000/api/orders/${orderId}`, {
      status: newStatus,
    });
    fetchOrders();
  };

  return (
    <div className="container">
      <h2>Admin Dashboard - Add Product</h2>
      <form onSubmit={handleAddProduct} className="form-box">
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price (₹)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <button type="submit">Add Product</button>
      </form>

      <h2>Manage Order Tracking</h2>
      <div className="order-list">
        {orders.map((order) => (
          <div key={order._id} className="order-card">
            <p><strong>Product:</strong> {order.productName} (₹{order.price})</p>
            <p><strong>Customer:</strong> {order.customerName}</p>
            <p><strong>Current Status:</strong> {order.status}</p>
            <select
              value={order.status}
              onChange={(e) => handleStatusChange(order._id, e.target.value)}
            >
              <option value="Order Placed">Order Placed</option>
              <option value="Packed">Packed</option>
              <option value="Shipped">Shipped</option>
              <option value="Out for Delivery">Out for Delivery</option>
              <option value="Delivered">Delivered</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AdminPage;


/*import React, { useState } from "react";
import axios from "axios";

import './AdminPage.css'
function AdminPage({ loadProducts, setPage }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const[image,setImage] = useState("");
  const[product,setProduct]=useState("")

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/add", {
        name,
        price: Number(price),
        image,
      });
      setName("");
      setPrice("");
      setImage("");
      loadProducts();
      alert("Product Added!");
      setPage("store");
    } catch (err) {
      alert("Error adding product. Make sure backend server is running!");
    }
  };

  return (
    <div className="admin-box">
      <h2>Admin: Add Product</h2>
      <form onSubmit={handleSubmit} className="admin-form">
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Price (₹)"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Image URL (https://...)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          required
        />
        <button type="submit">Add Product</button>
      </form>
    </div>
  );
}

export default AdminPage;*/


