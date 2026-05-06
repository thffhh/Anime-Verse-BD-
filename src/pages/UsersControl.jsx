import React, { useState, useEffect } from 'react';
import { Search, Ban, UserCheck, Trash2, ShieldCheck } from 'lucide-react';
import { auth } from '../services/firebase';

export const UsersControl = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black uppercase">Users Control</h1>
          <p className="text-gray-500">Manage all registered accounts and roles.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input
            type="text"
            placeholder="Search users..."
            className="bg-gray-900 border border-gray-800 rounded-lg pl-10 pr-4 py-2 focus:ring-1 focus:ring-indigo-500 outline-none"
          />
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-800/50 text-gray-400 text-xs uppercase tracking-wider">
              <th className="px-6 py-4 font-bold">Email</th>
              <th className="px-6 py-4 font-bold">Role</th>
              <th className="px-6 py-4 font-bold">Status</th>
              <th className="px-6 py-4 font-bold">Joined</th>
              <th className="px-6 py-4 font-bold text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {users.map((user) => (
              <tr key={user._id} className="hover:bg-gray-800/30 transition">
                <td className="px-6 py-4">
                  <span className="font-medium">{user.email}</span>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                    user.role === 'admin' ? 'bg-indigo-500/20 text-indigo-400' :
                    user.role === 'creator' ? 'bg-purple-500/20 text-purple-400' : 'bg-gray-800 text-gray-400'
                  }`}>
                    {user.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`flex items-center space-x-1 capitalize ${user.status === 'banned' ? 'text-red-500' : 'text-green-500'}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    <span className="text-sm font-bold">{user.status}</span>
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-500">{new Date(user.createdAt).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end space-x-2">
                    {user.status === 'Active' ? (
                      <button title="Ban" className="p-2 hover:bg-red-500/10 text-red-400 rounded transition"><Ban size={16}/></button>
                    ) : (
                      <button title="Unban" className="p-2 hover:bg-green-500/10 text-green-400 rounded transition"><UserCheck size={16}/></button>
                    )}
                    <button title="Change Role" className="p-2 hover:bg-indigo-500/10 text-indigo-400 rounded transition"><ShieldCheck size={16}/></button>
                    <button title="Delete" className="p-2 hover:bg-red-500/10 text-red-500 rounded transition"><Trash2 size={16}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
