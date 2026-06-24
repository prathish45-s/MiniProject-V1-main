import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'donor',
    location: ''
  });
  const [error, setError] = useState('');
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const user = await register(formData);
      navigate(`/${user.role}`);
    } catch (err) {
      setError('Registration failed. Email might exist.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 border rounded-lg shadow-xl transform transition-all hover:scale-105 duration-300">
      <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">Create Account</h2>
      {error && <div className="bg-red-100 text-red-600 p-3 rounded mb-4 text-center font-medium">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-semibold mb-2">Name</label>
          <input 
            type="text" 
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-semibold mb-2">Email</label>
          <input 
            type="email" 
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-semibold mb-2">Password</label>
          <input 
            type="password" 
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500" 
            value={formData.password}
            onChange={(e) => setFormData({...formData, password: e.target.value})}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-semibold mb-2">Location (City)</label>
          <input 
            type="text" 
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500" 
            value={formData.location}
            onChange={(e) => setFormData({...formData, location: e.target.value})}
            required
          />
        </div>
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-semibold mb-2">Role</label>
          <select 
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
            value={formData.role}
            onChange={(e) => setFormData({...formData, role: e.target.value})}
          >
            <option value="donor">Donor (Restaurant/Hotel)</option>
            <option value="ngo">NGO (Receiver)</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded-lg font-bold shadow hover:bg-green-700 transition">
          Register
        </button>
      </form>
      <div className="mt-4 text-center text-sm text-gray-600">
        Already have an account? <Link to="/login" className="text-green-600 hover:underline font-semibold">Login</Link>
      </div>
    </div>
  );
};
export default Register;
