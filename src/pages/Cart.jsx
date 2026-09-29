// ```jsx id="2l4w3j"
import React from "react";
import { useCart } from "../context/CartContext";
import "./Cart.css";
import { useNavigate } from "react-router-dom";
function Cart() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
  } = useCart();
const navigate = useNavigate();
  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h1>Your Cart</h1>
        <p>Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div className="cart-page">

      <h1>Your Cart</h1>

      <div className="cart-items">

        {cart.map((item) => (
          <div
            className="cart-item"
            key={item.id}
          >

            <img
              src={item.thumbnail}
              alt={item.title}
            />

            <div className="cart-item-info">

              <h3>{item.title}</h3>

              <p>₹{item.price}</p>

              <div className="quantity-control">

                <button
                  onClick={() =>
                    updateQuantity(
                      item.id,
                      item.quantity - 1
                    )
                  }
                >
                  −
                </button>

                <span>
                  {item.quantity}
                </span>

                <button
                  onClick={() =>
                    updateQuantity(
                      item.id,
                      item.quantity + 1
                    )
                  }
                >
                  +
                </button>

              </div>

              <p>
                Item Total: ₹
                {(item.price * item.quantity).toFixed(2)}
              </p>

              <button
                onClick={() =>
                  removeFromCart(item.id)
                }
              >
                Remove
              </button>

            </div>

          </div>
        ))}

      </div>

      <div className="cart-summary">

        <h2>
          Total: ₹{totalPrice.toFixed(2)}
        </h2>

       <button
  className="checkout-btn"
  onClick={() => navigate("/checkout")}
>
  Proceed to Checkout
</button>

      </div>

    </div>
  );
}

export default Cart;
