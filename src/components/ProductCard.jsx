// ```jsx id="814mz2"
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./ProductCard.css";
function ProductCard({ product }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  // Calculate discounted price
  const discountedPrice =
    product.price -
    (product.price * product.discountPercentage) / 100;

  return (
    <div className="product-card">

      {/* Product Details */}
      <Link
        to={`/products/${product.id}`}
        className="product-link"
      >

        <img
          src={product.thumbnail}
          alt={product.title}
        />

        <h3>{product.title}</h3>

        <p className="product-category">
          {product.category}
        </p>

        {/* Rating */}
        <p className="product-rating">
          ⭐ {product.rating}
        </p>

        {/* Price */}
        <div className="price-section">

          <h4>
            ₹{discountedPrice.toFixed(0)}
          </h4>

          <span className="original-price">
            ₹{product.price}
          </span>

          <span className="discount">
            {product.discountPercentage}% off
          </span>

        </div>

      </Link>

      {/* Add to Cart */}
      <button
        onClick={handleAddToCart}
        className="add-cart-btn"
      >
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
