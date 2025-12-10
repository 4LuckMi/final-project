import { AlertCircle, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function NotFound() {
    const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F7FAFC] flex flex-col items-center justify-center p-4 text-center">
      <div className="bg-white p-10 rounded-2xl shadow-xl border border-[#CBD5E0] max-w-md w-full flex flex-col items-center transform transition-all hover:scale-[1.01]">
        <div className="w-24 h-24 bg-[#FEFCBF] rounded-full flex items-center justify-center mb-6 shadow-inner ring-4 ring-[#FEFCBF]/50">
          <AlertCircle className="w-12 h-12 text-[#D4AF37]" />
        </div>
        
        <h1 className="text-6xl font-bold text-[#1A202C] mb-2 tracking-tighter">404</h1>
        <h2 className="text-xl font-bold text-[#2D3748] mb-4">Halaman Tidak Ditemukan</h2>
        
        <p className="text-[#718096] mb-8 leading-relaxed">
          Maaf, halaman yang Anda tuju mungkin rusak, telah dipindahkan, atau tidak tersedia di sistem ini.
        </p>

        <button
          onClick={() => navigate('/dashboard')}
          className="w-full px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B7791F] text-white rounded-xl hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all font-bold border border-[#B7791F] flex items-center justify-center gap-2 group"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
          Kembali ke Dashboard
        </button>
        
        <div className="mt-6 pt-6 border-t border-[#E2E8F0] w-full">
            <p className="text-xs text-[#A0AEC0] font-medium">TalentFlow Management System</p>
        </div>
      </div>
    </div>
  );
}