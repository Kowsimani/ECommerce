/*import {useEffect,useState} from "react";
import axios from 'axios'
const OrderTracking=()=>{
    const[orders,setOrders]=useState([]);
    const[search,setSearch]=useState("");
    useEffect(()=>{
        axios.get("http://localhost:5000/")
        .then((res)=>{setOrders(res.data)})
    },[])
    console.log(orders)
    const posting=()=>{
        axios.post("http://localhost:5000/contact",
            {
                "name":"kowsi",
                "class":"CSE"
            }
        )
    }
    const filteredValue=orders.filter((item)=>item.orderId?.toString().includes(search)
    )
    return(
        <>
        <input onChange={(e)=>setSearch(e.target.value)}/>
        
        {
            filteredValue.map((i)=>{
                return(
                    <>
                    
                    <p> {i.orderLocation}</p>
                    </>
                )
            })
        }
        <button onClick={posting}>Click</button>
        </>
    )
}
export default OrderTracking*/

import React from "react";
import "./OrderTracking.css";

const order = {
  orderId: "102",
  orderLocation: "Salem",
  orderStatus: "Shipped", 
  orderPayment: "COD",
  orderPrice: "5000",
  orderName: "Kowsi",
  orderContact: "6380427415",
  orderDate: "07/12/2026",
  orderTime: "09:30:12",
  shippedDate: "10/12/2026",
  shippedTime: "03:21:33",
  deliveredTime: "12:00:00",
  deliveredDate: "15/12/2026",
  shippedLocation: "Chennai",
  transitLocation: "Trichy",
  transitDate: "12/12/2026",
  transitTime: "03:35:07",
  orderProduct: "Watch",
  productImage: "https://th.bing.com/th/id/OIF.j7y664OZu6Ge3HqXaUsJUw?w=206&h=206&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3"
};

function OrderTracking() {
  const trackingSteps = [
    {
      title: "Order Placed",
      location: order.orderLocation,
      date: order.orderDate,
      time: order.orderTime,
      done: true
    },
    {
      title: "Shipped",
      location: order.shippedLocation,
      date: order.shippedDate,
      time: order.shippedTime,
      done: true
    },
    {
      title: "In Transit",
      location: order.transitLocation,
      date: order.transitDate,
      time: order.transitTime,
      done: false
    },
    {
      title: "Delivered",
      location: order.orderLocation,
      date: order.deliveredDate,
      time: order.deliveredTime,
      done: false
    }
  ];

  const details = [
    ["Order ID", order.orderId],
    ["Customer Name", order.orderName],
    ["Contact Number", order.orderContact],
    ["Order Location", order.orderLocation],
    ["Order Date", order.orderDate],
    ["Order Time", order.orderTime],
    ["Shipping Location", order.shippedLocation],
    ["Shipping Date", order.shippedDate],
    ["Shipping Time", order.shippedTime],
    ["Transit Location", order.transitLocation],
    ["Transit Date", order.transitDate],
    ["Transit Time", order.transitTime],
    ["Delivery Date", order.deliveredDate],
    ["Delivery Time", order.deliveredTime],
    ["Product", order.orderProduct],
    ["Payment Method", order.orderPayment],
    ["Order Price", `₹${order.orderPrice}`],
    ["Product Image", order.productImage]
  ];

  return (
    <div className="tracking-page">
      <div className="tracking-header">
        <div>
          <h1>Order Tracking</h1>
          <p>Track and manage your customer orders</p>
        </div>
        <span className="status-badge">
          {order.orderStatus}
        </span>
      </div>

      <div className="order-card">
        <div className="product-section">
          <div className="product-image">
            {order.productImage === "not available"
              ? "⌚"
              : <img src={order.productImage} alt="Product" />}
          </div>

          <div className="product-info">
            <h2>{order.orderProduct}</h2>
            <p>Order ID: #{order.orderId}</p>
            <h3>₹{order.orderPrice}</h3>
          </div>
        </div>

        <div className="tracking-section">
          <h2>Delivery Progress</h2>

          <div className="timeline">
            {trackingSteps.map((step, index) => (
              <div className="timeline-item" key={index}>
                <div className={`timeline-dot ${step.done ? "completed" : ""}`}>
                  {step.done ? "✓" : index + 1}
                </div>

                <div className="timeline-content">
                  <h3>{step.title}</h3>
                  <p>{step.location}</p>
                  <small>
                    {step.date} | {step.time}
                  </small>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="details-section">
          <h2>Order Information</h2>

          <div className="details-grid">
            {details.map(([label, value]) => (
              <div className="detail-item" key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
        </div>

        <div className="customer-section">
          <h2>Customer Information</h2>
          <p><strong>Name:</strong> {order.orderName}</p>
          <p><strong>Contact:</strong> {order.orderContact}</p>
          <p><strong>Payment:</strong> {order.orderPayment}</p>
        </div>
      </div>
    </div>
  );
}

export default OrderTracking;
