import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = () => {
  const [requests, setRequests] = useState([]);
  
  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    const res = await api.get('/requests/');
    setRequests(res.data);
  };

  const handleStatusUpdate = async (id, status) => {
    await api.put(`/requests/${id}/status?status=${status}`);
    fetchRequests();
  };

  const chartData = [
    { name: 'Pending', count: requests.filter(r => r.status === 'pending').length },
    { name: 'Fulfilled', count: requests.filter(r => r.status === 'fulfilled').length },
    { name: 'Declined', count: requests.filter(r => r.status === 'declined').length },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-gray-800 border-b pb-4">Admin Command Center</h2>
      
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border col-span-1">
          <h3 className="text-lg font-bold mb-4 text-gray-700">System Analytics</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#16a34a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow border col-span-2">
          <h3 className="text-lg font-bold mb-4 text-gray-700">Priority Request Management</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-100 text-gray-600">
                <tr>
                  <th className="px-4 py-2">Req ID</th>
                  <th className="px-4 py-2">Food ID</th>
                  <th className="px-4 py-2">NGO ID</th>
                  <th className="px-4 py-2 text-red-500 font-bold">Priority Score</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {requests.map(r => (
                  <tr key={r.id}>
                    <td className="px-4 py-3">#{r.id}</td>
                    <td className="px-4 py-3">{r.food_id}</td>
                    <td className="px-4 py-3">{r.ngo_id}</td>
                    <td className="px-4 py-3 font-mono font-bold">{r.urgency_score}</td>
                    <td className="px-4 py-3 uppercase text-xs font-bold">{r.status}</td>
                    <td className="px-4 py-3 text-right space-x-2">
                      {r.status === 'pending' && (
                        <>
                          <button onClick={() => handleStatusUpdate(r.id, 'fulfilled')} className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-xs transition">Approve</button>
                          <button onClick={() => handleStatusUpdate(r.id, 'declined')} className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-xs transition">Decline</button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {requests.length === 0 && <p className="text-center py-6 text-gray-500">No requests handled yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
export default AdminDashboard;
