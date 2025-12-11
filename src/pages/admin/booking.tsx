import { Plus, Calendar, Clock, CheckCircle, XCircle, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "../../contexts/AppContext";
import type { Booking, BookingStatus } from "../../store/types/booking";

export default function Bookings(){
    const { bookings, talents, addBooking, updateBookingStatus } = useApp();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState<Partial<Booking>>({
        id: '',
        talentId: '',
        clientName: '',
        eventName: '',
        date: '',
        durationHours: 1,
        totalCost: 1,
        status: "Pending"
    });

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        const selectedTalent = talents.find(t => t.id === formData.talentId);
        if (!selectedTalent) return;

        const totalCost = selectedTalent.hourly_rate * (formData.durationHours || 1);

        const newBooking: Booking = {
        id: Date.now().toString(),
        talentId: formData.talentId!,
        clientName: formData.clientName!,
        eventName: formData.eventName!,
        date: formData.date!,
        durationHours: formData.durationHours!,
        totalCost: totalCost,
        status: "Pending",
        };

        addBooking(newBooking);
        
        setIsModalOpen(false);
        setFormData({
        talentId: '',
        clientName: '',
        eventName: '',
        date: '',
        durationHours: 1,
        status: "Pending"
        });
    };

    const getStatusColor = (status: BookingStatus) => {
        switch (status) {
        case "Confirmed": return 'bg-green-100 text-green-700 border-green-200';
        case "Pending": return 'bg-[#FEFCBF] text-[#975A16] border-[#F6E05E]';
        case "Completed": return 'bg-blue-100 text-blue-700 border-blue-200';
        case "Cancelled": return 'bg-red-100 text-red-700 border-red-200';
        default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="space-y-6 mx-10">
        <div className="flex justify-between items-center">
            <div>
            <h2 className="font-bold text-[#2D3748] text-4xl">Tiket & Booking</h2>
            <p className="text-[#718096] text-sm">Manajemen penyewaan talent.</p>
            </div>
            <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#3182CE] text-white px-4 py-2 rounded-lg hover:bg-[#2B6CB0] hover:shadow-lg transition-all flex items-center gap-2 border border-[#2c5282]"
            >
            <Plus size={18} />
            Buat Booking Baru
            </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-[#CBD5E0] overflow-hidden">
            <div className="overflow-x-auto">
            <table className="w-full text-left">
                <thead className="bg-[#F7FAFC] border-b border-[#E2E8F0]">
                <tr>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Event & Klien</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Talent</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Waktu</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Total Biaya</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Status</th>
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase text-right">Aksi</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                {bookings.map(booking => {
                    const talent = talents.find(t => t.id === booking.talentId);
                    return (
                    <tr key={booking.id} className="hover:bg-[#F7FAFC] transition-colors">
                        <td className="px-6 py-4">
                        <p className="font-medium text-[#2D3748]">{booking.eventName}</p>
                        <p className="text-sm text-[#718096]">{booking.clientName}</p>
                        </td>
                        <td className="px-6 py-4">
                        {talent ? (
                            <div className="flex items-center gap-2">
                            <img src={talent.image_url} className="w-6 h-6 rounded-full" alt="" />
                            <span className="text-sm text-[#2D3748]">{talent.name}</span>
                            </div>
                        ) : <span className="text-red-400 text-sm">Talent Deleted</span>}
                        </td>
                        <td className="px-6 py-4">
                        <div className="flex flex-col text-sm text-[#718096]">
                            <span className="flex items-center gap-1"><Calendar size={12}/> {booking.date}</span>
                            <span className="flex items-center gap-1"><Clock size={12}/> {booking.durationHours} Jam</span>
                        </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-[#2D3748]">
                        Rp {booking.totalCost.toLocaleString('id-ID')}
                        </td>
                        <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
                            {booking.status}
                        </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                        {booking.status === "Pending" && (
                            <div className="flex justify-end gap-2">
                            <button
                                onClick={() => updateBookingStatus(booking.id, "Confirmed")}
                                title="Konfirmasi"
                                className="p-1 text-green-600 hover:bg-green-100 rounded"
                            >
                                <CheckCircle size={18} />
                            </button>
                            <button
                                onClick={() => updateBookingStatus(booking.id, "Cancelled")}
                                title="Batalkan"
                                className="p-1 text-red-600 hover:bg-red-100 rounded"
                            >
                                <XCircle size={18} />
                            </button>
                            </div>
                        )}
                        {booking.status === "Completed" && (
                            <button
                            onClick={() => updateBookingStatus(booking.id, "Completed")}
                            className="text-xs bg-[#3182CE]/10 text-[#3182CE] px-2 py-1 rounded hover:bg-[#3182CE]/20 font-medium border border-[#3182CE]/20"
                            >
                            Selesaikan
                            </button>
                        )}
                        </td>
                    </tr>
                    );
                })}
                {bookings.length === 0 && (
                    <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-[#A0AEC0]">Belum ada data booking.</td>
                    </tr>
                )}
                </tbody>
            </table>
            </div>
        </div>

        {/* Add Booking Modal */}
        {isModalOpen && (
            <div className="fixed inset-0 bg-[#1A202C]/70 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-2xl w-full max-w-lg border border-[#CBD5E0]">
                <div className="p-6 border-b border-[#E2E8F0] flex justify-between items-center">
                <h3 className="text-xl font-bold text-[#2D3748]">Booking Talent Baru</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-[#A0AEC0] hover:text-[#2D3748]">
                    <X size={24} />
                </button>
                </div>
                
                <form onSubmit={handleSave} className="p-6 space-y-4">
                <div>
                    <label className="block text-sm font-medium text-[#2D3748] mb-1">Pilih Talent</label>
                    <select
                    required
                    value={formData.talentId}
                    onChange={e => setFormData({ ...formData, talentId: e.target.value })}
                    className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none bg-white"
                    >
                    <option value="">-- Pilih Talent --</option>
                    {talents.map(t => (
                        <option key={t.id} value={t.id}>
                        {t.name} - Rp {t.hourly_rate.toLocaleString()}/jam
                        </option>
                    ))}
                    </select>
                    {talents.length === 0 && <p className="text-xs text-red-500 mt-1">Tambahkan talent terlebih dahulu.</p>}
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#2D3748] mb-1">Nama Klien / Perusahaan</label>
                    <input
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={e => setFormData({ ...formData, clientName: e.target.value })}
                    className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-[#2D3748] mb-1">Nama Acara</label>
                    <input
                    type="text"
                    required
                    value={formData.eventName}
                    onChange={e => setFormData({ ...formData, eventName: e.target.value })}
                    className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none"
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                    <label className="block text-sm font-medium text-[#2D3748] mb-1">Tanggal</label>
                    <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={e => setFormData({ ...formData, date: e.target.value })}
                        className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none"
                    />
                    </div>
                    <div>
                    <label className="block text-sm font-medium text-[#2D3748] mb-1">Durasi (Jam)</label>
                    <input
                        type="number"
                        min="1"
                        required
                        value={formData.durationHours}
                        onChange={e => setFormData({ ...formData, durationHours: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none"
                    />
                    </div>
                </div>

                <div className="bg-[#F7FAFC] p-4 rounded-lg flex justify-between items-center border border-[#E2E8F0]">
                    <span className="text-sm font-medium text-[#718096]">Estimasi Biaya:</span>
                    <span className="text-lg font-bold text-[#D4AF37]">
                    Rp {formData.talentId && formData.durationHours 
                        ? ((talents.find(t => t.id === formData.talentId)?.hourly_rate || 0) * formData.durationHours).toLocaleString('id-ID') 
                        : '0'}
                    </span>
                </div>

                <div className="pt-2 flex gap-3 justify-end">
                    <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 text-[#2D3748] hover:bg-gray-100 rounded-lg transition-colors"
                    >
                    Batal
                    </button>
                    <button
                    type="submit"
                    disabled={!formData.talentId}
                    className="px-6 py-2 bg-gradient-to-r from-[#D4AF37] to-[#B7791F] text-white rounded-lg hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed border border-[#B7791F]"
                    >
                    Buat Tiket
                    </button>
                </div>
                </form>
            </div>
            </div>
        )}
        </div>
    );
};