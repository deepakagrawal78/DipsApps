import React, { useState } from 'react';
import { Save, Mail } from 'lucide-react';

const Admin: React.FC = () => {
  const [smtpConfig, setSmtpConfig] = useState({
    host: 'smtp.sendgrid.net',
    port: '587',
    encryption: 'TLS',
    username: 'admin@vitality.app',
    password: '••••••••••'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setSmtpConfig({ ...smtpConfig, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <h2 className="text-2xl font-bold text-gray-900">Admin Operations</h2>

      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h3 className="mb-4 text-lg font-semibold text-gray-800 flex items-center gap-2">
          <Mail className="h-5 w-5" /> SMTP Configuration
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-2">
            <label className="mb-1 block text-sm font-medium text-gray-700">Host Server</label>
            <input name="host" value={smtpConfig.host} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Port</label>
            <input name="port" value={smtpConfig.port} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-sm" />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Encryption</label>
            <select name="encryption" value={smtpConfig.encryption} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-sm">
               <option>NONE</option>
               <option>SSL</option>
               <option>TLS</option>
            </select>
          </div>
          <div className="col-span-2">
             <label className="mb-1 block text-sm font-medium text-gray-700">Username</label>
             <input name="username" value={smtpConfig.username} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-sm" />
          </div>
          <div className="col-span-2">
             <label className="mb-1 block text-sm font-medium text-gray-700">Password</label>
             <input name="password" type="password" value={smtpConfig.password} onChange={handleChange} className="w-full rounded-md border border-gray-300 p-2 text-sm" />
          </div>
        </div>
        <div className="mt-6 flex justify-end gap-3">
           <button className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50">Test Connection</button>
           <button className="flex items-center gap-2 rounded-md bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700">
             <Save className="h-4 w-4" /> Save Config
           </button>
        </div>
      </div>
      
      <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
         <h3 className="mb-4 text-lg font-semibold text-gray-800">User Management</h3>
         <table className="min-w-full divide-y divide-gray-200 text-sm">
            <thead>
               <tr>
                  <th className="px-4 py-2 text-left font-medium text-gray-500">User</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-500">Status</th>
                  <th className="px-4 py-2 text-left font-medium text-gray-500">Streak</th>
                  <th className="px-4 py-2 text-right font-medium text-gray-500">Action</th>
               </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
               <tr>
                  <td className="px-4 py-3">aarav@example.com</td>
                  <td className="px-4 py-3"><span className="rounded-full bg-green-100 px-2 py-0.5 text-xs text-green-700">Premium</span></td>
                  <td className="px-4 py-3">12 Days</td>
                  <td className="px-4 py-3 text-right text-indigo-600 cursor-pointer">Edit</td>
               </tr>
               <tr>
                  <td className="px-4 py-3">priya@example.com</td>
                  <td className="px-4 py-3"><span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700">Free</span></td>
                  <td className="px-4 py-3">3 Days</td>
                  <td className="px-4 py-3 text-right text-indigo-600 cursor-pointer">Edit</td>
               </tr>
            </tbody>
         </table>
      </div>
    </div>
  );
};

export default Admin;
