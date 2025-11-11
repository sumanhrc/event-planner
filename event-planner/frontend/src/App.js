import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';

function App() {
  return (
    <BrowserRouter>
      <header className="site-header">
        <div className="container header-inner">
          <div className="brand">
            <Link to="/" className="logo">EventPlanner</Link>
            <span className="tagline">Discover experiences near you</span>
          </div>
          <nav className="main-nav">
            <Link to="/">Home</Link>
            <Link to="/cart">Cart</Link>
            <Link to="/login">Login</Link>
            <Link to="/register" className="signup">Sign up</Link>
          </nav>
        </div>
      </header>

      <main className="container app-content">
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
          <Route path="/cart" element={<Cart/>} />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="container">© {new Date().getFullYear()} EventPlanner — Built with ❤️</div>
      </footer>
    </BrowserRouter>
  );
}

export default App;
