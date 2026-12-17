import React, { useState } from "react";

function Homes({ products, addToCart }) {
    const [search, setSearch] = useState("");

    const filtered = products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        (p.category || "").toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <section className="hero">
                <div>
                    <span className="hero-label">WELCOME TO MINISTORE</span>
                    <h1>Shopping Made<br />
                        <span>Simple & Beautiful.</span>
                    </h1>
                    <p>Discover your favourite products at amazing prices.</p>
                    <button onClick={() =>
                        document.getElementById("products")
                            ?.scrollIntoView({ behavior: "smooth" })
                    }>
                        Explore Products →
                    </button>
                </div>
                <div className="hero-image">🛍️</div>
            </section>

            <section className="products-section" id="products">
                <h2>Our Products</h2>
                <p>Find something you love.</p>

                <input
                    className="search-box"
                    placeholder="Search products..."
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />

                <div className="product-grid">
                    {filtered.map(product => (
                        <div className="product-card" key={product._id}>
                            <img
                                src={product.image || "https://placehold.co/400x300?text=Product"}
                                alt={product.name}
                            />

                            <div className="product-info">
                                <small>{product.category}</small>
                                <h3>{product.name}</h3>
                                <p>{product.description}</p>
                                <h2>₹{product.price}</h2>
                                <small>
                                    Stock: {product.stock}
                                </small>

                                <button
                                    disabled={product.stock <= 0}
                                    onClick={() => addToCart(product)}
                                >
                                    {product.stock > 0
                                        ? "Add to Cart"
                                        : "Out of Stock"}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {filtered.length === 0 && (
                    <p className="empty">No products available.</p>
                )}
            </section>
        </>
    );
}

export default Homes;