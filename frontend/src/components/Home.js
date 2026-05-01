import { useEffect, useState } from "react";
import axios from "axios";
import "./Home.css";
import { useNavigate } from "react-router-dom";

function Home({ cart, setCart }) {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/books/")
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  }, []);

  const addToCart = (book) => {
    const exists = cart.find(item => item.id === book.id);

    if (exists) {
      const updated = cart.map(item =>
        item.id === book.id
          ? { ...item, qty: item.qty + 1 }
          : item
      );
      setCart(updated);
    } else {
      setCart([...cart, { ...book, qty: 1 }]);
    }
  };

  const filteredBooks = books.filter(book =>
    (book.title || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="navbar">
  <h2 onClick={() => navigate("/")}>Book Store</h2>

  <div className="nav-right">

    <button onClick={() => navigate("/dashboard")} className="cart-btn">
      Dashboard
    </button>

    <button onClick={() => navigate("/cart")} className="cart-btn">
      Cart ({cart.reduce((sum, item) => sum + item.qty, 0)})
    </button>

    <span className="user-name">Hi, Amala</span>

    <button
      className="cart-btn"
      onClick={() => {
        localStorage.removeItem("login");
        navigate("/login");
      }}
    >
      Logout
    </button>

  </div>
</div>

      <h1 className="title">Available Books</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search books..."
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="book-grid">
        {filteredBooks.length === 0 ? (
          <p style={{ textAlign: "center" }}>No books found</p>
        ) : (
          filteredBooks.map((book) => (
            <div className="book-card" key={book.id}>

              <img
                src={
                  book.image
                    ? `http://127.0.0.1:8000${book.image}`
                    : "https://via.placeholder.com/150"
                }
                alt={book.title}
                className="book-img"
              />

              <h3>{book.title}</h3>
              <p className="price">₹{book.price}</p>

              <button
                className="btn"
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(book);
                }}
              >
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;