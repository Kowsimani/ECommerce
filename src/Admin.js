import React, { useState } from "react";

const emptyForm = {
    name: "",
    description: "",
    category: "",
    price: "",
    image: "",
    stock: 10
};

function Admin({
    products,
    orders,
    saveProduct,
    editProduct,
    deleteProduct,
    updateStatus
}) {
    const [form, setForm] = useState(emptyForm);
    const [editingId, setEditingId] = useState(null);

    const handleEdit = product => {
        setForm({
            name: product.name,
            description: product.description || "",
            category: product.category || "",
            price: product.price,
            image: product.image || "",
            stock: product.stock
        });

        setEditingId(product._id);
        window.scrollTo(0, 0);
    };

    const submit = async e => {
        e.preventDefault();

        const success = await saveProduct(
            { ...form, price: Number(form.price), stock: Number(form.stock) },
            editingId
        );

        if (success) {
            setForm(emptyForm);
            setEditingId(null);
        }
    };

    return (
        <section className="admin-page">
            <div className="admin-title">
                <div>
                    <h1>Admin Dashboard</h1>
                    <p>Welcome back! Manage your online store.</p>
                </div>
                <span className="admin-badge">ADMIN PANEL</span>
            </div>

            <div className="stats">
                <div className="stat-card">
                    <span>📦</span>
                    <h2>{products.length}</h2>
                    <p>Total Products</p>
                </div>

                <div className="stat-card">
                    <span>🛒</span>
                    <h2>{orders.length}</h2>
                    <p>Total Orders</p>
                </div>

                <div className="stat-card">
                    <span>💰</span>
                    <h2>₹{orders.reduce((sum, o) =>
                        sum + (o.totalAmount || 0), 0
                    )}</h2>
                    <p>Order Value</p>
                </div>
            </div>

            <form className="admin-form" onSubmit={submit}>
                <h2>{editingId ? "✏️ Edit Product" : "➕ Add New Product"}</h2>

                <div className="form-grid">
                    <input
                        placeholder="Product Name"
                        required
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                    />

                    <input
                        placeholder="Category"
                        value={form.category}
                        onChange={e => setForm({ ...form, category: e.target.value })}
                    />

                    <input
                        type="number"
                        placeholder="Price"
                        min="0.01"
                        step="0.01"
                        required
                        value={form.price}
                        onChange={e => setForm({ ...form, price: e.target.value })}
                    />

                    <input
                        type="number"
                        placeholder="Stock"
                        min="0"
                        required
                        value={form.stock}
                        onChange={e => setForm({ ...form, stock: e.target.value })}
                    />

                    <input
                        placeholder="Image URL"
                        value={form.image}
                        onChange={e => setForm({ ...form, image: e.target.value })}
                    />
                </div>

                <textarea
                    placeholder="Product Description"
                    value={form.description}
                    onChange={e => setForm({ ...form, description: e.target.value })}
                />

                <div className="form-actions">
                    <button type="submit">
                        {editingId ? "Update Product" : "Add Product"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => {
                                setForm(emptyForm);
                                setEditingId(null);
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            <h2 className="section-heading">Manage Products</h2>

            <div className="table-box">
                <table>
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {products.map(p => (
                            <tr key={p._id}>
                                <td>
                                    <div className="product-cell">
                                        <img
                                            src={p.image || "https://placehold.co/60"}
                                            alt=""
                                        />
                                        {p.name}
                                    </div>
                                </td>
                                <td>{p.category}</td>
                                <td>₹{p.price}</td>
                                <td>{p.stock}</td>
                                <td>
                                    <button
                                        className="edit-btn"
                                        onClick={() => handleEdit(p)}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="delete-btn"
                                        onClick={() => deleteProduct(p._id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <h2 className="section-heading">Customer Orders</h2>

            <div className="table-box">
                <table>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>Customer</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orders.map(order => (
                            <tr key={order._id}>
                                <td>{order._id.slice(-8)}</td>
                                <td>{order.customerName}</td>
                                <td>
                                    {order.products.map(p =>
                                        `${p.name} × ${p.quantity}`
                                    ).join(", ")}
                                </td>
                                <td>₹{order.totalAmount}</td>
                                <td>
                                    <select
                                        value={order.status}
                                        onChange={e =>
                                            updateStatus(order._id, e.target.value)
                                        }
                                    >
                                        {[
                                            "Order Placed",
                                            "Processing",
                                            "Shipped",
                                            "Out for Delivery",
                                            "Delivered",
                                            "Cancelled"
                                        ].map(s => (
                                            <option key={s} value={s}>{s}</option>
                                        ))}
                                    </select>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
}

export default Admin;