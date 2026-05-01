import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Dashboard({ cart }) {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/books/")
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  }, []);

  const totalBooks = books.length;
  const safeCart = cart || [];

  const totalItems = safeCart.reduce((sum, item) => sum + item.qty, 0);

  const totalPrice = safeCart.reduce(
   (sum, item) => sum + item.price * item.qty,
   0
);

  return (
    <div>
      <div className="navbar">
        <h2 onClick={() => navigate("/")}>Dashboard</h2>
        <button onClick={() => navigate("/")} className="cart-btn">
          Home
        </button>
      </div>

      <h1 className="title">Admin Dashboard</h1>

      <div className="book-grid">
        <div className="book-card">
          <h3>Total Books</h3>
          <p className="price">{totalBooks}</p>
        </div>

        <div className="book-card">
          <h3>Cart Items</h3>
          <p className="price">{totalItems}</p>
        </div>

        <div className="book-card">
          <h3>Total Price</h3>
          <p className="price">₹{totalPrice}</p>
        </div>
      </div>

      <div style={{ textAlign: "center", marginTop: "20px" }}>
        <button className="btn" onClick={() => navigate("/")}>
          Go to Store
        </button>

        <button
          className="btn"
          style={{ marginLeft: "10px" }}
          onClick={() => navigate("/cart")}
        >
          View Cart
        </button>
      </div>
    </div>
  );
}

export default Dashboard;