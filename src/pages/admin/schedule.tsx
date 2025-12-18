import { CalendarRange, Filter, Plus, Search, Briefcase, Edit3, X, Trash2, Coffee } from "lucide-react";
import { useState } from "react";
import { useTalentStore } from "../../store/talent.store";
import { useBookingStore } from "../../store/bookingStore";
export default function SchedulePage() {
    const [isModealOpen, setIsModalOpen] = useState(false);
    const { talents } = useTalentStore();
    const { Bookings } = useBookingStore();
    
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#2D3748] flex items-center gap-2">
            <CalendarRange className="text-[#D4AF37]" />
            Manajemen Jadwal
          </h2>
        </div>

        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Filter size={16} className="text-[#A0AEC0]" />
            </div>
            <select className="w-full pl-10 pr-4 py-2 border border-[#CBD5E0] rounded-lg text-sm bg-white focus:ring-2 focus:ring-[#3182CE] outline-none appearance-none">
              <option>Semua Talent (Filter)</option>
              <option>Talent A</option>
              <option>Talent B</option>
            </select>
          </div>

          <button 
            className="bg-[#3182CE] text-white px-4 py-2 rounded-lg hover:bg-[#2B6CB0] transition-all flex items-center gap-2 shadow-sm font-medium"
            onClick={() => setIsModalOpen(true)}>
            <Plus size={18} />
            Tambah Jadwal
          </button>
        </div>
      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white rounded-xl shadow-sm border border-[#CBD5E0] overflow-hidden">
        <div className="p-4 border-b border-[#E2E8F0] bg-[#F7FAFC]">
          <div className="relative max-w-sm">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0AEC0]"
              size={16}
            />
            <input
              type="text"
              placeholder="Cari Event atau Keterangan..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-[#E2E8F0]">
              <tr>
                <th className="px-6 py-3 text-xs font-bold text-[#4A5568] uppercase">Tipe</th>
                <th className="px-6 py-3 text-xs font-bold text-[#4A5568] uppercase">Judul</th>
                <th className="px-6 py-3 text-xs font-bold text-[#4A5568] uppercase">Talent</th>
                <th className="px-6 py-3 text-xs font-bold text-[#4A5568] uppercase">Waktu</th>
                <th className="px-6 py-3 text-xs font-bold text-[#4A5568] uppercase">Status</th>
                <th className="px-6 py-3 text-xs font-bold text-[#4A5568] uppercase text-right">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#E2E8F0]">
              <tr className="hover:bg-blue-50/50 cursor-pointer transition-colors group">
                <td className="px-6 py-4">
                  <span className="flex items-center gap-2 text-blue-600 bg-blue-50 px-2 py-1 rounded-md text-xs font-bold border border-blue-100 w-fit">
                    <Briefcase size={12} /> Job
                  </span>
                </td>
                <td className="px-6 py-4">
                  <p className="font-bold text-[#2D3748]">Event Wedding</p>
                  <p className="text-xs text-[#718096]">Jakarta</p>
                </td>
                <td className="px-6 py-4 text-sm font-medium text-[#4A5568]">
                  Talent A
                </td>
                <td className="px-6 py-4 text-sm text-[#4A5568]">
                  12 Jan 2025
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 rounded text-xs font-bold text-green-600 bg-green-100">
                    Confirmed
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="text-[#A0AEC0] group-hover:text-[#3182CE]">
                    <Edit3 size={16} />
                  </button>
                </td>
              </tr>

              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-[#A0AEC0]">
                  Tidak ada jadwal ditemukan.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ================= MODAL ================= */}
      {isModealOpen && (
        <div className="fixed inset-0 bg-[#1A202C]/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
        <div className="bg-white rounded-2xl w-full max-w-lg border border-[#CBD5E0] shadow-2xl flex flex-col max-h-[90vh]">
          <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center bg-[#F7FAFC] rounded-t-2xl">
            <h3 className="text-xl font-bold text-[#2D3748]">
              Detail Jadwal
            </h3>
            <button 
            onClick={() => setIsModalOpen(false)}>
                <X size="14"/>
            </button>
          </div>
          <div className="p-6 space-y-4 overflow-y-auto">
             <div>
                <select
                    required
                    className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] outline-none disabled:bg-gray-100 disabled:text-gray-500"
                >
                    <option value="">-- Pilih Talent --</option>
                    {talents?.map(t => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                    ))}
                </select>
            </div>
            <input
              type="text"
              placeholder="Nama Event"
              className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE]"
            />

            <input
              type="date"
              className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE]"
            />
          </div>

          <div className="p-6 border-t border-[#E2E8F0] flex justify-between">
            <button className="text-red-500 hover:text-red-700 p-2 rounded hover:bg-red-50">
              <Trash2 size={20} />
            </button>
            <button className="px-4 py-2 bg-gradient-to-r from-[#D4AF37] to-[#B7791F] text-white rounded-lg">
              Simpan
            </button>
          </div>

        </div>
      </div>
      )}

    </div>
  );
}