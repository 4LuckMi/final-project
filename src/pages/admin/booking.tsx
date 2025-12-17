import { Calendar, LocationEdit } from "lucide-react";
import { useEffect, useState } from "react";
import type { BookingResponse } from "../../store/types/booking";
import { useBookingStore } from "../../store/bookingStore";
import type { Paging } from "../../store/types/api.types";
import { useTalentStore } from "../../store/talent.store";

export default function Bookings(){
    const { 
        Bookings,
        isLoading,
        error,
        fetchBooking,
        updateStatusBooking
   } = useBookingStore();
    const { talents, fetchTalent } = useTalentStore();
    const [meta, setMeta] = useState<Paging>({
        page: 1,
        size: 5,
        totalItems: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
    })

    const loadBooking = async () => {
        try {
            const res = await fetchBooking({
                page: meta.page,
                size: meta.size,
                totalItems: 0,
                totalPages: 0,
                hasNextPage: false,
                hasPreviousPage: false,
            })
            console.log("PAGING FROM API:", res.paging);

            if (res.paging) {
                setMeta((prev) => ({
                ...prev,
                ...res.paging,
                }));
            }
        } catch (errors) {
            console.log(errors);
        }
    }

    const handleUpdateStatus = async (
        id: number,
        status: "ACCEPTED" | "REJECTED"
        ) => {
        try {
            await updateStatusBooking(id, { status });
            await loadBooking(); // optional tapi aman
        } catch {
            alert("Gagal update status booking");
        }
    };

    const handleFormatDate = (date: string) => {
        const dateObj = new Date(date);
        const options: Intl.DateTimeFormatOptions = {
            year: "numeric",
            month: "long",
            day: "numeric",
        };
        return dateObj.toLocaleDateString("id-ID", options);
    }

    useEffect(() => {
        loadBooking();
        talents;
    }, [meta.page, meta.size])

    const getStatusColor = (status: BookingResponse["status"]) => {
        switch (status) {
        case "Confirmed": return 'bg-green-100 text-green-700 border-green-200';
        case "PENDING": return 'bg-[#FEFCBF] text-[#975A16] border-[#F6E05E]';
        case "Completed": return 'bg-blue-100 text-blue-700 border-blue-200';
        case "Cancelled": return 'bg-red-100 text-red-700 border-red-200';
        default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="space-y-6 mx-10">
        <div className="flex justify-between items-center">
            <div>
            <h2 className="font-bold text-[#2D3748] text-4xl">Tiket & Pemesanan</h2>
            <p className="text-[#718096] text-sm">Manajemen penyewaan talent.</p>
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
                    <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase text-center">Aksi</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                {Bookings?.map(booking => {
                    const talent = talents?.find(t => t.id === booking.talentId);
                    return (
                    <tr key={booking.id} className="hover:bg-[#F7FAFC] transition-colors">
                        <td className="px-6 py-4 font-medium text-[#2D3748]">
                            {booking.id + 1}
                        </td>
                        <td className="px-6 py-4">
                        <p className="font-medium text-[#2D3748]">{booking.purpose}</p>
                        <p className="text-sm text-[#718096]">{booking.clientName}</p>
                        </td>
                        <td className="px-6 py-4">
                        {talent ? (
                            <div className="flex items-center gap-2">
                            <img src={talent.imageUrl ?? 
                                "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6"} className="w-6 h-6 rounded-full" alt="" />
                            <span className="text-sm text-[#2D3748]">{talent.name}</span>
                            </div>
                        ) : <span className="text-red-400 text-sm">Talent Deleted</span>}
                        </td>
                        <td className="px-6 py-4">
                        <div className="flex flex-col text-sm text-[#718096]">
                            <span className="flex items-center gap-1"><Calendar size={12}/> {handleFormatDate(booking.orderDate)}</span>
                            <span className="flex items-center gap-1"><LocationEdit size={12}/> {booking.location} - </span>
                        </div>
                        </td>
                        <td className="px-6 py-4 font-medium text-[#2D3748]">
                        Rp {booking.totalPrice.toLocaleString('id-ID')}
                        </td>
                        <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`}>
                            {booking.status}
                        </span>
                        </td>
                        <td className="px-6 py-4 text-left">
                            {booking.status === "PENDING" ? (
                                <div className="flex justify-end gap-2">
                                <button
                                    onClick={() => handleUpdateStatus(booking.id, "ACCEPTED")}
                                    className="px-3 py-1 text-xs font-semibold rounded bg-green-600 text-white hover:bg-green-700"
                                >
                                    Accept
                                </button>

                                <button
                                    onClick={() => handleUpdateStatus(booking.id, "REJECTED")}
                                    className="px-3 py-1 text-xs font-semibold rounded bg-red-600 text-white hover:bg-red-700"
                                >
                                    Reject
                                </button>
                                </div>
                            ) : (
                                <span className="text-xs text-gray-400 italic">
                                Tidak ada aksi
                                </span>
                            )}
                        </td>
                    </tr>
                    );
                })}
                {Bookings?.length === 0 && (
                    <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-[#A0AEC0]">Belum ada data booking.</td>
                    </tr>
                )}
                </tbody>
            </table>
            {/* PAGINATION */}
            {meta.totalPages >= 1 && (
            <div className="flex justify-end items-center gap-2 p-4 border-t">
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
        </div>
    );
};