import { Calendar, List, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useApp } from "../../context/AppContext";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { TalentRequest } from "../../context/AppContext";
import type { ScheduleRequest } from "../../store/types/scheduleType";
import Swal from "sweetalert2";

export default function ManageTalent() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedGenre, setSelectedGenre] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [isAddScheduleOpen, setIsAddScheduleOpen] = useState(false);
    const [isScheduleListOpen, setIsScheduleListOpen] = useState(false);
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 5;

    const {
        talents,
        talentLoading,
        fetchTalents,
        createTalent,
        updateTalent,
        deleteTalent,
        schedules,
        scheduleLoading,
        fetchSchedules,
        addSchedule,
    } = useApp();

    const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
        useForm<TalentRequest>();

    const scheduleForm = useForm<ScheduleRequest>({
        defaultValues: { status: "OFF", startTime: "00:00", endTime: "23:59" },
    });

    useEffect(() => {
        fetchTalents({ genre: selectedGenre, category: selectedCategory, search: searchTerm });
        setPage(1);
    }, [selectedGenre, selectedCategory, searchTerm]);

    // Pagination (client-side)
    const totalPages = Math.ceil(talents.length / PAGE_SIZE);
    const pagedTalents = talents.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    const onSubmitTalent: SubmitHandler<TalentRequest> = async (data) => {
        try {
            if (editingId !== null) {
                updateTalent(editingId, data);
            } else {
                createTalent(data);
            }
            reset();
            setEditingId(null);
            setIsModalOpen(false);
            Swal.fire({ icon: "success", title: "Berhasil!", timer: 1000, showConfirmButton: false });
        } catch {
            Swal.fire({ icon: "error", title: "Oops...", text: "Gagal menyimpan data talent" });
        }
    };

    const handleEdit = (t: any) => {
        setEditingId(t.id);
        setIsModalOpen(true);
        reset({ name: t.name, genre: t.genre, category: t.category, description: t.description, hourlyRate: t.hourlyRate });
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm("Yakin ingin menghapus talent ini?")) return;
        deleteTalent(id);
    };

    const onSubmitSchedule: SubmitHandler<ScheduleRequest> = async (data) => {
        try {
            addSchedule({ ...data, talentId: Number(data.talentId), status: data.status || "OFF" });
            Swal.fire({ icon: "success", title: "Berhasil", text: "Jadwal berhasil disimpan" });
            setIsAddScheduleOpen(false);
            scheduleForm.reset();
        } catch (err: any) {
            Swal.fire({ icon: "error", title: "Oops...", text: err.message });
        }
    };

    const handleShowSchedules = (id: number) => {
        fetchSchedules(id);
        setIsScheduleListOpen(true);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-4xl font-bold text-[#2D3748]">Daftar Talent</h2>
                    <p className="text-[#718096]">Kelola data artis dan jadwal ketersediaan</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setIsAddScheduleOpen(true)}
                        className="bg-[#2D3748] text-white px-4 py-2 rounded-lg flex items-center gap-2 active:scale-95 transition"
                    >
                        <Calendar size={18} /> Off/Cuti
                    </button>
                    <button
                        onClick={() => { reset(); setEditingId(null); setIsModalOpen(true); }}
                        className="bg-[#3182CE] text-white px-4 py-2 rounded-lg flex items-center gap-2 active:scale-95 transition shadow-md"
                    >
                        <Plus size={18} /> Tambah Talent
                    </button>
                </div>
            </div>

            {/* Filter */}
            <div className="flex flex-wrap gap-4 bg-white p-4 rounded-xl border">
                <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Cari nama talent..."
                        className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <select
                    value={selectedGenre}
                    onChange={(e) => setSelectedGenre(e.target.value)}
                    className="border px-4 py-2 rounded-lg outline-none bg-white min-w-[150px]"
                >
                    <option value="">Semua Genre</option>
                    <option value="POP">Pop</option>
                    <option value="ROCK">Rock</option>
                    <option value="JAZZ">Jazz</option>
                    <option value="ELECTRONIC">Electronic</option>
                </select>
                <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="border px-4 py-2 rounded-lg outline-none bg-white min-w-[150px]"
                >
                    <option value="">Semua Kategori</option>
                    <option value="SOLO">Solo</option>
                    <option value="GROUP">Group</option>
                </select>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl shadow border overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b">
                            <tr>
                                <th className="px-6 py-3 text-sm font-semibold text-gray-600">No</th>
                                <th className="px-6 py-3 text-left text-sm font-semibold text-gray-600">Nama</th>
                                <th className="px-6 py-3 text-sm font-semibold text-gray-600">Genre</th>
                                <th className="px-6 py-3 text-sm font-semibold text-gray-600">Kategori</th>
                                <th className="px-6 py-3 text-sm font-semibold text-gray-600">Tarif/Jam</th>
                                <th className="px-6 py-3 text-center text-sm font-semibold text-gray-600">Aksi</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {talentLoading ? (
                                <tr><td colSpan={6} className="py-10 text-center text-gray-400">Memuat data...</td></tr>
                            ) : pagedTalents.length === 0 ? (
                                <tr><td colSpan={6} className="py-10 text-center text-gray-400">Data talent tidak ditemukan</td></tr>
                            ) : (
                                pagedTalents.map((t, i) => (
                                    <tr key={t.id} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-4 text-center">{(page - 1) * PAGE_SIZE + i + 1}</td>
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <img
                                                src={t.imageUrl ?? "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6"}
                                                alt={t.name}
                                                className="w-10 h-10 rounded-full object-cover border"
                                            />
                                            <span className="font-medium text-gray-800">{t.name}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">
                                            <span className="px-3 py-1 bg-gray-100 rounded-full text-xs">{t.genre}</span>
                                        </td>
                                        <td className="px-6 py-4 text-center">{t.category}</td>
                                        <td className="px-6 py-4 text-center font-bold text-yellow-700">
                                            Rp {t.hourlyRate.toLocaleString("id-ID")}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex justify-center gap-4">
                                                <button onClick={() => handleShowSchedules(t.id)} className="text-green-600 hover:text-green-800" title="Lihat Jadwal">
                                                    <List size={18} />
                                                </button>
                                                <button onClick={() => handleEdit(t)} className="text-blue-600 hover:text-blue-800">
                                                    <Pencil size={18} />
                                                </button>
                                                <button onClick={() => handleDelete(t.id)} className="text-red-600 hover:text-red-800">
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
                <div className="flex justify-between items-center p-4 bg-gray-50">
                    <p className="text-sm text-gray-500">Total: {talents.length} Talent</p>
                    <div className="flex gap-2">
                        <button disabled={page <= 1} onClick={() => setPage((p) => p - 1)} className="px-3 py-1 border rounded bg-white disabled:opacity-50">Prev</button>
                        <span className="px-3 py-1 bg-blue-600 text-white rounded">{page}</span>
                        <button disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)} className="px-3 py-1 border rounded bg-white disabled:opacity-50">Next</button>
                    </div>
                </div>
            </div>

            {/* Modal Talent */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-xl w-full max-w-2xl shadow-2xl">
                        <div className="p-6 border-b flex justify-between items-center">
                            <h3 className="text-xl font-bold">{editingId !== null ? "Edit Talent" : "Tambah Talent"}</h3>
                            <button onClick={() => setIsModalOpen(false)}><X /></button>
                        </div>
                        <form onSubmit={handleSubmit(onSubmitTalent)} className="p-6 space-y-4">
                            <div>
                                <label>Nama Talent</label>
                                <input {...register("name", { required: "Nama harus diisi" })} placeholder="Nama Talent" className={`w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-500 ${errors.name ? "border-red-500" : ""}`} />
                                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label>Genre</label>
                                    <select {...register("genre", { required: "Harus pilih genre" })} className={`w-full border p-2 rounded ${errors.genre ? "border-red-500" : ""}`}>
                                        <option value="">-- Pilih Genre --</option>
                                        <option value="POP">Pop</option>
                                        <option value="ROCK">Rock</option>
                                        <option value="JAZZ">Jazz</option>
                                        <option value="ELECTRONIC">Electronic</option>
                                        <option value="OTHERS">Others</option>
                                    </select>
                                    {errors.genre && <p className="text-red-500 text-xs mt-1">{errors.genre.message}</p>}
                                </div>
                                <div>
                                    <label>Kategori</label>
                                    <select {...register("category", { required: "Harus pilih kategori" })} className={`w-full border p-2 rounded ${errors.category ? "border-red-500" : ""}`}>
                                        <option value="">-- Pilih Kategori --</option>
                                        <option value="GROUP">Group</option>
                                        <option value="SOLO">Solo</option>
                                    </select>
                                    {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category.message}</p>}
                                </div>
                            </div>
                            <div>
                                <label>Tarif per Jam</label>
                                <input type="number" {...register("hourlyRate", { required: "Harus isi tarif", min: { value: 1, message: "Tarif harus lebih dari 0" } })} placeholder="Tarif per Jam" className={`w-full border p-2 rounded ${errors.hourlyRate ? "border-red-500" : ""}`} />
                                {errors.hourlyRate && <p className="text-red-500 text-xs mt-1">{errors.hourlyRate.message}</p>}
                            </div>
                            <div>
                                <label>Deskripsi</label>
                                <textarea {...register("description", { required: "Harus isi deskripsi", minLength: { value: 10, message: "Minimal 10 karakter" } })} rows={4} placeholder="Deskripsi" className={`w-full border p-2 rounded ${errors.description ? "border-red-500" : ""}`} />
                                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                            </div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded">Batal</button>
                                <button type="submit" disabled={isSubmitting} className="px-6 py-2 bg-blue-600 text-white rounded font-bold disabled:opacity-50">Simpan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal Tambah Schedule */}
            {isAddScheduleOpen && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4">
                    <div className="bg-white rounded-xl w-full max-w-md shadow-2xl">
                        <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-xl">
                            <h3 className="font-bold">Atur Status Off/Cuti</h3>
                            <button onClick={() => setIsAddScheduleOpen(false)}><X size={20} /></button>
                        </div>
                        <form onSubmit={scheduleForm.handleSubmit(onSubmitSchedule)} className="p-6 space-y-4">
                            <select {...scheduleForm.register("talentId", { required: true })} className="w-full border p-2 rounded">
                                <option value="">-- Pilih Talent --</option>
                                {talents.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
                            </select>
                            <input type="date" {...scheduleForm.register("date", { required: true })} className="w-full border p-2 rounded" />
                            <div className="flex gap-2">
                                <input type="time" {...scheduleForm.register("startTime")} className="flex-1 border p-2 rounded" />
                                <input type="time" {...scheduleForm.register("endTime")} className="flex-1 border p-2 rounded" />
                            </div>
                            <input type="hidden" {...scheduleForm.register("status")} value="OFF" />
                            <div className="flex gap-2 pt-2">
                                <button type="button" onClick={() => setIsAddScheduleOpen(false)} className="flex-1 py-2 border rounded">Batal</button>
                                <button disabled={scheduleLoading} className="flex-1 bg-black text-white py-2 rounded font-bold disabled:opacity-50">
                                    {scheduleLoading ? "Menyimpan..." : "Simpan Jadwal"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal List Jadwal */}
            {isScheduleListOpen && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4">
                    <div className="bg-white rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden">
                        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold">Daftar Jadwal</h3>
                            <button onClick={() => setIsScheduleListOpen(false)}><X size={20} /></button>
                        </div>
                        <div className="p-6 max-h-[60vh] overflow-y-auto">
                            {scheduleLoading ? <p className="text-center">Memuat...</p> : (
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-100">
                                        <tr><th className="p-2 text-left">Tanggal</th><th className="p-2 text-left">Waktu</th><th className="p-2 text-center">Status</th></tr>
                                    </thead>
                                    <tbody className="divide-y">
                                        {schedules.length > 0 ? schedules.map((s) => (
                                            <tr key={s.id}>
                                                <td className="p-2">{s.date}</td>
                                                <td className="p-2">{s.startTime} - {s.endTime}</td>
                                                <td className="p-2 text-center">
                                                    <span className={`px-2 py-1 rounded text-[10px] font-bold ${s.scheduleStatus === "OFF" ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}>
                                                        {s.scheduleStatus}
                                                    </span>
                                                </td>
                                            </tr>
                                        )) : (
                                            <tr><td colSpan={3} className="p-4 text-center text-gray-400">Belum ada jadwal</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}