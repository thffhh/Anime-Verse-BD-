import React, { useState, useEffect } from 'react';
import { Folder, File, Search, Upload, MoreVertical, FileVideo, FileImage, FileAudio, FileCode } from 'lucide-react';
import { auth } from '../services/firebase';

export const FileManager = () => {
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFiles();
  }, []);

  const fetchFiles = async () => {
    try {
      const token = await auth.currentUser?.getIdToken();
      const response = await fetch(`${import.meta.env.VITE_API_URL}/files`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      setFiles(data);
    } catch (error) {
      console.error('Error fetching files:', error);
    } finally {
      setLoading(false);
    }
  };

  const getIcon = (type) => {
    switch(type) {
      case 'image': return <FileImage className="text-pink-500" />;
      case 'video': return <FileVideo className="text-purple-500" />;
      case 'audio': return <FileAudio className="text-yellow-500" />;
      case 'code': return <FileCode className="text-blue-500" />;
      default: return <File className="text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black uppercase">File Manager</h1>
          <p className="text-gray-500">Secure storage for platform assets.</p>
        </div>
        <div className="flex space-x-3">
          <button className="bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg border border-gray-700 flex items-center space-x-2 transition">
            <Upload size={18} />
            <span>Upload</span>
          </button>
        </div>
      </div>

      <div className="bg-gray-900 border border-gray-800 rounded-2xl flex-1 flex flex-col overflow-hidden">
        <div className="p-4 border-b border-gray-800 flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
            <input
              type="text"
              placeholder="Search files..."
              className="w-full bg-gray-950 border border-gray-800 rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-indigo-500 outline-none"
            />
          </div>
          <div className="flex space-x-1">
            <button className="p-2 bg-gray-800 rounded text-gray-400"><Folder size={18}/></button>
            <button className="p-2 text-gray-600"><File size={18}/></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-6">
            <div className="border-2 border-dashed border-gray-800 rounded-xl flex flex-col items-center justify-center p-6 hover:border-indigo-500/50 cursor-pointer transition group">
              <Upload className="text-gray-700 group-hover:text-indigo-500 mb-2" size={32} />
              <span className="text-xs text-gray-600 group-hover:text-indigo-400 font-bold uppercase">Drop Files</span>
            </div>

            {files.map((file) => (
              <div key={file._id} className="bg-gray-950 border border-gray-800 rounded-xl p-4 hover:border-indigo-500/50 transition group relative">
                <button className="absolute top-2 right-2 p-1 text-gray-700 hover:text-white opacity-0 group-hover:opacity-100 transition">
                  <MoreVertical size={16} />
                </button>
                <div className="mb-4">
                  {getIcon(file.type)}
                </div>
                <h4 className="text-sm font-bold truncate mb-1">{file.name}</h4>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-gray-600">{file.size}</span>
                  <span className="text-[10px] text-gray-600">{new Date(file.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
