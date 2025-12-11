import { Download, Search, Building2, Mail, Phone, Trash2 } from "lucide-react";
import { useState } from "react";
import { useApp } from "../../contexts/AppContext";

export default function AccountCLient(){
     const { clientUsers, deleteClientUser } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredUsers = clientUsers.filter(u => 
    u.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleExport = () => {
    const columns = ["Nama", "Perusahaan", "Email", "Telepon", "Status", "Tanggal Bergabung"];
    const rows = filteredUsers.map(u => [
      u.name,
      u.company,
      u.email,
      u.phone,
      u.status,
      u.joinDate
    ]);
  };

  return (
    <div className="space-y-6 mx-10">
      <div className="flex justify-between items-center">
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl font-bold text-[#2D3748] text-4xl">Daftar Pengguna (Klien)</h2>
          <p className="text-[#718096] text-sm">Database klien yang terdaftar di aplikasi.</p>
        </div>
        <button
            onClick={handleExport}
            className="bg-white text-[#2D3748] px-4 py-2 rounded-lg border border-[#CBD5E0] hover:bg-gray-50 transition-all flex items-center gap-2 shadow-sm"
        >
            <Download size={18} />
            Export PDF
        </button>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0AEC0]" size={20} />
        <input
          type="text"
          placeholder="Cari nama atau perusahaan..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-white border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none text-[#2D3748]"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-[#CBD5E0] overflow-hidden">
        <table className="w-full text-left">
            <thead className="bg-[#F7FAFC] border-b border-[#E2E8F0]">
                <tr>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Nama</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Perusahaan</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Kontak</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Bergabung</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase text-right">Aksi</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
                {filteredUsers.map(u => (
                    <tr key={u.id} className="hover:bg-[#F7FAFC] transition-colors">
                        <td className="px-6 py-4 font-medium text-[#2D3748]">{u.name}</td>
                        <td className="px-6 py-4 text-[#4A5568] flex items-center gap-2">
                            <Building2 size={14} className="text-[#CBD5E0]" /> {u.company}
                        </td>
                        <td className="px-6 py-4 text-sm text-[#718096]">
                            <div className="flex flex-col gap-1">
                                <span className="flex items-center gap-1"><Mail size={12}/> {u.email}</span>
                                <span className="flex items-center gap-1"><Phone size={12}/> {u.phone}</span>
                            </div>
                        </td>
                        <td className="px-6 py-4">
                            <span className={`px-2 py-1 text-xs rounded-full font-bold ${
                                u.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'
                            }`}>
                                {u.status}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-[#718096]">{u.joinDate}</td>
                        <td className="px-6 py-4 text-right">
                            <button 
                                onClick={() => deleteClientUser(u.id)}
                                className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                            >
                                <Trash2 size={18} />
                            </button>
                        </td>
                    </tr>
                ))}
                 {filteredUsers.length === 0 && (
                <tr>
                   <td colSpan={6} className="px-6 py-8 text-center text-[#A0AEC0]">User tidak ditemukan.</td>
                </tr>
              )}
            </tbody>
        </table>
      </div>
    </div>
  )
}