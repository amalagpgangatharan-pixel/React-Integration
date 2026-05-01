import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Home from "./components/Home";
import Cart from "./components/Cart";
import Dashboard from "./components/Dashboard";
import Login from "./components/Login";

function App() {
  const [cart, setCart] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Routes>

      <Route
        path="/"
        element={<Home cart={cart} setCart={setCart} />}
      />

      <Route
        path="/cart"
        element={<Cart cart={cart} setCart={setCart} />}
      />

      <Route
        path="/login"
        element={<Login setIsLoggedIn={setIsLoggedIn} />}
      />

      <Route
        path="/dashboard"
        element={
          isLoggedIn ? (
            <Dashboard cart={cart} />
          ) : (
            <Navigate to="/login" />
          )
        }
      />

    </Routes>
  );
}

export default App;
