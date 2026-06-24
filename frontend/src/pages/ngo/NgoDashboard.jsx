import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Clock, MapPin, CheckCircle, AlertTriangle } from 'lucide-react';

const NgoDashboard = () => {
  const [availableFoods, setAvailableFoods] = useState([]);
  const [myRequests, setMyRequests] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const foodRes = await api.get('/food/');
    const reqRes = await api.get('/requests/');
    
    // Quick local sort for urgency (closest to expiry = top)
    const sortedFoods = foodRes.data.sort((a, b) => new Date(a.expiry_date) - new Date(b.expiry_date));
    
    setAvailableFoods(sortedFoods);
    setMyRequests(reqRes.data);
  };

  const handleRequest = async (food_id) => {
    try {
      await api.post('/requests/', { food_id });
      fetchData();
      alert("Request placed successfully!");
    } catch (e) {
      alert("Failed to place request.");
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Priority Redistribution Feed</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {availableFoods.map(f => (
            <div key={f.id} className="bg-white rounded-xl shadow-lg border overflow-hidden flex flex-col justify-between hover:shadow-xl transition-shadow">
              <div className="p-5 flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-xl text-gray-800">{f.name}</h3>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${f.freshness_score < 50 ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                    {f.freshness_score}% Fresh
                  </span>
                </div>
                <p className="text-gray-600 mb-4">{f.quantity}</p>
                <div className="space-y-2">
                  <p className="text-sm text-gray-500 flex items-center gap-2">
                    <Clock size={16} className={new Date(f.expiry_date) - new Date() < 36000000 ? 'text-red-500' : ''}/> 
                    <span className={new Date(f.expiry_date) - new Date() < 36000000 ? 'text-red-500 font-bold' : ''}>
                      Expires: {new Date(f.expiry_date).toLocaleString()}
                    </span>
                  </p>
                  <p className="text-sm text-gray-500 flex items-center gap-2"><MapPin size={16}/> {f.location}</p>
                </div>
              </div>
              <button 
                onClick={() => handleRequest(f.id)} 
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 transition-colors flex justify-center items-center gap-2"
              >
                <CheckCircle size={18} /> Claim Food
              </button>
            </div>
          ))}
          {availableFoods.length === 0 && <div className="text-gray-500 col-span-3 text-center py-10 bg-white rounded shadow border">No surplus food currently available.</div>}
        </div>
      </div>

      <div className="border-t pt-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">My Requests</h2>
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full text-left text-sm text-gray-600">
            <thead className="bg-gray-100 text-gray-700">
              <tr>
                <th className="px-6 py-3">Req ID</th>
                <th className="px-6 py-3">Food ID</th>
                <th className="px-6 py-3">Urgency Score</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {myRequests.map(r => (
                <tr key={r.id}>
                  <td className="px-6 py-3 font-medium">#{r.id}</td>
                  <td className="px-6 py-3">{r.food_id}</td>
                  <td className="px-6 py-3 text-red-500 font-bold">{r.urgency_score}</td>
                  <td className="px-6 py-3">
                    <span className={`px-2 py-1 rounded font-bold text-xs ${
                      r.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      r.status === 'fulfilled' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {r.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {myRequests.length === 0 && <div className="p-6 text-center text-gray-500">You haven't requested anything yet.</div>}
        </div>
      </div>
    </div>
  );
};
export default NgoDashboard;
