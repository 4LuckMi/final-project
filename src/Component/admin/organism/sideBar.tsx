import { Hexagon, LayoutDashboard, Users, Ticket, Wallet, Shield, UserCircle, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import { useApp } from "../../../contexts/AppContext";

export default function SideBar() {
    const navigate = useNavigate();
    const {user, logout} = useApp();

    const handleLogout = () => {
        logout();
        console.log("anda sudah log out");
        
        navigate('/login');
    }


    const navClass = ({ isActive }: { isActive: boolean }) =>  
        `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 font-medium ${
      isActive
        ? 'bg-gradient-to-r from-[#D4AF37] to-[#B7791F] text-white shadow-lg shadow-[#D4AF37]/20 border border-[#F6E05E]/30'
        : 'text-[#A0AEC0] hover:bg-white/5 hover:text-[#E2E8F0]'
    }`;
    return(
        <div className="w-64 bg-[#1A202C] h-screen flex flex-col text-white fixed left-0 top-0 border-r border-[#4A5568] shadow-2xl z-20">
      <div className="p-6 flex items-center gap-3 border-b border-[#4A5568]">
        <Hexagon className="w-8 h-8 text-[#D4AF37] fill-[#D4AF37]/20" />
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#E2E8F0]">TalentFlow</h1>
          <p className="text-xs text-[#A0AEC0] uppercase tracking-wider font-semibold mt-1">
            {user?.role === 'super_admin' ? 'Super Admin' : 'Admin Panel'}
          </p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        <NavLink to="/dashboard" className={navClass}>
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>
        
        <div className="pt-4 pb-2 px-4 text-xs font-bold text-[#718096] uppercase tracking-wider">
          Main Menu
        </div>
        
        <NavLink to="/talents" className={navClass}>
          <Users size={20} />
          <span>Manajemen Talent</span>
        </NavLink>
        <NavLink to="/bookings" className={navClass}>
          <Ticket size={20} />
          <span>Tiket & Booking</span>
        </NavLink>
        <NavLink to="/transactions" className={navClass}>
          <Wallet size={20} />
          <span>Transaksi</span>
        </NavLink>

        <div className="pt-4 pb-2 px-4 text-xs font-bold text-[#718096] uppercase tracking-wider">
          System
        </div>

        <NavLink to="/admins" className={navClass}>
          <Shield size={20} />
          <span>Admin Accounts</span>
        </NavLink>

        {/* Only Super Admin can see User List */}
        {user?.role === 'super_admin' && (
          <NavLink to="/users" className={navClass}>
            <UserCircle size={20} />
            <span>User List</span>
          </NavLink>
        )}
      </nav>

      <div className="p-4 border-t border-[#4A5568]">
        <div className="mb-4 px-2 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center text-[#1A202C] font-bold">
            {user?.name.charAt(0)}
          </div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-[#A0AEC0] truncate">@{user?.username}</p>
          </div>
        </div>
        <button
          onClick={() => handleLogout()}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-[#FC8181] hover:bg-red-900/20 transition-colors border border-transparent hover:border-red-900/30"
        >
          <LogOut size={20} />
          <span>Keluar</span>
        </button>
      </div>
    </div>
    )
}