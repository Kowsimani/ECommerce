import React, { useState, useEffect } from 'react';
import axios from 'axios';

function OrderTrackings() {
  const [orders, setOrders] = useState([]);

  const steps = ['Order Placed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];

  useEffect(() => {
    axios.get('http://localhost:5000/api/orders')
      .then((res) => setOrders(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="container">
      <h2>Order Tracking</h2>
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map((order) => {
          const currentStepIndex = steps.indexOf(order.status);
          return (
            <div key={order._id} className="tracking-card">
              <div className="tracking-header">
                <h3>{order.productName} - ₹{order.price}</h3>
                <span>Order ID: {order._id.slice(-6).toUpperCase()}</span>
              </div>
              <p><strong>Customer:</strong> {order.customerName}</p>
              <p><strong>Status:</strong> <span className="badge">{order.status}</span></p>

              {/* Progress Steps */}
              <div className="progress-bar">
                {steps.map((step, index) => (
                  <div
                    key={step}
                    className={`step ${index <= currentStepIndex ? 'active' : ''}`}
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

export default OrderTrackings;
