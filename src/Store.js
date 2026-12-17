import React from "react";

function Store({ products, addToCart }) {
  return (
    <div className="product-grid">
      {products.length === 0 ? (
        <p className="empty-text">No products available. Go to Admin to add one!</p>
      ) : (
        products.map((item) => (
          <div key={item._id} className="product-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p className="price">₹{item.price}</p>
            <button onClick={() => addToCart()}>Add to Cart</button>
          </div>
        ))
      )}
    </div>
  );
}

export default Store;
