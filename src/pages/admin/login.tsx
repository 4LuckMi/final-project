import { Hexagon, ArrowRight, AlertTriangle } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/auth.store";
import type { LoginRequest } from "../../store/types/userAdmin";
import Swal from "sweetalert2";
import { useState } from "react";

export default function LoginComponent() {
    const navigate = useNavigate();
    const { login } = useAuthStore();
    const [showPassword] = useState(false);


    const { 
        register, 
        handleSubmit, 
        formState: { errors, isSubmitting } 
    } = useForm<LoginRequest>();

    const onSubmit: SubmitHandler<LoginRequest> = async (data) => {     
        try {
            await login(data);
            navigate('/dashboard');
        } catch (error: any) {
            console.log(error);

            const status = error?.response?.status;

            if (status === 401 || status === 403) {
<<<<<<< HEAD
                Swal.fire({
			icon: "error",
			title: "Oops..",
			text: "Akun Anda tidak terdaftar",
		})
                return;
            } else {
=======
>>>>>>> 37137d0042c6d6e3d35fbb295d069512bb28e0de
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Akun Anda tidak terdaftar",
                });
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#F7FAFC] flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-[#CBD5E0]">
                <div className="bg-[#1A202C] p-8 text-center border-b-4 border-[#D4AF37]">
                    <div className="mx-auto w-16 h-16 bg-[#2D3748] rounded-full flex items-center justify-center mb-4 shadow-inner ring-2 ring-[#D4AF37]/50">
                        <Hexagon className="w-8 h-8 text-[#D4AF37]" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#E2E8F0]">EventTune Admin</h2>
                    <p className="text-[#A0AEC0] mt-2">Masuk untuk mengelola sistem</p>
                </div>

                <form className="p-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
                    
                    {(errors.usernameOrEmail || errors.password) && (
                        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100 flex items-center gap-2">
                            <AlertTriangle size={16} />
                            <span className="font-bold">Error:</span> Silakan isi semua kolom.
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-medium text-[#2D3748] mb-1">Username</label>
                        <input
                            type="text"
                            {...register("usernameOrEmail", { required: true, minLength: 4 })}
                            className={`w-full px-4 py-2 border rounded-lg outline-none transition-all bg-[#F7FAFC] ${
                                errors.usernameOrEmail ? 'border-red-500 focus:ring-red-500' : 'border-[#CBD5E0] focus:ring-[#D4AF37]'
                            }`}
                            placeholder="Username"
                        />
                        {errors.usernameOrEmail && <p className="text-red-500 text-xs mt-1">Username minimal 4 karakter.</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-[#2D3748] mb-1">Password</label>
                        <div className="relative">
                            <input
                            type={showPassword ? "text" : "password"}   // 🔥 FIX
                            {...register("password", { required: true, minLength: 6 })}
                            className={`w-full px-4 py-2 border rounded-lg outline-none transition-all bg-[#F7FAFC] ${
                                errors.password
                                ? "border-red-500 focus:ring-red-500"
                                : "border-[#CBD5E0] focus:ring-[#D4AF37]"
                            }`}
                            placeholder="Password"
                            />
                            </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B7791F] text-white py-2.5 rounded-lg font-bold hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all flex items-center justify-center gap-2 border border-[#B7791F] disabled:opacity-50"
                    >
                        {isSubmitting ? 'Memproses...' : 'Masuk'}
                        <ArrowRight size={18} />
                    </button>
                </form>
            </div>
        </div>
    );
}
