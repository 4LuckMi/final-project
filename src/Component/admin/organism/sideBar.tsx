import { useState } from 'react';
import { useNavigate, NavLink } from 'react-router-dom';
import { useAuthStore } from '../../../store/auth.store'; // Sesuaikan path store Anda
// Import icons yang dibutuhkan
import { Hexagon, LayoutDashboard, Users, Ticket, Wallet, Shield, UserCircle, LogOut, Menu, X } from 'lucide-react';

export default function SideBar() {
    const navigate = useNavigate();
    const { user, logout } = useAuthStore();
    const [isMenuOpen, setIsMenuOpen] = useState(false); 

    const handleLogout = () => {
        logout();
        navigate('/login');
    }

    const handleNavigation = () => {
        setIsMenuOpen(false);
    };

    const navClass = ({ isActive }: { isActive: boolean }) =>
        `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-300 font-medium ${
            isActive
                ? 'bg-gradient-to-r from-[#D4AF37] to-[#B7791F] text-white shadow-lg shadow-[#D4AF37]/20 border border-[#F6E05E]/30'
                : 'text-[#A0AEC0] hover:bg-white/5 hover:text-[#E2E8F0]'
        }`;

    return (
        <>

            <div className="lg:hidden fixed top-0 left-0 p-4 z-40">
                <button
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                    className="p-2 bg-[#1A202C] text-[#D4AF37] rounded-lg shadow-xl border border-[#4A5568]"
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {isMenuOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-20 lg:hidden"
                    onClick={() => setIsMenuOpen(false)}
                />
            )}

            <div
                className={`
                    w-64 bg-[#1A202C] h-screen flex flex-col text-white 
                    fixed left-0 top-0 border-r border-[#4A5568] shadow-2xl z-30
                    transition-transform duration-300
                    
                    /* Desktop: Selalu terlihat */
                    lg:translate-x-0
                    
                    /* Mobile: Menyembunyikan/Menampilkan */
                    ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} 
                `}
            >
                <div className="p-6 flex items-center gap-3 border-b border-[#4A5568]">
                    {/* ... (Konten logo dan judul Anda) ... */}
                    <Hexagon className="w-8 h-8 text-[#D4AF37] fill-[#D4AF37]/20" />
                    <div>
                        <h1 className="text-xl font-bold tracking-tight text-[#E2E8F0]">EventTune</h1>
                        <p className="text-xs text-[#A0AEC0] uppercase tracking-wider font-semibold mt-1">
                            {user?.role === 'ROLE_SUPERADMIN' ? 'Super Admin' : 'Admin Panel'}
                        </p>
                    </div>
                </div>

                {/* Navigasi Utama */}
                <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                    {/* Tambahkan onClick handler untuk mobile navigation */}
                    <NavLink to="/dashboard" className={navClass} onClick={handleNavigation}>
                        <LayoutDashboard size={20} />
                        <span>Tampilan Data</span>
                    </NavLink>

                    <div className="pt-4 pb-2 px-4 text-xs font-bold text-[#718096] uppercase tracking-wider">
                        Menu Utama
                    </div>

                    <NavLink to="/schedule" className={navClass} onClick={handleNavigation}>
                        <Users size={20} />
                        <span>Agenda Talent</span>
                    </NavLink>

                    <NavLink to="/talents" className={navClass} onClick={handleNavigation}>
                        <Users size={20} />
                        <span>Talent Manajemen</span>
                    </NavLink>
                    {/* ... (Menu lainnya dengan handleNavigation) ... */}
                    <NavLink to="/bookings" className={navClass} onClick={handleNavigation}>
                        <Ticket size={20} />
                        <span>Tiket & pemesanan</span>
                    </NavLink>
                    <NavLink to="/transactions" className={navClass} onClick={handleNavigation}>
                        <Wallet size={20} />
                        <span>Transaksi</span>
                    </NavLink>

                    {user?.role === 'ROLE_SUPERADMIN' && (
                        <>
                            <div className="pt-4 pb-2 px-4 text-xs font-bold text-[#718096] uppercase tracking-wider">
                                Sistem
                            </div>

                            <NavLink to="/admins" className={navClass} onClick={handleNavigation}>
                                <Shield size={20} />
                                <span>Akun Admin</span>
                            </NavLink>

                            <NavLink to="/users" className={navClass} onClick={handleNavigation}>
                                    <UserCircle size={20} />
                                    <span>Daftar Pengguna</span>
                            </NavLink>
                        </>
                    )}
                </nav>

                {/* Footer Sidebar (User Info & Logout) */}
                <div className="p-4 border-t border-[#4A5568]">
                    {/* ... (Konten User Info Anda) ... */}
                    <div className="mb-4 px-2 flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#D4AF37] flex items-center justify-center text-[#1A202C] font-bold">
                            {user?.username.charAt(0).toUpperCase()}
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium text-white truncate">{user?.role === 'ROLE_SUPERADMIN' ? "Super Admin" : "staff Admin"}</p>
                            <p className="text-xs text-[#A0AEC0] truncate">@{user?.role === 'ROLE_SUPERADMIN' ? "SuperAdministrator" : "administrator"}</p>
                        </div>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3 w-full rounded-lg text-[#FC8181] hover:bg-red-900/20 transition-colors border border-transparent hover:border-red-900/30"
                    >
                        <LogOut size={20} />
                        <span>Keluar</span>
                    </button>
                </div>
            </div>
        </>
    );
}