import { Plus, User, Shield, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "../../contexts/AppContext";
import type { AdminAccount, roleAdmin } from "../../store/types/userAdmin";
import { useDataUserStore } from "../../store/userAdmin.store";

export default function AdminAccountPage(){
    const { addAdminAccount, user } = useApp();
    const AccountDataUser = useDataUserStore((state) => state.dataUsers)
    const fetchDataUsers = useDataUserStore(state => state.fetchDataUser);

    useEffect(() => {
        if(!AccountDataUser){
            fetchDataUsers({
                page: 1, size: 15,
                totalItems: 0,
                totalPages: 0,
                hasNextPage: false,
                hasPreviousPage: false
            })
        }
    })

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        username: '',
        password: '',
        name: '',
        role: 'admin' as roleAdmin
    });

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        const newAdmin: AdminAccount = {
            id: Date.now().toString(),
            username: formData.username,
            password: formData.password,
            name: formData.name,
            role: formData.role,
            lastLogin: '-'
        };
        addAdminAccount(newAdmin);
        setIsModalOpen(false);
        setFormData({ username: '', password: '', name: '', role: 'admin' });
    };

    const isSuperAdmin = user?.role === 'super_admin';

    return (
        <div className="space-y-6 mx-10">
        <div className="flex justify-between items-center">
            <div>
            <h2 className=" font-bold text-[#2D3748] text-4xl">Manajemen Admin</h2>
            <p className="text-[#718096] text-sm">Kelola akses staff dan administrator.</p>
            </div>
            {isSuperAdmin && (
                <button
                onClick={() => setIsModalOpen(true)}
                className="bg-[#3182CE] text-white px-4 py-2 rounded-lg hover:bg-[#2B6CB0] hover:shadow-lg transition-all flex items-center gap-2 border border-[#2c5282]"
                >
                <Plus size={18} />
                Tambah Admin
                </button>
            )}
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-[#CBD5E0] overflow-hidden">
            <table className="w-full text-left">
                <thead className="bg-[#F7FAFC] border-b border-[#E2E8F0]">
                    <tr>
                        <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Nama</th>
                        <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Email</th>
                        <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Role</th>
                        <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Terakhir Login</th>
                        {/* {isSuperAdmin && <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase text-right">Aksi</th>} */}
                    </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                    {AccountDataUser?.filter(acc => acc.role === 'ROLE_SUPERADMIN' || acc.role === 'ROLE_ADMIN').map(acc => (
                        <tr key={acc.id} className="hover:bg-[#F7FAFC] transition-colors">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-[#E2E8F0] flex items-center justify-center text-[#4A5568]">
                                        <User size={16} />
                                    </div>
                                    <span className="font-medium text-[#2D3748]">{acc.username}</span>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-[#4A5568]">{acc.email}</td>
                            <td className="px-6 py-4">
                                <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full w-fit ${
                                    acc.role === 'ROLE_SUPERADMIN' 
                                    ? 'bg-purple-100 text-purple-700 border border-purple-200' 
                                    : 'bg-blue-100 text-blue-700 border border-blue-200'
                                }`}>
                                    <Shield size={10} />
                                    {acc.role === 'ROLE_SUPERADMIN' ? 'Super Admin' : 'Admin'}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-[#718096]">{acc.email}</td>
                            {/* {isSuperAdmin && (
                                <td className="px-6 py-4 text-right">
                                    {acc.username !== user?.username && (
                                        <button 
                                            onClick={() => deleteAdminAccount(acc.)}
                                            className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-full transition-colors"
                                            title="Hapus Akun"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    )}
                                </td>
                            )} */}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

        {isModalOpen && (
            <div className="fixed inset-0 bg-[#1A202C]/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-md border border-[#CBD5E0]">
                <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
                <h3 className="text-xl font-bold text-[#2D3748]">Tambah Akun Admin</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-[#A0AEC0] hover:text-[#2D3748]">
                    <X size={24} />
                </button>
                </div>
                
                <form onSubmit={handleSave} className="p-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-[#2D3748] mb-1">Nama Lengkap</label>
                        <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg outline-none focus:border-[#D4AF37]" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-[#2D3748] mb-1">Username</label>
                        <input type="text" required value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg outline-none focus:border-[#D4AF37]" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-[#2D3748] mb-1">Password</label>
                        <input type="password" required value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg outline-none focus:border-[#D4AF37]" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-[#2D3748] mb-1">Role</label>
                        <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value as roleAdmin})} className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg outline-none focus:border-[#D4AF37]">
                            <option value="admin">Admin</option>
                            <option value="super_admin">Super Admin</option>
                        </select>
                    </div>
                    <button type="submit" className="w-full py-2 bg-[#D4AF37] text-white font-bold rounded-lg hover:bg-[#B7791F] transition-colors mt-4">
                        Simpan
                    </button>
                </form>
            </div>
            </div>
        )}
        </div>
    );
}