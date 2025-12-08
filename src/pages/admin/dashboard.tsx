import { Users, Ticket, TrendingUp } from "lucide-react";
import { Activity, useState } from "react";
import DashboardCard from "../../Component/admin/dashboardCard";
import { talents } from "../../data/talent";
import type { Talent } from "../../store/types/talent";
import { bookings } from "../../data/bookings";

export default function Dashboard() {
    const activeTalents = talents.length;
    const activeBookings = bookings.filter(bk => bk.status === "Confirmed" || bk.status === "Pending").length;
    const totalRevenue = bookings.reduce((sum, b) => b.status === "Completed" ? sum + b.totalCost : sum, 0)

    return(
        <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-[#2D3748]">Dashboard</h2>
          <p className="text-[#718096] mt-1 text-sm font-medium">Ringkasan aktivitas sistem talent.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Prime Blue */}
        <DashboardCard
          title="Total Talent"
          value={activeTalents}
          icon={Users}
          bgClass="bg-[#2B6CB0]"
        />
        {/* Metallic Gold */}
        <DashboardCard
          title="Booking Aktif"
          value={activeBookings}
          icon={Ticket}
          bgClass="bg-gradient-to-br from-[#D4AF37] to-[#B7791F]"
        />
        {/* Metallic Silver/Steel */}
        <DashboardCard
          title="Pendapatan (Selesai)"
          value={`Rp ${totalRevenue.toLocaleString('id-ID')}`}
          icon={TrendingUp}
          bgClass="bg-[#4A5568]"
        />
        {/* Pastel White */}
        <DashboardCard
          title="Rata-rata Rate"
          value={talents.length > 0 ? `Rp ${(talents.reduce((a, b) => a + b.hourly_rate, 0) / talents.length).toLocaleString('id-ID')}` : 0}
          icon={Activity}
          bgClass="bg-white border border-[#CBD5E0]"
          textClass="text-[#2D3748]"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-[#CBD5E0]">
          <h3 className="font-bold text-lg mb-4 text-[#2D3748]">Booking Terbaru</h3>
          <div className="space-y-4">
            {bookings.slice(-5).reverse().map(booking => {
              const talent = talents.find(t => t.id === Number(booking.talentId));
              return (
                <div key={booking.id} className="flex items-center justify-between p-3 bg-[#F7FAFC] rounded-lg border border-[#E2E8F0]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#3182CE]/10 flex items-center justify-center text-[#3182CE] font-bold text-sm border border-[#3182CE]/20">
                       {talent?.name.charAt(0) || 'U'}
                    </div>
                    <div>
                      <p className="font-medium text-[#2D3748]">{booking.eventName}</p>
                      <p className="text-xs text-[#718096]">{booking.clientName} • {talent?.name}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                    booking.status === 'Confirmed' ? 'bg-green-100 text-green-700' :
                    booking.status === 'Pending' ? 'bg-[#FEFCBF] text-[#975A16]' :
                    'bg-gray-100 text-gray-600'
                  }`}>
                    {booking.status}
                  </span>
                </div>
              );
            })}
            {bookings.length === 0 && <p className="text-[#A0AEC0] text-center py-4">Belum ada data booking.</p>}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-[#CBD5E0]">
            <h3 className="font-bold text-lg mb-4 text-[#2D3748]">Talent Terpopuler</h3>
            <div className="space-y-3">
                 {talents.slice(0, 3).map(talent => (
                     <div key={talent.id} className="flex items-center gap-4 p-3 border border-[#E2E8F0] rounded-lg hover:border-[#3182CE] transition-colors bg-[#F7FAFC]">
                         <img src={talent.image_url} alt={talent.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-[#CBD5E0]" />
                         <div>
                             <p className="font-medium text-[#2D3748]">{talent.name}</p>
                             <p className="text-sm text-[#718096]">{talent.category}</p>
                         </div>
                         <div className="ml-auto">
                             <span className="text-sm font-bold text-[#3182CE]">Rp {talent.hourly_rate.toLocaleString('id-ID')}/jam</span>
                         </div>
                     </div>
                 ))}
            </div>
        </div>
      </div>
    </div>
    )
}