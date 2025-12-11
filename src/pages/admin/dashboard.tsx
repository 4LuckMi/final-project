import { Users, Ticket, TrendingUp } from "lucide-react";
import { Activity } from "react";
import DashboardCard from "../../Component/admin/molecules/CardAdmin";
import { Talents } from "../../data/talent";
import { initial_Bookings } from "../../data/bookings";
export default function Dashboard() {
    const activeTalents = Talents.length;
    const activeBookings = initial_Bookings.filter(bk => bk.status === "Confirmed" || bk.status === "Pending").length;
    const totalRevenue = initial_Bookings.reduce((sum, b) => b.status === "Completed" ? sum + b.totalCost : sum, 0)

    return(
      <div className="space-y-8"> {/* Padding dan spacing diperbaiki */}
        
        {/* Header Dashboard */}
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-extrabold text-[#2D3748]">Dashboard</h2>
            <p className="text-[#718096] mt-1 text-base font-medium">Ringkasan aktivitas sistem talent EventTune.</p>
          </div>
        </div>

        {/* 1. Dashboard Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Total Talent (Primary Blue) */}
          <DashboardCard
            title="Total Talent"
            value={activeTalents}
            icon={Users}
            // Style yang lebih menonjol
            bgClass="bg-[#3182CE] shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
          />
          
          {/* Booking Aktif (Metallic Gold Gradient) */}
          <DashboardCard
            title="Booking Aktif"
            value={activeBookings}
            icon={Ticket}
            // Style Emas Premium
            bgClass="bg-gradient-to-br from-[#D4AF37] to-[#B7791F] shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
          />
          
          {/* Pendapatan (Revenue - Darker Theme) */}
          <DashboardCard
            title="Pendapatan (Selesai)"
            value={`Rp ${totalRevenue.toLocaleString('id-ID')}`}
            icon={TrendingUp}
            // Warna gelap yang elegan
            bgClass="bg-[#2D3748] shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
          />
          
          {/* Rata-rata Rate (Pastel White Accent) */}
          <DashboardCard
            title="Rata-rata Tarif" // Judul diperjelas
            value={Talents.length > 0 ? `Rp ${(Talents.reduce((a, b) => a + b.hourly_rate, 0) / Talents.length).toLocaleString('id-ID')}` : 'Rp 0'}
            icon={Activity}
            // Style Putih dengan Ring Accent Emas
            bgClass="bg-white shadow-lg hover:shadow-xl transition-all hover:ring-2 ring-[#D4AF37]/50"
            textClass="text-3xl font-extrabold text-[#B7791F]" // Teks nilai diubah ke warna Emas
          />
        </div>

        {/* 2. Dua Panel Bawah */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
          {/* Panel Booking Terbaru */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-[#CBD5E0]"> {/* Shadow ditingkatkan */}
            <h3 className="font-bold text-xl mb-4 text-[#2D3748] border-b pb-2 border-[#E2E8F0]">Booking Terbaru</h3>
            <div className="space-y-4">
              {initial_Bookings.slice(-5).reverse().map(booking => {
                const talent = Talents.find(t => t.id === booking.talentId);
                const statusClasses = 
                    booking.status === 'Confirmed' ? 'bg-green-50 text-green-700 border-green-200' :
                    booking.status === 'Pending' ? 'bg-yellow-50 text-[#B7791F] border-yellow-200' : // Warna kuning lebih cerah
                    'bg-gray-50 text-gray-600 border-gray-200';
                
                return (
                  <div key={booking.id} className="flex items-center justify-between p-3 bg-white rounded-lg border hover:border-[#3182CE] transition-colors">
                    <div className="flex items-center gap-3">
                        {/* Avatar */}
                      <div className="w-10 h-10 rounded-full bg-[#3182CE]/10 flex items-center justify-center text-[#3182CE] font-bold text-sm border border-[#3182CE]/20 flex-shrink-0">
                          {talent?.name.charAt(0) || 'U'}
                      </div>
                      {/* Info Booking */}
                      <div>
                        <p className="font-medium text-[#2D3748] truncate">{booking.eventName}</p>
                        <p className="text-xs text-[#718096]">Client: {booking.clientName} | Talent: {talent?.name || 'N/A'}</p>
                      </div>
                    </div>
                    {/* Status Badge */}
                    <span className={`text-xs px-3 py-1 rounded-full font-semibold border ${statusClasses}`}>
                      {booking.status}
                    </span>
                  </div>
                );
              })}
              {initial_Bookings.length === 0 && <p className="text-[#A0AEC0] text-center py-4">Belum ada data booking.</p>}
            </div>
          </div>

          {/* Panel Talent Terpopuler */}
          <div className="bg-white p-6 rounded-xl shadow-lg border border-[#CBD5E0]"> {/* Shadow ditingkatkan */}
              <h3 className="font-bold text-xl mb-4 text-[#2D3748] border-b pb-2 border-[#E2E8F0]">Talent Paling Diminati</h3>
              <div className="space-y-4"> {/* Spacing ditingkatkan */}
                      {Talents.slice(0, 3).map(talent => (
                          <div key={talent.id} className="flex items-center gap-4 p-3 border border-[#E2E8F0] rounded-lg hover:border-[#3182CE] transition-colors bg-white">
                              {/* Gambar */}
                              <img 
                                  src={talent.image_url} 
                                  alt={talent.name} 
                                  className="w-14 h-14 rounded-xl object-cover ring-2 ring-[#CBD5E0]/50 flex-shrink-0" // Gambar lebih besar dan rounded-xl
                              />
                              {/* Info */}
                              <div className="flex-1 min-w-0">
                                  <p className="font-bold text-[#2D3748] truncate">{talent.name}</p>
                                  <span className="inline-block px-2 py-0.5 text-xs font-semibold bg-gray-100 text-[#718096] rounded-full mt-1">
                                      {talent.category}
                                  </span>
                              </div>
                              {/* Rate */}
                              <div className="ml-auto text-right flex-shrink-0">
                                  <p className="text-lg font-bold text-[#3182CE]">Rp {talent.hourly_rate.toLocaleString('id-ID')}</p>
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