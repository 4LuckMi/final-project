import { Calendar, Filter } from "lucide-react";
import { useEffect, useState } from "react";
import { useBookingStore } from "../../store/bookingStore";
import type { Paging } from "../../store/types/api.types";
import { useTalentStore } from "../../store/talent.store";
export default function Bookings() {
    const { 
        Bookings,
        isLoading,
        error,
        fetchBooking,
        updateStatusBooking
    } = useBookingStore();
    
    const { talents, fetchTalent } = useTalentStore();

    // 1. Tambahkan state untuk filter status
    const [selectedStatus, setSelectedStatus] = useState<string>("");

    const [meta, setMeta] = useState<Paging>({
        page: 1,
        size: 5,
        totalItems: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
    });

    const loadBooking = async () => {
        try {
            // 2. Kirim selectedStatus sebagai argumen kedua sesuai definisi Zustand
            const res = await fetchBooking({
                page: meta.page,
                size: meta.size,
            } as any, selectedStatus || undefined);

            if (res.paging) {
                setMeta(prev => ({
                    ...prev,
                    totalItems: res.paging?.totalItems ?? prev.totalItems,
                    totalPages: res.paging?.totalPages ?? prev.totalPages,
                    hasPreviousPage: (res.paging?.page ?? 1) > 1,
                    hasNextPage: (res.paging?.page ?? 1) < (res.paging?.totalPages ?? 1),
                }));
            }
        } catch (errors) {
            console.log(errors);
        }
    };

    // Load talent sekali saja saat mount
    useEffect(() => {
        fetchTalent({ page: 1, size: 100 } as any);
    }, []);

    // 3. Trigger loadBooking ketika page, size, atau FILTER berubah
    useEffect(() => {
        loadBooking();
    }, [meta.page, meta.size, selectedStatus]);

    const handleUpdateStatus = async (id: number, status: "ACCEPTED" | "REJECTED") => {
        try {
            await updateStatusBooking(id, { status });
            await loadBooking();
        } catch {
            alert("Gagal update status booking");
        }
    };

    const handleFormatDate = (date: string) => {
        const dateObj = new Date(date);
        return dateObj.toLocaleDateString("id-ID", {
            year: "numeric", month: "long", day: "numeric",
        });
    }

    const getStatusColor = (status: string) => {
        switch (status) {
            case "WAITING PAYMENT": return 'bg-green-100 text-green-700 border-green-200';
            case "PENDING": return 'bg-[#FEFCBF] text-[#975A16] border-[#F6E05E]';
            case "CONFIRMED": return 'bg-blue-100 text-blue-700 border-blue-200';
            case "REJECTED": return 'bg-red-100 text-red-700 border-red-200';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="space-y-6 mx-10 my-10">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="font-bold text-[#2D3748] text-4xl">Tiket & Pemesanan</h2>
                    <p className="text-[#718096] text-sm">Manajemen penyewaan talent.</p>
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-gray-500 uppercase flex items-center gap-2">
                        <Filter size={14}/> Filter Status
                    </label>
                    <select 
                        value={selectedStatus}
                        onChange={(e) => {
                            setSelectedStatus(e.target.value);
                            setMeta(prev => ({ ...prev, page: 1 }));
                        }}
                        className="border border-[#CBD5E0] rounded-lg px-4 py-2 text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                    >
                        <option value="">Semua Status</option>
                        <option value="PENDING">Pending (Menunggu Persetujuan)</option>
                        <option value="CONFIRMED">Confirmed</option>
                        <option value="WAITING PAYMENT">Waiting Payment</option>
                        <option value="REJECTED">Rejected</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-[#CBD5E0] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[#F7FAFC] border-b border-[#E2E8F0]">
                            <tr>
                                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">No</th>
                                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Event & Klien</th>
                                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Talent</th>
                                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Waktu</th>
                                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Total Biaya</th>
                                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Status</th>
                                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {isLoading ? (
                                <tr><td colSpan={7} className="px-6 py-8 text-center text-gray-400">Memuat data...</td></tr>
                            ) : Bookings?.map((booking, index) => {
                                const talent = talents?.find(t => t.id === booking.talentId);
                                return (
                                    <tr key={booking.id} className="hover:bg-[#F7FAFC] transition-colors">
                                        <td className="px-6 py-4 font-medium text-[#2D3748]">
                                            {(meta.page - 1) * meta.size + index + 1}
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="font-medium text-[#2D3748]">{booking.purpose}</p>
                                            <p className="text-sm text-[#718096]">{booking.clientName}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            {talent ? (
                                                <div className="flex items-center gap-2">
                                                    <img src={talent.imageUrl ?? "https://via.placeholder.com/150"} className="w-6 h-6 rounded-full object-cover" alt="" />
                                                    <span className="text-sm text-[#2D3748]">{talent.name}</span>
                                                </div>
                                            ) : <span className="text-red-400 text-sm italic">Talent Tidak Ditemukan</span>}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col text-sm text-[#718096]">
                                                <span className="flex items-center gap-1"><Calendar size={12}/> {handleFormatDate(booking.orderDate)}</span>
                                                <span className="truncate max-w-[150px]">{booking.location}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-bold text-[#2D3748] ">
                                            Rp {booking.totalPrice.toLocaleString('id-ID')}
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(booking.status)}`}>
                                                {booking.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <div className="flex justify-center gap-2">
                                                {booking.status === "PENDING" ? (
                                                    <>
                                                        <button
                                                            onClick={() => handleUpdateStatus(booking.id, "ACCEPTED")}
                                                            className="px-3 py-1 text-xs font-semibold rounded bg-green-600 text-white hover:bg-green-700 transition-all active:scale-95"
                                                        >
                                                            Accept
                                                        </button>
                                                        <button
                                                            onClick={() => handleUpdateStatus(booking.id, "REJECTED")}
                                                            className="px-3 py-1 text-xs font-semibold rounded bg-red-600 text-white hover:bg-red-700 transition-all active:scale-95"
                                                        >
                                                            Reject
                                                        </button>
                                                    </>
                                                ) : (
                                                    <span className="text-xs text-gray-400 italic text-center">No Action</span>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                <div className="flex justify-between items-center p-4 border-t bg-[#F7FAFC]">
                    <p className="text-xs text-gray-500">Total: {meta.totalItems} Booking</p>
                    <div className="flex gap-2">
                        <button
                            disabled={!meta.hasPreviousPage || isLoading}
                            onClick={() => setMeta((prev) => ({ ...prev, page: prev.page - 1 }))}
                            className="px-3 py-1 border rounded bg-white disabled:opacity-50 text-sm hover:bg-gray-50"
                        >
                            Prev
                        </button>
                        <span className="px-3 py-1 text-sm font-bold bg-blue-600 text-white rounded shadow-sm">{meta.page}</span>
                        <button
                            disabled={!meta.hasNextPage || isLoading}
                            onClick={() => setMeta((prev) => ({ ...prev, page: prev.page + 1 }))}
                            className="px-3 py-1 border rounded bg-white disabled:opacity-50 text-sm hover:bg-gray-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}