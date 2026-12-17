import React, { useState } from "react";

function Checkout({ total, placeOrder }) {
    const [customer, setCustomer] = useState({
        customerName: "",
        email: "",
        phone: "",
        address: ""
    });

    const submit = e => {
        e.preventDefault();
        placeOrder(customer);
    };

    return (
        <section className="form-page">
            <form className="form-card" onSubmit={submit}>
                <h2>Checkout</h2>
                <p>Complete your delivery details.</p>

                <h3 className="checkout-total">Total: ₹{total}</h3>

                <input
                    placeholder="Full Name"
                    required
                    value={customer.customerName}
                    onChange={e => setCustomer({
                        ...customer,
                        customerName: e.target.value
                    })}
                />

                <input
                    type="email"
                    placeholder="Email Address"
                    value={customer.email}
                    onChange={e => setCustomer({
                        ...customer,
                        email: e.target.value
                    })}
                />

                <input
                    type="tel"
                    placeholder="Phone Number"
                    value={customer.phone}
                    onChange={e => setCustomer({
                        ...customer,
                        phone: e.target.value
                    })}
                />

                <textarea
                    placeholder="Full Delivery Address"
                    required
                    value={customer.address}
                    onChange={e => setCustomer({
                        ...customer,
                        address: e.target.value
                    })}
                />

                <button type="submit" disabled={total <= 0}>
                    Confirm Order
                </button>
            </form>
        </section>
    );
}

export default Checkout;