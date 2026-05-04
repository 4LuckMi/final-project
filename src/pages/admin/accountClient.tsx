import { Search, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";

const PAGE_SIZE = 5;

export default function AccountCLient() {
    const [searchTerm, setSearchTerm] = useState("");
    const [page, setPage] = useState(1);

    const { clientUsers, clientLoading, fetchClients, deleteClient } = useApp();

    useEffect(() => {
        fetchClients();
    }, []);

    const filteredUsers = clientUsers.filter(
        (u) =>
            u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            u.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const totalPages = Math.ceil(filteredUsers.length / PAGE_SIZE);
    const pagedUsers = filteredUsers.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const handleDelete = async (id: number) => {
        if (!window.confirm("Yakin ingin menghapus user ini?")) return;
        deleteClient(id);
    };

    return (
        <div className="space-y-6 mx-4 md:mx-10">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                    <h2 className="font-bold text-2xl md:text-4xl text-[#2D3748]">Daftar Pengguna (Klien)</h2>
                    <p className="text-[#718096] text-sm">Database klien yang terdaftar di aplikasi.</p>
                </div>
            </div>

            <div className="relative w-full md:max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2" size={20} />
                <input
                    type="text"
                    placeholder="Cari nama atau email..."
                    value={searchTerm}
                    onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
                    className="w-full pl-10 pr-4 py-2 border rounded-lg"
                />
            </div>

            <div className="bg-white rounded-xl shadow-sm border overflow-x-auto">
                <table className="w-full min-w-[700px]">
                    <thead className="bg-[#F7FAFC]">
                        <tr>
                            <th className="px-6 py-4 text-left">No</th>
                            <th className="px-6 py-4 text-left">Nama</th>
                            <th className="px-6 py-4 text-left">Email</th>
                            <th className="px-6 py-4 text-left">Kontak</th>
                            <th className="px-6 py-4 text-left">Role</th>
                            <th className="px-6 py-4 text-right">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y">
                        {clientLoading ? (
                            <tr><td colSpan={6} className="text-center py-8 text-gray-400">Memuat data...</td></tr>
                        ) : pagedUsers.map((u, index) => (
                            <tr key={u.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-semibold">{(page - 1) * PAGE_SIZE + index + 1}</td>
                                <td className="px-6 py-4 font-semibold">{u.username}</td>
                                <td className="px-6 py-4">{u.email}</td>
                                <td className="px-6 py-4 text-sm">{u.phoneNumber}</td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded-full">{u.role}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex justify-end gap-3">
                                        <button onClick={() => handleDelete(u.id)} className="text-red-600 text-sm flex items-center gap-1">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filteredUsers.length === 0 && !clientLoading && (
                            <tr><td colSpan={6} className="text-center py-8 text-gray-400">User tidak ditemukan</td></tr>
                        )}
                    </tbody>
                </table>

                {totalPages >= 1 && (
                    <div className="flex flex-wrap justify-center md:justify-end gap-2 p-4">
                        <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="px-3 py-1 border rounded disabled:opacity-50">Prev</button>
                        {Array.from({ length: totalPages }).map((_, i) => (
                            <button key={i} onClick={() => setPage(i + 1)} className={`px-3 py-1 rounded ${page === i + 1 ? "bg-blue-600 text-white" : "border"}`}>{i + 1}</button>
                        ))}
                        <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)} className="px-3 py-1 border rounded disabled:opacity-50">Next</button>
                    </div>
                )}
            </div>
        </div>
    );
}