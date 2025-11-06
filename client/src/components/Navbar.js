import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
 const dashboardLink = user
    ? user.userType === 'employer' ? '/employer/dashboard' : '/dashboard'
    : '/'; 
  return (
    <nav className="navbar">
      <div className="navbar-container">
        
        {/* Logo */}
        <Link to="/" className="navbar-logo">Smart Submissions</Link>

        {/* Menu */}
        <div className="navbar-menu">
          {user ? (
            <>
              <Link to="/dashboard" className="navbar-link">Dashboard</Link>
              <Link to="/profile" className="navbar-link">Profile</Link>
              <Link to="/resume" className="navbar-link">Resume</Link>
              <Link to="/interviews" className="navbar-link">Interviews</Link>
 

              <button onClick={handleLogout} className="navbar-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="navbar-link">Login</Link>
              <Link to="/register" className="navbar-link">Register</Link>
              
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
