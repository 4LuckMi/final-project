import { Users, Ticket, TrendingUp, Activity } from "lucide-react";
import { useEffect } from "react";
import DashboardCard from "../../Component/admin/molecules/CardAdmin";
import { useApp } from "../../context/AppContext";

export default function Dashboard() {
    const { talents, bookings, fetchTalents, fetchBookings } = useApp();

    const activeTalents = talents.length;
    const activeBookings = bookings.filter((bk) => bk.status !== "REJECTED").length;
    const totalRevenue = bookings.reduce(
        (sum, b) => (b.status === "CONFIRMED" ? sum + b.totalPrice : sum),
        0
    );
    const averageRate =
        activeTalents > 0
            ? talents.reduce((sum, t) => sum + t.hourlyRate, 0) / activeTalents
            : 0;

    useEffect(() => {
        fetchTalents();
        fetchBookings();
    }, []);

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-end">
                <div>
                    <h2 className="text-4xl font-extrabold text-[#2D3748]">Dashboard</h2>
                    <p className="text-[#718096] mt-1 text-base font-medium">
                        Ringkasan aktivitas sistem talent EventTune.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard
                    title="Total Talent"
                    value={activeTalents}
                    icon={Users}
                    bgClass="bg-[#3182CE] shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
                />
                <DashboardCard
                    title="Booking Aktif"
                    value={activeBookings}
                    icon={Ticket}
                    bgClass="bg-gradient-to-br from-[#D4AF37] to-[#B7791F] shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
                />
                <DashboardCard
                    title="Pendapatan (Selesai)"
                    value={`Rp ${totalRevenue.toLocaleString("id-ID")}`}
                    icon={TrendingUp}
                    bgClass="bg-[#2D3748] shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
                />
                <DashboardCard
                    title="Rata-rata Tarif"
                    value={`Rp ${averageRate.toLocaleString("id-ID")}`}
                    icon={Activity}
                    bgClass="bg-white shadow-lg hover:shadow-xl transition-all hover:ring-2 ring-[#D4AF37]/50"
                    textClass="text-3xl font-extrabold text-[#B7791F]"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-lg border border-[#CBD5E0]">
                    <h3 className="font-bold text-xl mb-4 text-[#2D3748] border-b pb-2 border-[#E2E8F0]">
                        Booking Terbaru
                    </h3>
                    <div className="space-y-4">
                        {bookings
                            .slice()
                            .reverse()
                            .slice(0, 5)
                            .map((booking) => {
                                const talent = talents.find((t) => t.id === booking.talentId);
                                const statusClasses =
                                    booking.status === "WAITING PAYMENT"
                                        ? "bg-green-50 text-green-700 border-green-200"
                                        : booking.status === "PENDING"
                                        ? "bg-yellow-50 text-[#B7791F] border-yellow-200"
                                        : booking.status === "CONFIRMED"
                                        ? "bg-blue-50 text-blue-700 border-blue-200"
                                        : "bg-gray-50 text-gray-600 border-gray-200";

                                return (
                                    <div
                                        key={booking.id}
                                        className="flex items-center justify-between p-3 bg-white rounded-lg border hover:border-[#3182CE] transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-[#3182CE]/10 flex items-center justify-center text-[#3182CE] font-bold text-sm border border-[#3182CE]/20 flex-shrink-0">
                                                {talent?.name.charAt(0) || "U"}
                                            </div>
                                            <div>
                                                <p className="font-medium text-[#2D3748] truncate">
                                                    {booking.purpose}
                                                </p>
                                                <p className="text-xs text-[#718096]">
                                                    Client: {booking.clientName} | Talent:{" "}
                                                    {talent?.name || "N/A"}
                                                </p>
                                            </div>
                                        </div>
                                        <span
                                            className={`text-xs px-3 py-1 rounded-full font-semibold border ${statusClasses}`}
                                        >
                                            {booking.status}
                                        </span>
                                    </div>
                                );
                            })}
                        {bookings.length === 0 && (
                            <p className="text-[#A0AEC0] text-center py-4">
                                Belum ada data booking.
                            </p>
                        )}
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-lg border border-[#CBD5E0]">
                    <h3 className="font-bold text-xl mb-4 text-[#2D3748] border-b pb-2 border-[#E2E8F0]">
                        Talent Paling Diminati
                    </h3>
                    <div className="space-y-4">
                        {talents.slice(0, 3).map((talent) => (
                            <div
                                key={talent.id}
                                className="flex items-center gap-4 p-3 border border-[#E2E8F0] rounded-lg hover:border-[#3182CE] transition-colors bg-white"
                            >
                                <img
                                    src={
                                        talent.imageUrl ??
                                        "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6"
                                    }
                                    alt={talent.name}
                                    className="w-14 h-14 rounded-xl object-cover ring-2 ring-[#CBD5E0]/50 flex-shrink-0"
                                />
                                <div className="flex-1 min-w-0">
                                    <p className="font-bold text-[#2D3748] truncate">{talent.name}</p>
                                    <span className="inline-block px-2 py-0.5 text-xs font-semibold bg-gray-100 text-[#718096] rounded-full mt-1">
                                        {talent.category}
                                    </span>
                                </div>
                                <div className="ml-auto text-right flex-shrink-0">
                                    <p className="text-lg font-bold text-[#3182CE]">
                                        Rp {talent.hourlyRate.toLocaleString("id-ID")}
                                    </p>
                                    <p className="text-xs text-[#718096]">/jam</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}