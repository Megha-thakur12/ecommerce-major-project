
import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      {/* ================= HERO ================= */}
      <section className="hero">

        <div className="hero-content">

          <span className="hero-badge">
            ✨ YOUR EVERYDAY SHOPPING DESTINATION
          </span>

          <h1>
            Everything You Need,
            <br />
            <span>All in One Place.</span>
          </h1>

          <p>
            Discover trending products, amazing deals and
            everything you love — all at great prices.
          </p>

          <div className="hero-buttons">

            <button
              className="shop-btn"
              onClick={() => navigate("/products")}
            >
              Shop Now →
            </button>

            <button
              className="explore-btn"
              onClick={() => navigate("/products")}
            >
              Explore Products
            </button>

          </div>

          <div className="hero-trust">

            <div>
              <strong>10K+</strong>
              <span>Products</span>
            </div>

            <div>
              <strong>5K+</strong>
              <span>Happy Customers</span>
            </div>

            <div>
              <strong>4.8★</strong>
              <span>Customer Rating</span>
            </div>

          </div>

        </div>

        {/* Decorative shopping card */}
        <div className="hero-decoration">

          <div className="floating-card card-one">
            📱
            <div>
              <strong>Latest Gadgets</strong>
              <small>Explore now</small>
            </div>
          </div>

          <div className="floating-card card-two">
            👟
            <div>
              <strong>Trending Fashion</strong>
              <small>Shop styles</small>
            </div>
          </div>

          <div className="hero-circle">
            🛍️
          </div>

        </div>

      </section>


      {/* ================= CATEGORIES ================= */}
      <section className="section categories-section">

        <div className="section-heading">
          <div>
            <span>EXPLORE</span>
            <h2>Shop by Category</h2>
          </div>

          <button
            className="view-all"
            onClick={() => navigate("/products")}
          >
            View All →
          </button>
        </div>

        <div className="category-grid">

          <div
            className="category-card electronics"
            onClick={() =>
              navigate("/products?category=electronics")
            }
          >
            <div className="category-icon">
              📱
            </div>

            <div>
              <h3>Electronics</h3>
              <p>Latest gadgets</p>
            </div>

            <span className="category-arrow">
              →
            </span>
          </div>


          <div
            className="category-card fashion"
            onClick={() =>
              navigate("/products?category=fashion")
            }
          >
            <div className="category-icon">
              👕
            </div>

            <div>
              <h3>Fashion</h3>
              <p>Trending styles</p>
            </div>

            <span className="category-arrow">
              →
            </span>
          </div>


          <div
            className="category-card home-category"
            onClick={() =>
              navigate("/products?category=home")
            }
          >
            <div className="category-icon">
              🏠
            </div>

            <div>
              <h3>Home & Living</h3>
              <p>Make your home better</p>
            </div>

            <span className="category-arrow">
              →
            </span>
          </div>


          <div
            className="category-card beauty"
            onClick={() =>
              navigate("/products?category=beauty")
            }
          >
            <div className="category-icon">
              💄
            </div>

            <div>
              <h3>Beauty</h3>
              <p>Beauty & care</p>
            </div>

            <span className="category-arrow">
              →
            </span>
          </div>

        </div>

      </section>


      {/* ================= FEATURES ================= */}
      <section className="features-section">

        <div className="section-heading center-heading">
          <span>WHY SHOPEASE?</span>
          <h2>Shopping Made Better</h2>
          <p>
            Everything you need for a simple and enjoyable
            shopping experience.
          </p>
        </div>


        <div className="features">

          <div className="feature">
            <div className="feature-icon">
              🚚
            </div>

            <h3>Fast Delivery</h3>

            <p>
              Quick and reliable delivery right to your doorstep.
            </p>
          </div>


          <div className="feature">
            <div className="feature-icon">
              🔒
            </div>

            <h3>Secure Payment</h3>

            <p>
              Your payments are protected with secure checkout.
            </p>
          </div>


          <div className="feature">
            <div className="feature-icon">
              ↩️
            </div>

            <h3>Easy Returns</h3>

            <p>
              Hassle-free returns whenever you need them.
            </p>
          </div>


          <div className="feature">
            <div className="feature-icon">
              💬
            </div>

            <h3>24/7 Support</h3>

            <p>
              We're always here whenever you need help.
            </p>
          </div>

        </div>

      </section>


      {/* ================= CTA ================= */}
      <section className="cta">

        <div>
          <span>READY TO SHOP?</span>

          <h2>
            Find Something You'll Love.
          </h2>

          <p>
            Browse our collection and discover your next
            favorite product.
          </p>
        </div>

        <button
          onClick={() => navigate("/products")}
        >
          Start Shopping →
        </button>

      </section>

    </div>
  );
}

export default Home;
