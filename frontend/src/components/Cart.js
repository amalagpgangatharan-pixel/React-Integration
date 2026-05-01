import "./Home.css";
import { useNavigate } from "react-router-dom";

function Cart({ cart, setCart }) {
  const navigate = useNavigate();

  const increaseQty = (id) => {
    const updated = cart.map(item =>
      item.id === id ? { ...item, qty: item.qty + 1 } : item
    );
    setCart(updated);
  };

  const decreaseQty = (id) => {
    const updated = cart
      .map(item =>
        item.id === id ? { ...item, qty: item.qty - 1 } : item
      )
      .filter(item => item.qty > 0); // remove if qty 0

    setCart(updated);
  };

  const removeItem = (id) => {
    const updated = cart.filter(item => item.id !== id);
    setCart(updated);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );


  return (
    <div>
      {/* Navbar */}
      <div className="navbar">
        <h2 onClick={() => navigate("/")}>Book Store</h2>
        <button className="cart-btn" onClick={() => navigate("/")}>
          Back
        </button>
      </div>

      <h1 className="title">Your Cart</h1>

      {cart.length === 0 ? (
        <p className="empty">Cart is empty</p>
      ) : (
        <>
          <div className="book-grid">
            {cart.map((item) => (
              <div className="book-card" key={item.id}>
                <h3>{item.title}</h3>
                <p className="price">₹{item.price}</p>

                {/* Quantity Controls */}
                <div className="qty-box">
                  <button onClick={() => decreaseQty(item.id)}>-</button>
                  <span>{item.qty}</span>
                  <button onClick={() => increaseQty(item.id)}>+</button>
                </div>

                <p>Subtotal: ₹{item.price * item.qty}</p>

                <button
                  className="btn remove"
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <h2 className="total">Total: ₹{total}</h2>

          <button className="checkout-btn">
            Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;