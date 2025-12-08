import { Plus, Search, Eye, Edit2, Trash2, X, Calendar } from "lucide-react";
import { useState } from "react";
import { useApp } from "../../contexts/AppContext";
import type { Talent } from "../../store/types/talent";

export default function ManageTalent(){
    const { talents, bookings, addTalent, updateTalent, deleteTalent } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // State for Detail View
  const [viewTalent, setViewTalent] = useState<Talent | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Talent>>({
    id: '',
    name: '',
    description: '',
    hourly_rate: 0,
    category: '',
    image_url: '',
  });

  const handleOpenModal = (talent?: Talent) => {
    if (talent) {
      setEditingId(talent.id);
      setFormData(talent);
    } else {
      setEditingId(null);
      setFormData({
        id: '',
        name: '',
        description: '',
        hourly_rate: 0,
        category: '',
        image_url: `https://picsum.photos/id/${Math.floor(Math.random() * 1000)}/200/200` // Random image
      });
    }
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.category) return;

    if (editingId && formData.id) {
      updateTalent(formData as Talent);
    } else {
      addTalent({
        ...formData,
        id: Date.now().toString(),
      } as Talent);
    }
    setIsModalOpen(false);
  };

  const filteredTalents = talents.filter(t =>
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filter bookings for the selected talent in detail view
  const talentBookings = viewTalent 
    ? bookings
        .filter(b => b.talentId === viewTalent.id)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    : [];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#2D3748]">Daftar Talent</h2>
          <p className="text-[#718096] text-sm">Kelola data artis dan penampil.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="bg-[#3182CE] text-white px-4 py-2 rounded-lg hover:bg-[#2B6CB0] hover:shadow-lg transition-all flex items-center gap-2 border border-[#2c5282]"
        >
          <Plus size={18} />
          Tambah Talent
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0AEC0]" size={20} />
        <input
          type="text"
          placeholder="Cari nama atau keahlian..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2 bg-white border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none text-[#2D3748]"
        />
      </div>

      {/* Talents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTalents.map(talent => (
          <div key={talent.id} className="bg-white rounded-xl shadow-sm border border-[#CBD5E0] overflow-hidden hover:shadow-md transition-shadow group">
            <div className="relative h-48 bg-gray-200">
              <img src={talent.image_url} alt={talent.name} className="w-full h-full object-cover" />
              <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button
                   onClick={() => setViewTalent(talent)}
                   className="p-2 bg-white/90 rounded-full text-[#2D3748] hover:text-[#3182CE] shadow-sm border border-[#E2E8F0]"
                   title="Lihat Detail & Riwayat"
                 >
                   <Eye size={16} />
                 </button>
                 <button
                   onClick={() => handleOpenModal(talent)}
                   className="p-2 bg-white/90 rounded-full text-[#3182CE] hover:text-[#2B6CB0] shadow-sm border border-[#E2E8F0]"
                   title="Edit"
                 >
                   <Edit2 size={16} />
                 </button>
                 <button
                   onClick={() => deleteTalent(talent.id)}
                   className="p-2 bg-white/90 rounded-full text-red-600 hover:text-red-800 shadow-sm border border-[#E2E8F0]"
                   title="Hapus"
                 >
                   <Trash2 size={16} />
                 </button>
              </div>
            </div>
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <div>
                   <h3 className="font-bold text-lg text-[#2D3748]">{talent.name}</h3>
                   <p className="text-sm text-[#3182CE] font-medium">{talent.category}</p>
                </div>
              </div>
              <p className="text-[#4A5568] text-sm line-clamp-3 mb-4 min-h-[60px]">{talent.description}</p>
              <div className="pt-4 border-t border-[#E2E8F0] flex justify-between items-center">
                <span className="text-[#718096] text-xs font-medium">Rate per jam</span>
                <span className="font-bold text-[#2D3748]">Rp {talent.hourly_rate.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </div>
        ))}
        {filteredTalents.length === 0 && (
          <div className="col-span-full text-center py-12 text-[#A0AEC0] bg-white rounded-xl border border-dashed border-[#CBD5E0]">
            Tidak ada talent yang ditemukan.
          </div>
        )}
      </div>

      {/* Edit/Create Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-[#1A202C]/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-[#CBD5E0]">
            <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center sticky top-0 bg-white z-10">
              <h3 className="text-xl font-bold text-[#2D3748]">{editingId ? 'Edit Talent' : 'Tambah Talent Baru'}</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-[#A0AEC0] hover:text-[#2D3748]">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSave} className="p-6 space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[#2D3748] mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2D3748] mb-1">Keahlian (Specialty)</label>
                  <input
                    type="text"
                    required
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none"
                    placeholder="Contoh: Penyanyi, MC, Magician"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#2D3748] mb-1">Tarif per Jam (Rp)</label>
                <input
                  type="number"
                  required
                  min="0"
                  value={formData.hourly_rate}
                  onChange={e => setFormData({ ...formData, hourly_rate: Number(e.target.value) })}
                  className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                   <label className="block text-sm font-medium text-[#2D3748]">Bio / Deskripsi</label>
                </div>
                <textarea
                  rows={4}
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none"
                  placeholder="Deskripsi singkat tentang talent..."
                />
              </div>
              <div className="pt-4 flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-[#2D3748] hover:bg-gray-100 rounded-lg transition-colors border border-[#CBD5E0]"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-[#D4AF37] to-[#B7791F] text-white rounded-lg hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all font-medium border border-[#B7791F]"
                >
                  Simpan Talent
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Detail / History Modal */}
      {viewTalent && (
        <div className="fixed inset-0 bg-[#1A202C]/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-[#CBD5E0]">
                {/* Header */}
                <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center bg-[#F7FAFC]">
                    <h3 className="text-xl font-bold text-[#2D3748]">Detail Talent & Riwayat</h3>
                    <button onClick={() => setViewTalent(null)} className="text-[#A0AEC0] hover:text-[#2D3748]">
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 overflow-y-auto">
                    {/* Profile Section */}
                    <div className="flex flex-col md:flex-row gap-6 mb-8">
                        <img src={viewTalent.image_url} alt={viewTalent.name} className="w-32 h-32 rounded-xl object-cover shadow-md ring-4 ring-[#E2E8F0]" />
                        <div className="flex-1">
                            <h2 className="text-2xl font-bold text-[#2D3748] mb-1">{viewTalent.name}</h2>
                            <p className="text-[#3182CE] font-medium mb-3">{viewTalent.category}</p>
                            <p className="text-[#4A5568] text-sm mb-4 leading-relaxed">{viewTalent.description}</p>
                            <div className="flex flex-wrap gap-3 text-sm">
                                <div className="bg-[#EDF2F7] px-3 py-1 rounded-full text-[#2D3748] font-medium border border-[#CBD5E0]">
                                    Rate: Rp {viewTalent.hourly_rate.toLocaleString('id-ID')}/jam
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Booking History Section */}
                    <div className="mb-2 flex items-center gap-2">
                        <Calendar size={20} className="text-[#3182CE]" />
                        <h4 className="text-lg font-bold text-[#2D3748]">Riwayat Booking</h4>
                    </div>
                    
                    <div className="border border-[#CBD5E0] rounded-xl overflow-hidden shadow-sm">
                        <table className="w-full text-left">
                            <thead className="bg-[#F7FAFC] border-b border-[#E2E8F0]">
                                <tr>
                                    <th className="px-5 py-3 text-xs font-semibold text-[#4A5568] uppercase tracking-wider">Tanggal</th>
                                    <th className="px-5 py-3 text-xs font-semibold text-[#4A5568] uppercase tracking-wider">Event</th>
                                    <th className="px-5 py-3 text-xs font-semibold text-[#4A5568] uppercase tracking-wider">Klien</th>
                                    <th className="px-5 py-3 text-xs font-semibold text-[#4A5568] uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0]">
                                {talentBookings.map(booking => (
                                    <tr key={booking.id} className="hover:bg-[#F7FAFC] transition-colors">
                                        <td className="px-5 py-3 text-sm text-[#2D3748] whitespace-nowrap">{booking.date}</td>
                                        <td className="px-5 py-3 text-sm text-[#2D3748] font-medium">{booking.eventName}</td>
                                        <td className="px-5 py-3 text-sm text-[#718096]">{booking.clientName}</td>
                                        <td className="px-5 py-3">
                                            <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${
                                                booking.status === 'Confirmed' ? 'bg-green-100 text-green-700 border-green-200' :
                                                booking.status === 'Completed' ? 'bg-blue-100 text-blue-700 border-blue-200' :
                                                booking.status === 'Cancelled' ? 'bg-red-100 text-red-700 border-red-200' :
                                                'bg-[#FEFCBF] text-[#975A16] border-[#F6E05E]'
                                            }`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {talentBookings.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className="px-5 py-8 text-center text-[#A0AEC0]">
                                            Belum ada riwayat booking untuk talent ini.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                <div className="p-4 bg-[#F7FAFC] border-t border-[#E2E8F0] flex justify-end">
                    <button
                      onClick={() => setViewTalent(null)}
                      className="px-4 py-2 bg-white border border-[#CBD5E0] text-[#2D3748] rounded-lg hover:bg-gray-50 transition-colors shadow-sm font-medium"
                    >
                      Tutup
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  );
};