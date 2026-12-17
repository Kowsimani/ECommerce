import React from "react";

function Cart({ cart, changeQuantity, removeItem, total, checkout }) {
    return (
        <section className="cart-page">
            <h1>My Shopping Cart 🛒</h1>

            {cart.length === 0 ? (
                <div className="empty">
                    <h2>Your cart is empty!</h2>
                </div>
            ) : (
                <>
                    {cart.map(item => (
                        <div className="cart-item" key={item._id}>
                            <img
                                src={item.image || "https://placehold.co/100"}
                                alt=""
                            />

                            <div className="cart-details">
                                <h3>{item.name}</h3>
                                <p>₹{item.price}</p>

                                <div className="quantity">
                                    <button onClick={() =>
                                        changeQuantity(item._id, -1)
                                    }>-</button>

                                    {item.quantity}

                                    <button
                                        disabled={item.quantity >= item.stock}
                                        onClick={() =>
                                            changeQuantity(item._id, 1)
                                        }
                                    >+</button>
                                </div>
                            </div>

                            <button
                                className="delete-btn"
                                onClick={() => removeItem(item._id)}
                            >
                                Remove
                            </button>
                        </div>
                    ))}

                    <h2 className="cart-total">Total: ₹{total}</h2>

                    <button className="checkout-btn" onClick={checkout}>
                        Proceed to Checkout →
                    </button>
                </>
            )}
        </section>
    );
}

export default Cart;