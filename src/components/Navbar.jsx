
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const [search, setSearch] = useState("");
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const navigate = useNavigate();
  const { cart } = useCart();

  // Cart count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Login status
  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  // Registered user
  const storedUser = JSON.parse(
    localStorage.getItem("user")
  );

  // Search
  const handleSearch = (e) => {
    e.preventDefault();

    if (search.trim()) {
      navigate(
        `/products?search=${encodeURIComponent(search)}`
      );
    } else {
      navigate("/products");
    }
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    setUserMenuOpen(false);
    navigate("/login");
  };

  return (
    <nav className="navbar">

      <div className="nav-container">

        {/* ================= LOGO ================= */}

        <Link to="/" className="logo">
          <span className="logo-icon">S</span>
          <span className="logo-text">ShopEase</span>
        </Link>


        {/* ================= SEARCH ================= */}

        <form
          className="search-box"
          onSubmit={handleSearch}
        >
          <span className="search-icon">
            🔍
          </span>

          <input
            type="text"
            placeholder="Search for products, brands and more..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          {search && (
            <button
              type="button"
              className="clear-search"
              onClick={() => setSearch("")}
            >
              ×
            </button>
          )}

          <button
            type="submit"
            className="search-btn"
          >
            Search
          </button>
        </form>


        {/* ================= NAV LINKS ================= */}

        <div className="nav-links">

          {/* Home */}
          <Link
            to="/"
            className="nav-item"
          >
            <span className="nav-icon">⌂</span>
            Home
          </Link>


          {/* Products */}
          <Link
            to="/products"
            className="nav-item"
          >
            <span className="nav-icon">▦</span>
            Products
          </Link>


          {/* ================= USER ================= */}

          {isLoggedIn ? (

            <div className="user-wrapper">

              <button
                type="button"
                className="user-info"
                onClick={() =>
                  setUserMenuOpen(!userMenuOpen)
                }
              >

                <span className="user-avatar">
                  {storedUser?.name
                    ? storedUser.name
                        .charAt(0)
                        .toUpperCase()
                    : "U"}
                </span>

                <span className="user-name">
                  {storedUser?.name || "User"}
                </span>

                <span className="dropdown-arrow">
                  {userMenuOpen ? "▴" : "▾"}
                </span>

              </button>


              {/* User Dropdown */}

              {userMenuOpen && (
                <div className="user-menu">

                  <div className="menu-user">

                    <div className="menu-avatar">
                      {storedUser?.name
                        ? storedUser.name
                            .charAt(0)
                            .toUpperCase()
                        : "U"}
                    </div>

                    <div className="menu-user-info">

                      <strong>
                        {storedUser?.name || "User"}
                      </strong>

                      <small>
                        {storedUser?.email || ""}
                      </small>

                    </div>

                  </div>


                  <div className="menu-divider"></div>


                  <button
                    className="logout-btn"
                    onClick={handleLogout}
                  >
                    <span>↪</span>
                    Logout
                  </button>

                </div>
              )}

            </div>

          ) : (

            /* Login */
            <Link
              to="/login"
              className="login-btn"
            >
              Login
            </Link>

          )}


          {/* ================= CART ================= */}

          <Link
            to="/cart"
            className="cart-link"
          >

            <span className="cart-icon">
              🛒
            </span>

            <span className="cart-text">
              Cart
            </span>

            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount}
              </span>
            )}

          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;
