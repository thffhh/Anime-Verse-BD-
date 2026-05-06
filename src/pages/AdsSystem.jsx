import React, { useState, useEffect } from 'react';
import { Megaphone, Plus, TrendingUp, Users, MousePointerClick, Eye } from 'lucide-react';
import { auth } from '../services/firebase';

export const AdsSystem = () => {
  const [campaigns, setCampaigns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAds();
  }, []);

  const fetchAds = async () => {
    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(`${import.meta.env.VITE_API_URL}/ads`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setCampaigns(data);
    } catch (error) {
      console.error('Error fetching ads:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-black uppercase">Ads Engine</h1>
          <p className="text-gray-500">Monetization control and campaign management.</p>
        </div>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-xl font-bold flex items-center space-x-2 transition">
          <Plus size={20} />
          <span>New Campaign</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <AdStat icon={<Eye className="text-blue-500" />} label="Total Impressions" value="207.4k" />
        <AdStat icon={<MousePointerClick className="text-green-500" />} label="Total Clicks" value="7.6k" />
        <AdStat icon={<TrendingUp className="text-purple-500" />} label="Avg. CTR" value="3.6%" />
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h3 className="font-bold">Active Campaigns</h3>
          <div className="flex space-x-2">
            {['All', 'Running', 'Paused', 'Ended'].map(tab => (
              <button key={tab} className={`px-3 py-1 rounded-full text-xs font-bold ${tab === 'All' ? 'bg-indigo-600' : 'bg-gray-800 text-gray-400'}`}>
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500 text-xs uppercase bg-gray-800/30">
                <th className="px-6 py-4">Campaign Name</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Budget</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Performance</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {campaigns.map(camp => (
                <tr key={camp._id} className="hover:bg-gray-800/20">
                  <td className="px-6 py-4 font-bold">{camp.title}</td>
                  <td className="px-6 py-4"><span className="text-xs bg-gray-800 px-2 py-1 rounded">{camp.type}</span></td>
                  <td className="px-6 py-4 font-mono text-green-500">${camp.budget}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-[10px] font-black uppercase ${
                      camp.status === 'Running' ? 'bg-green-500/10 text-green-500' :
                      camp.status === 'Paused' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-gray-700 text-gray-400'
                    }`}>
                      {camp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-500 h-full" style={{ width: `${(camp.clicks/camp.impressions)*1000}%` }}></div>
                    </div>
                    <span className="text-[10px] text-gray-500 mt-1 block">{camp.clicks} clicks / {camp.impressions} imp</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-xs text-indigo-400 hover:underline">Manage</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AdStat = ({ icon, label, value }) => (
  <div className="bg-gray-900 border border-gray-800 p-6 rounded-2xl">
    <div className="flex items-center space-x-3 mb-2">
      {icon}
      <span className="text-xs text-gray-500 font-bold uppercase">{label}</span>
    </div>
    <div className="text-2xl font-black">{value}</div>
  </div>
);
