import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { UploadCloud, Clock, MapPin } from 'lucide-react';

const DonorDashboard = () => {
  const [foods, setFoods] = useState([]);
  const [formData, setFormData] = useState({ name: '', quantity: '', expiry_date: '', location: '' });
  const [image, setImage] = useState(null);

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = async () => {
    const res = await api.get('/food/');
    setFoods(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('quantity', formData.quantity);
    data.append('expiry_date', formData.expiry_date);
    data.append('location', formData.location);
    if (image) data.append('image', image);

    await api.post('/food/', data, { headers: { 'Content-Type': 'multipart/form-data' } });
    setFormData({ name: '', quantity: '', expiry_date: '', location: '' });
    setImage(null);
    fetchFoods();
  };

  return (
    <div className="grid md:grid-cols-3 gap-8">
      <div className="md:col-span-1 bg-white p-6 rounded-lg shadow-lg border-t-4 border-green-500">
        <h2 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
          <UploadCloud className="text-green-600" /> Donate Surplus Food
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700">Food Type / Name</label>
            <input type="text" className="w-full border p-2 rounded focus:ring-2 focus:ring-green-400 focus:outline-none" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required placeholder="e.g., Prepared Rice, 50 loaves of bread"/>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700">Quantity</label>
            <input type="text" className="w-full border p-2 rounded focus:ring-2 focus:ring-green-400 focus:outline-none" value={formData.quantity} onChange={e => setFormData({...formData, quantity: e.target.value})} required placeholder="e.g., 20 kg, 50 servings"/>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700">Expiry Date & Time</label>
            <input type="datetime-local" className="w-full border p-2 rounded focus:ring-2 focus:ring-green-400 focus:outline-none" value={formData.expiry_date} onChange={e => setFormData({...formData, expiry_date: e.target.value})} required/>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700">Location</label>
            <input type="text" className="w-full border p-2 rounded focus:ring-2 focus:ring-green-400 focus:outline-none" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} required/>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700">Upload Image (For AI Scoring)</label>
            <input type="file" className="w-full border p-2 rounded text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100 transition-all" onChange={e => setImage(e.target.files[0])}/>
          </div>
          <button type="submit" className="w-full bg-green-600 text-white font-bold py-2 rounded-lg hover:bg-green-700 shadow-md transform hover:-translate-y-1 transition duration-200">Add Food</button>
        </form>
      </div>
      <div className="md:col-span-2">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Your Donated Inventory</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {foods.map(f => (
            <div key={f.id} className="bg-white p-5 rounded-xl shadow-md border hover:shadow-lg transition">
              <h3 className="font-bold text-lg text-gray-800">{f.name}</h3>
              <p className="text-gray-600">Quantity: {f.quantity}</p>
              <div className="mt-4 pt-4 border-t flex flex-col gap-2">
                <p className="text-sm text-gray-500 flex items-center gap-1"><Clock size={16}/> {new Date(f.expiry_date).toLocaleString()}</p>
                <p className="text-sm text-gray-500 flex items-center gap-1"><MapPin size={16}/> {f.location}</p>
                <div className="mt-2 bg-gray-100 rounded-lg p-2 flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-500 uppercase">AI Freshness</span>
                    <span className={`font-bold ${f.freshness_score > 60 ? 'text-green-600' : 'text-red-600'}`}>{f.freshness_score}%</span>
                </div>
              </div>
            </div>
          ))}
          {foods.length === 0 && <div className="text-gray-500 col-span-2 text-center mt-10">No donations yet!</div>}
        </div>
      </div>
    </div>
  );
};
export default DonorDashboard;
