//import React from 'react';
//import DataSharing from './DataSharing';
//import AdminPage from './AdminPage'
//import Store from "./Store";
//import Register from './Register';
//import MangoData from './MongoData'
//import axios from 'axios';
//import OrderTracking from './OrderTracking';
//import Task from '/Task';
//import Parent from '/Parent'
//import FormControl from '@mui/material/FormControl'; 
//import TextField from '@mui/material/TextField';
//import Paper from '@mui/material/Paper';
//import Button from '@mui/material/Button';
//import Box from '@mui/material/Box'
//import Typography from '@mui/material/Typography';

//function App() { 
//return (
 //<div>
  //<DataSharing/>
  
 // </div>
//);
//}

//export default App;
//import Parent from "./Parent";
//import "./App.css"
//import Box from '@mui/material/Box';


  


//function App() {
  //const student = {
   // name: "Arun",
   // department: "MERN Stack"
 // };

 // return <Parent student={student} />;

//}

//export default App;
//import EmployeePage from "./EmployeePage";
//import "./App.css"
//import Badge from "./Badge";
//import MailIcon from"./MailIcon";
//import IconButton from "./IconButton"
//function App() { 
  //const employee = {
    //name: "Priya",
    //////role: "Frontend Developer",
    //salary: 30000,
    //skills: ["React", "JavaScript", "CSS"]
 // };
  
  


  
  //return <EmployeePage employee={employee} />;


//export default App;  
/*import UserList from "./UserList";



function App() {
  return (
    <div>
      <h1>User Directory</h1>
      <UserList />
    </div>
  );
}

export default App;*/
/*import { useEffect, useState } from "react";
import axios from "axios";
import Dashboard from "./Dashboard";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((response) => {
        setProducts(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <Dashboard products={products} loading={loading} />
  );
}*/
/*import Rating from '@mui/material/Rating';
import Stack from '@mui/material/Stack';

function App() {
  return (
    <Stack spacing={1}>
      <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
      <Rating name="half-rating-read" defaultValue={2.5} precision={0.5} readOnly />
    </Stack>
  );
}*/
/*import {useState,useEffect} from "react"
import axios from "axios"
import StudentList from "./StudentList"
function App() {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [inputName, setInputName] = useState("")
  const [inputUsername, setInputUsername] = useState("")
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setStudents(response.data);
        setLoading(false); 
      })
  }, [])
  const handleAddStudent = (e) => {
    e.preventDefault()
    if (inputName === "" || inputUsername === "") {
      alert("Both fields are required!");
      return
    }
    const newStudent = {
      id: Date.now(),
      name: inputName,
      username: inputUsername,
      email: "newuser@example.com",
      address: { city: "New City" },
    }
    setStudents([newStudent, ...students])
    setInputName("")
    setInputUsername("")
  }

  return (
    <div style={{ padding:"20px", background:"pink",fontFamily:"sans-serif" }}>
      <h1 style={{color:"orange"}}>User Directory</h1>
      <form onSubmit={handleAddStudent} style={{ marginBottom: "20px" }}>
        <h3>Add New Student</h3>
        <input 
          type="text" 
          value={inputName} 
          onChange={(e) => setInputName(e.target.value)} 
        />
        <input 
          type="text" 
          value={inputUsername} 
          onChange={(e) => setInputUsername(e.target.value)} 
          style={{marginLeft:"10px"}}
        />
        <button type="submit" style={{marginLeft:"10px",color:"blue"}}>Add</button>
      </form>
      {loading ? <p>Loading users...</p> : <StudentList students={students} />}
    </div>
  )
}*/

//export default App;
/*import React, { useState } from 'react';
import AdminPage from './AdminPage';
import DashBoards from './DashBoards';
import OrderTrackings from './OrderTrackings';
import './AdminPage';

function App() {
  const [page, setPage] = useState('user');

  return (
    <div>
      <nav className="navbar">
        <h1>Mini E-Commerce</h1>
        <div className="nav-buttons">
          <button onClick={() => setPage('user')}>User Dashboard</button>
          <button onClick={() => setPage('tracking')}>Order Tracking</button>
          <button onClick={() => setPage('admin')}>Admin Dashboard</button>
        </div>
      </nav>

      {page === 'user' && <DashBoards onOrderSuccess={() => setPage('tracking')} />}
      {page === 'tracking' && <OrderTrackings />}
      {page === 'admin' && <AdminPage />}
    </div>
  );
}

export default App;*/




/*import React, { useState, useEffect } from "react";
import axios from "axios";
import Admin from "./AdminPage";
import Store from "./Store";
import "./AdminPage";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState(0);
  const [page, setPage] = useState("store");

  const loadProducts = async () => {
    const res = await axios.get("http://localhost:5000/products");
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  return (
    <div className="container">
      <nav className="navbar">
        <h1>Mini Store</h1>
        <div className="nav-links">
          <button
            className={page === "store" ? "active" : ""}
            onClick={() => setPage("store")}
          >
            Store
          </button>
          <button
            className={page === "admin" ? "active" : ""}
            onClick={() => setPage("admin")}
          >
            Admin
          </button>
          <span className="cart">Cart: {cart}</span>
        </div>
      </nav>

      {page === "admin" ? (
        <Admin loadProducts={loadProducts} />
      ) : (
        <Store products={products} addToCart={() => setCart(cart + 1)} />
      )}
    </div>
  );
}

export default App;*/


import React, { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "./Navbar";
import Homes from "./Homes";
import Admin from "./Admin";
import Cart from "./Cart";
import Checkout from "./Checkout";
import Tracking from "./Tracking";

const API = "http://localhost:5000/api";

function App() {
    const [page, setPage] = useState("homes");
    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);
    const [orders, setOrders] = useState([]);
    const [token, setToken] = useState("");
    const [order, setOrder] = useState(null);
    const [message, setMessage] = useState("");

    const [login, setLogin] = useState({
        email: "",
        password: ""
    });

    const auth = {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };

    const loadProducts = async () => {
        try {
            const res = await axios.get(`${API}/products`);
            setProducts(res.data);
        } catch {
            setMessage("Cannot connect to backend.");
        }
    };

    const loadOrders = async (accessToken = token) => {
        try {
            const res = await axios.get(`${API}/orders`, {
                headers: {
                    Authorization: `Bearer ${accessToken}`
                }
            });
            setOrders(res.data);
        } catch {
            setMessage("Unable to load orders.");
        }
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const adminLogin = async e => {
        e.preventDefault();

        try {
            const res = await axios.post(
                `${API}/admin/login`,
                login
            );

            setToken(res.data.token);
            await loadOrders(res.data.token);
            setPage("admin");
            setMessage("Admin login successful!");
        } catch {
            setMessage("Invalid admin credentials.");
        }
    };

    const saveProduct = async (data, id) => {
        try {
            if (id) {
                await axios.put(`${API}/products/${id}`, data, auth);
            } else {
                await axios.post(`${API}/products`, data, auth);
            }

            await loadProducts();
            setMessage(id ? "Product updated!" : "Product added!");
            return true;
        } catch (error) {
            setMessage(error.response?.data?.message || "Save failed.");
            return false;
        }
    };

    const deleteProduct = async id => {
        if (!window.confirm("Delete this product?")) return;

        try {
            await axios.delete(`${API}/products/${id}`, auth);
            await loadProducts();
            setMessage("Product deleted!");
        } catch {
            setMessage("Delete failed.");
        }
    };

    const updateStatus = async (id, status) => {
        try {
            await axios.put(
                `${API}/orders/${id}`,
                { status },
                auth
            );

            await loadOrders();
            setMessage("Order status updated!");
        } catch {
            setMessage("Status update failed.");
        }
    };

    const addToCart = product => {
        if (product.stock < 1) {
            setMessage("Out of stock.");
            return;
        }

        setCart(prev => {
            const existing = prev.find(p => p._id === product._id);

            if (existing) {
                if (existing.quantity >= product.stock) {
                    return prev;
                }

                return prev.map(p =>
                    p._id === product._id
                        ? { ...p, quantity: p.quantity + 1 }
                        : p
                );
            }

            return [...prev, { ...product, quantity: 1 }];
        });

        setMessage("Added to cart!");
    };

    const changeQuantity = (id, amount) => {
        setCart(prev => prev.map(p =>
            p._id === id
                ? {
                    ...p,
                    quantity: Math.max(
                        1,
                        Math.min(p.stock, p.quantity + amount)
                    )
                }
                : p
        ));
    };

    const removeItem = id => {
        setCart(prev => prev.filter(p => p._id !== id));
    };

    const total = cart.reduce(
        (sum, p) => sum + p.price * p.quantity,
        0
    );

    const placeOrder = async customer => {
        try {
            const res = await axios.post(`${API}/orders`, {
                ...customer,
                products: cart.map(p => ({
                    productId: p._id,
                    quantity: p.quantity
                }))
            });

            setCart([]);
            setOrder(res.data);
            setMessage("Order placed successfully!");
            await loadProducts();
            setPage("tracking");
        } catch (error) {
            setMessage(
                error.response?.data?.message || "Order failed."
            );
        }
    };

    const trackOrder = async id => {
        try {
            const res = await axios.get(
                `${API}/orders/track/${encodeURIComponent(id.trim())}`
            );
            setOrder(res.data);
            setMessage("");
        } catch {
            setOrder(null);
            setMessage("Order not found. Check your Order ID.");
        }
    };

    const logout = () => {
        setToken("");
        setOrders([]);
        setPage("homes");
    };

    return (
        <div className="app">
            <Navbar
                page={page}
                setPage={setPage}
                cartCount={cart.reduce((s, p) => s + p.quantity, 0)}
                isAdmin={!!token}
                logout={logout}
            />

            {message && (
                <div className="alert">
                    {message}
                    <button onClick={() => setMessage("")}>×</button>
                </div>
            )}

            {page === "home" && (
                <Homes
                    products={products}
                    addToCart={addToCart}
                />
            )}

            {page === "login" && (
                <section className="form-page">
                    <form className="form-card" onSubmit={adminLogin}>
                        <h2>Admin Login</h2>
                        <p>Sign in to manage MiniStore.</p>

                        <input
                            type="email"
                            placeholder="Email"
                            required
                            value={login.email}
                            onChange={e =>
                                setLogin({ ...login, email: e.target.value })
                            }
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            required
                            value={login.password}
                            onChange={e =>
                                setLogin({ ...login, password: e.target.value })
                            }
                        />

                        <button type="submit">Login</button>
                    </form>
                </section>
            )}

            {page === "admin" && token && (
                <Admin
                    products={products}
                    orders={orders}
                    saveProduct={saveProduct}
                    deleteProduct={deleteProduct}
                    updateStatus={updateStatus}
                />
            )}

            {page === "cart" && (
                <Cart
                    cart={cart}
                    changeQuantity={changeQuantity}
                    removeItem={removeItem}
                    total={total}
                    checkout={() => setPage("checkout")}
                />
            )}

            {page === "checkout" && (
                <Checkout
                    total={total}
                    placeOrder={placeOrder}
                />
            )}

            {page === "tracking" && (
                <Tracking
                    trackOrder={trackOrder}
                    order={order}
                />
            )}

            <footer className="footer">
                <h2>MiniStore.</h2>
                <p>Shop More. Live Better.</p>
                <p>© 2026 MiniStore. All Rights Reserved.</p>
            </footer>
        </div>
    );
}

export default App;
