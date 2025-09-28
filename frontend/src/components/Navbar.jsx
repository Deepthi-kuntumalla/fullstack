// src/components/Navbar.jsx
import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../contexts/CartContext';
import { AuthContext } from '../contexts/AuthContext';

export default function Navbar() {
  const { items } = useContext(CartContext);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <nav className="p-2">
      <div className="flex justify-between items-center">
        {/* Brand */}
        <Link to="/" className="font-bold text-xl">
          My E-Commerce
        </Link>

        {/* Right Section */}
        <div className="flex items-center space-x-4">
          {/* Cart */}
          <Link to="/cart" className="relative font-semibold">
            Cart
            <span className="ml-1 text-xs">
              {items.reduce((s, i) => s + i.qty, 0)}
            </span>
          </Link>

          {/* Auth Section */}
          {user ? (
            <div className="flex items-center space-x-2">
              <span>{user.name}</span>
              <button
                onClick={() => {
                  logout();
                  navigate('/');
                }}
              >
                Logout
              </button>
            </div>
          ) : (
            <div className="flex space-x-2">
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
