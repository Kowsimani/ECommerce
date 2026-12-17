import React, { useState } from "react";

function Tracking({ trackOrder, order }) {
    const [id, setId] = useState("");

    const steps = [
        "Order Placed",
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered"
    ];

    const current = order ? steps.indexOf(order.status) : -1;

    return (
        <section className="tracking-page">
            <div className="tracking-header">
                <span>📦</span>
                <h1>Track Your Order</h1>
                <p>Stay updated on your delivery journey.</p>
            </div>

            <form
                className="track-form"
                onSubmit={e => {
                    e.preventDefault();
                    trackOrder(id);
                }}
            >
                <input
                    placeholder="Enter your Order ID"
                    value={id}
                    onChange={e => setId(e.target.value)}
                    required
                />

                <button type="submit">Track Now</button>
            </form>

            {order && (
                <div className="tracking-card">
                    <h2>Order Details</h2>
                    <p><b>Order ID:</b> {order._id}</p>
                    <p><b>Total Amount:</b> ₹{order.totalAmount}</p>
                    <p><b>Current Status:</b> {order.status}</p>

                    {order.status === "Cancelled" ? (
                        <h3 className="cancelled">Order Cancelled</h3>
                    ) : (
                        <div className="timeline">
                            {steps.map((step, index) => (
                                <div
                                    key={step}
                                    className={`timeline-step ${
                                        index <= current ? "done" : ""
                                    }`}
                                >
                                    <div className="timeline-dot">
                                        {index <= current ? "✓" : ""}
                                    </div>
                                    <div>
                                        <h3>{step}</h3>
                                        <small>
                                            {index <= current
                                                ? "Completed"
                                                : "Pending"}
                                        </small>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    <h3>Ordered Products</h3>

                    {order.products.map((p, index) => (
                        <div className="tracking-product" key={index}>
                            <img
                                src={p.image || "https://placehold.co/60"}
                                alt=""
                            />
                            <span>{p.name} × {p.quantity}</span>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Tracking;