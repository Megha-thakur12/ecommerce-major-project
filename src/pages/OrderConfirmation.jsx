
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./OrderConfirmation.css";

function OrderConfirmation() {
  const navigate = useNavigate();
  const location = useLocation();

  const order = location.state?.order;

  if (!order) {
    return (
      <div className="confirmation-page">
        <h1>No Order Found</h1>

        <button onClick={() => navigate("/products")}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="confirmation-page">

      <div className="success-icon">
        ✓
      </div>

      <h1>Order Placed Successfully!</h1>

      <p className="success-message">
        Thank you for shopping with ShopEase.
      </p>

      <div className="order-box">

        <p>
          <strong>Order ID:</strong> {order.orderId}
        </p>

        <p>
          <strong>Payment:</strong> {order.paymentMethod}
        </p>

        <p>
          <strong>Total:</strong> ₹{order.total.toFixed(2)}
        </p>

      </div>

      <div className="delivery-box">

        <h2>Delivery Address</h2>

        <p>{order.customer.name}</p>

        <p>{order.customer.phone}</p>

        <p>{order.customer.address}</p>

        <p>
          {order.customer.city},{" "}
          {order.customer.state} -{" "}
          {order.customer.pincode}
        </p>

      </div>

      <h2>Ordered Products</h2>

      <div className="ordered-products">

        {order.items.map((item) => (
          <div
            className="ordered-item"
            key={item.id}
          >

            <img
              src={item.thumbnail}
              alt={item.title}
            />

            <div>
              <h3>{item.title}</h3>

              <p>
                Quantity: {item.quantity}
              </p>

              <p>
                ₹{(item.price * item.quantity).toFixed(2)}
              </p>
            </div>

          </div>
        ))}

      </div>

      <button
        className="continue-shopping-btn"
        onClick={() => navigate("/products")}
      >
        Continue Shopping
      </button>

    </div>
  );
}

export default OrderConfirmation;
