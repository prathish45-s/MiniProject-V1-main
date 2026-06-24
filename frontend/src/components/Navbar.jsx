import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Leaf } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-green-600 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to={user ? `/${user.role}` : "/"} className="flex items-center space-x-2 text-xl font-bold">
          <Leaf />
          <span>FoodSaver</span>
        </Link>
        <div className="flex items-center space-x-4">
          {user ? (
            <>
              <span className="text-sm font-semibold border border-green-400 bg-green-700 px-3 py-1 rounded-full shadow-inner">{user.role.toUpperCase()}</span>
              <button onClick={handleLogout} className="flex items-center space-x-1 bg-green-700 hover:bg-green-800 px-3 py-2 rounded transition-colors duration-200">
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="font-semibold hover:text-green-200 transition-colors">Login</Link>
              <Link to="/register" className="bg-white text-green-700 font-bold px-4 py-2 rounded shadow hover:bg-gray-100 transition-colors">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
