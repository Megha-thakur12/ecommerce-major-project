
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../services/api";
import "./ProductDetails.css";
import { useCart } from "../context/CartContext";
function ProductDetails() {
  const { id } = useParams();
const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const products = await getProducts();

        const foundProduct = products.find(
          (item) => item.id === Number(id)
        );

        if (!foundProduct) {
          setError("Product not found");
        } else {
          setProduct(foundProduct);
        }
      } catch (err) {
        console.log(err);
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <div className="product-details-message">Loading...</div>;
  }

  if (error) {
    return <div className="product-details-message">{error}</div>;
  }

  return (
    <div className="product-details">

      <div className="product-image">
        <img
          src={product.thumbnail}
          alt={product.title}
        />
      </div>

      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>

        <h1>{product.title}</h1>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-rating">
          ⭐ {product.rating}
        </div>

        <h2>₹{product.price}</h2>

        <p>
          <strong>Stock:</strong> {product.stock}
        </p>

       <button
  className="add-cart-btn"
  onClick={() => addToCart(product)}
>
  Add to Cart
</button>

      </div>

    </div>
  );
}

export default ProductDetails;
