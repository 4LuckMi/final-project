import { Search, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useDataUserStore } from "../../store/userAdmin.store";
import type { Paging } from "../../store/types/api.types";


export default function AccountCLient() {
  const [searchTerm, setSearchTerm] = useState("");

  const {
    dataUsers,
    fetchDataUser,
    deleteHandler,
  } = useDataUserStore();

  const [meta, setMeta] = useState<Paging>({
    page: 1,
    size: 5,
    totalItems: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  /* ================= FETCH ================= */
  const loadUsers = async () => {
    const res = await fetchDataUser({
      page: meta.page,
      size: meta.size,
    } as any);
    if (res?.paging) setMeta(res.paging);
  };

  useEffect(() => {
    loadUsers();
  }, [meta.page, meta.size]);

  /* ================= DELETE ================= */
  const handleDelete = async (id: number) => {
    if (!window.confirm("Yakin ingin menghapus user ini?")) return;
    await deleteHandler(id);
    loadUsers();
  };

  const filteredUsers =
    dataUsers
      ?.filter((u) => u.role === "ROLE_CLIENT")
      .filter(
        (u) =>
          u.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
          u.email.toLowerCase().includes(searchTerm.toLowerCase())
      ) ?? [];

  return (
    <div className="space-y-6 mx-4 md:mx-10">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
        <div>
          <h2 className="font-bold text-2xl md:text-4xl text-[#2D3748]">
            Daftar Pengguna (Klien)
          </h2>
          <p className="text-[#718096] text-sm">
            Database klien yang terdaftar di aplikasi.
          </p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="relative w-full md:max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2" size={20} />
        <input
          type="text"
          placeholder="Cari nama atau email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg"
        />
      </div>

      {/* TABLE */}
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
            {filteredUsers.map((u, index) => (
              <tr key={u.id} className="hover:bg-gray-50">
                                <td className="px-6 py-4 font-semibold">{(meta.page - 1) * meta.size + index + 1}</td>
                <td className="px-6 py-4 font-semibold">{u.username}</td>
                <td className="px-6 py-4">{u.email}</td>
                <td className="px-6 py-4 text-sm">{u.phoneNumber}</td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 text-xs font-bold bg-green-100 text-green-700 rounded-full">
                    {u.role}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-3">
                    <button
                      onClick={() => handleDelete(u.id)}
                      className="text-red-600 text-sm flex items-center gap-1"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredUsers.length === 0 && (
              <tr>
                <td colSpan={5} className="text-center py-8 text-gray-400">
                  User tidak ditemukan
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        {meta.totalPages >= 1 && (
          <div className="flex flex-wrap justify-center md:justify-end gap-2 p-4">
            <button
              disabled={!meta.hasPreviousPage}
              onClick={() =>
                setMeta((prev) => ({ ...prev, page: prev.page - 1 }))
              }
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>

            {Array.from({ length: meta.totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() =>
                  setMeta((prev) => ({ ...prev, page: i + 1 }))
                }
                className={`px-3 py-1 rounded ${
                  meta.page === i + 1
                    ? "bg-blue-600 text-white"
                    : "border"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={!meta.hasNextPage}
              onClick={() =>
                setMeta((prev) => ({ ...prev, page: prev.page + 1 }))
              }
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}