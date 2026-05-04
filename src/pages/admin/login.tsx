import { Hexagon, ArrowRight, AlertTriangle, Eye, EyeOff } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import type { LoginRequest } from "../../context/AuthContext";
import Swal from "sweetalert2";
import { useState } from "react";

export default function LoginComponent() {
    const navigate = useNavigate();
    const { login, isLoading } = useAuth();
    const [showPassword, setShowPassword] = useState(false);
    const [loginError, setLoginError] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginRequest>();

    const onSubmit: SubmitHandler<LoginRequest> = async (data) => {
        setLoginError(null);
        try {
            await login(data);
            Swal.fire({
                icon: "success",
                title: "Berhasil!",
                text: "Selamat datang kembali.",
                timer: 1200,
                showConfirmButton: false,
            });
            navigate("/dashboard");
        } catch {
            setLoginError("Username atau password salah.");
            Swal.fire({
                icon: "error",
                title: "Login Gagal",
                text: "Username atau password tidak valid.",
            });
        }
    };

    const loading = isSubmitting || isLoading;

    return (
        <div className="min-h-screen bg-[#F7FAFC] flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden border border-[#CBD5E0]">
                {/* Header */}
                <div className="bg-[#1A202C] p-8 text-center border-b-4 border-[#D4AF37]">
                    <div className="mx-auto w-16 h-16 bg-[#2D3748] rounded-full flex items-center justify-center mb-4 shadow-inner ring-2 ring-[#D4AF37]/50">
                        <Hexagon className="w-8 h-8 text-[#D4AF37]" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#E2E8F0]">EventTune Admin</h2>
                    <p className="text-[#A0AEC0] mt-2">Masuk untuk mengelola sistem</p>
                </div>

                {/* Form */}
                <form className="p-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>

                    {/* Error Banner */}
                    {(loginError || errors.usernameOrEmail || errors.password) && (
                        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg border border-red-100 flex items-center gap-2">
                            <AlertTriangle size={16} />
                            <span className="font-bold">Error:</span>{" "}
                            {loginError ?? "Silakan isi semua kolom."}
                        </div>
                    )}

                    {/* Username */}
                    <div>
                        <label
                            htmlFor="usernameOrEmail"
                            className="block text-sm font-medium text-[#2D3748] mb-1"
                        >
                            Nama Pengguna
                        </label>
                        <input
                            id="usernameOrEmail"
                            type="text"
                            {...register("usernameOrEmail", {
                                required: "Username wajib diisi",
                                minLength: { value: 4, message: "Minimal 4 karakter" },
                            })}
                            className={`w-full px-4 py-2 border rounded-lg outline-none transition-all bg-[#F7FAFC] focus:ring-2 ${
                                errors.usernameOrEmail
                                    ? "border-red-500 focus:ring-red-500"
                                    : "border-[#CBD5E0] focus:ring-[#D4AF37]"
                            }`}
                            placeholder="Nama Pengguna"
                        />
                        {errors.usernameOrEmail && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.usernameOrEmail.message}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-[#2D3748] mb-1"
                        >
                            Kata Sandi
                        </label>
                        <div className="relative">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                {...register("password", {
                                    required: "Password wajib diisi",
                                    minLength: { value: 6, message: "Minimal 6 karakter" },
                                })}
                                className={`w-full px-4 py-2 pr-10 border rounded-lg outline-none transition-all bg-[#F7FAFC] focus:ring-2 ${
                                    errors.password
                                        ? "border-red-500 focus:ring-red-500"
                                        : "border-[#CBD5E0] focus:ring-[#D4AF37]"
                                }`}
                                placeholder="Kata sandi"
                            />
                            <button
                                type="button"
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A0AEC0] hover:text-[#2D3748] transition-colors"
                                onClick={() => setShowPassword((v) => !v)}
                                tabIndex={-1}
                                aria-label="Toggle password visibility"
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                        {errors.password && (
                            <p className="text-red-500 text-xs mt-1">
                                {errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        id="btn-login"
                        disabled={loading}
                        className="w-full bg-gradient-to-r from-[#D4AF37] to-[#B7791F] text-white py-2.5 rounded-lg font-bold hover:shadow-lg hover:shadow-[#D4AF37]/30 transition-all flex items-center justify-center gap-2 border border-[#B7791F] disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                                </svg>
                                Memproses...
                            </span>
                        ) : (
                            <>Masuk <ArrowRight size={18} /></>
                        )}
                    </button>
                </form>
            </div>
        </div>
    );
}
