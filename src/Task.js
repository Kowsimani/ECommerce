// import {React,useState} from 'react'
// import './Task.css';

// function Task() {
//   const [theme, setTheme] = useState("light"); 
//   const [num, setNum] = useState("0");
//   const[change,setChange]=useState("");

//   const Theme = () => {
//     setTheme(theme === "light" ? "dark" : "light");
//   };  

//    const generate = () => {
//     setNum(Math.random()+ 10);
//   };
//   /*const Change=()=>{
//      setChange({
//       ...change,
//       [change.target=value]event,
//  }  
// )
//          }*/
 
//   return (
    
//     <div className={theme}>
//       <div className="name">
//         <h2>Theme Changer</h2>
//         <button onClick={Theme}>
//           Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
//         </button>
//       </div> 
//     <div className="box">
//       <h2>Random Number Generator</h2l>
//       <div className="number">{num}</div>
//       <button onClick={generate}>Generate</button>
//     </div>
//     </div>
//    );
// }
// export default Task 




{employee?.skills && <EmployeeSkills skills={employee.skills} />}
<button onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
{show && <p><b>City:</b> {address?.city}</p>}
import React, { useState, useEffect } from "react";
import axios from "axios";
import Admin from "./Admin";
import Store from "./Store";
import "./App.css";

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

export default App;
