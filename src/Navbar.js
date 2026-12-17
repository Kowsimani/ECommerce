import React from "react";

function Navbar({ page, setPage, cartCount, isAdmin, logout }) {
    return (
        <nav className="navbar">
            <h2 className="logo" onClick={() => setPage("home")}>
                Mini<span>Store.</span>
            </h2>

            <div className="nav-links">
                <button onClick={() => setPage("home")}>Home</button>
                <button onClick={() => setPage("cart")}>
                    Cart 🛒 ({cartCount})
                </button>
                <button onClick={() => setPage("tracking")}>
                    Track Order
                </button>

                {isAdmin ? (
                    <>
                        <button onClick={() => setPage("admin")}>
                            Dashboard
                        </button>
                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <button onClick={() => setPage("login")}>
                        Admin
                    </button>
                )}
            </div>
        </nav>
    );
}

export default Navbar;