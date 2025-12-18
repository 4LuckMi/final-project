import { Calendar, List, Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTalentStore } from "../../store/talent.store";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { TalentRequest } from "../../store/types/talent";
import type { Paging } from "../../store/types/api.types";
import { useScheduleStore } from "../../store/scheduleStore";
import type { ScheduleRequest } from "../../store/types/scheduleType";


export default function ManageTalent() {
  // State Filter & Search
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // State Modal Talent
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // State Modal Schedule
  const [isAddScheduleOpen, setIsAddScheduleOpen] = useState(false);
  const [isScheduleListOpen, setIsScheduleListOpen] = useState(false);
  const [, setSelectedTalentId] = useState<number | null>(null);

  // Store Hooks
  const {
    talents,
    isLoading,
    error,
    fetchTalent,
    createHandler,
    updateHandler,
    deleteHandler,
    updateImageHandler,
  } = useTalentStore();

  const { schedules, loading: scheduleLoading, fetchSchedules, addSchedule } = useScheduleStore();

  // Pagination State
  const [Meta, setMeta] = useState<Paging>({
    page: 1,
    size: 5,
    totalItems: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  // Form Talent
  const {
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting },
  } = useForm<TalentRequest>();

  // Form Schedule (Khusus untuk Off/Cuti)
  const scheduleForm = useForm<ScheduleRequest>({
    defaultValues: {
      status: "OFF",
      startTime: "00:00",
      endTime: "23:59"
    }
  });

  const loadTalents = async () => {
    try {
      const res = await fetchTalent(
        { page: Meta.page, size: Meta.size } as any,
        selectedGenre || undefined,
        selectedCategory || undefined,
        searchTerm || undefined
      );

      if (res.paging) {
        setMeta((prev) => ({ ...prev, ...res.paging }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadTalents();
  }, [Meta.page, Meta.size, selectedGenre, selectedCategory, searchTerm]);

  // Handler Talent
  const onSubmitTalent: SubmitHandler<TalentRequest> = async (data) => {
    try {
      if (editingId !== null) {
        await updateHandler(editingId, data);
      } else {
        await createHandler(data);
      }
      reset();
      setEditingId(null);
      setIsModalOpen(false);
      loadTalents();
    } catch {
      alert("Terjadi kesalahan saat menyimpan talent");
    }
  };

  const handleEdit = (t: any) => {
    setEditingId(t.id);
    setIsModalOpen(true);
    reset({
      name: t.name,
      genre: t.genre,
      category: t.category,
      description: t.description,
      hourlyRate: t.hourlyRate,
    });
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Yakin ingin menghapus talent ini?")) return;
    await deleteHandler(id);
    loadTalents();
  };

  // Handler Schedule
  const onSubmitSchedule: SubmitHandler<ScheduleRequest> = async (data) => {
    try {
      await addSchedule({ ...data, talentId: Number(data.talentId), status: data.status || "OFF" });
      alert("Jadwal Off/Cuti berhasil ditambahkan!");
      setIsAddScheduleOpen(false);
      scheduleForm.reset();
    } catch (err: any) {
      alert(err.message || "Gagal menyimpan jadwal");
    }
  };

  const handleShowSchedules = (id: number) => {
    setSelectedTalentId(id);
    fetchSchedules(id, { page: 1, size: 10, totalItems: 0, totalPages: 0, hasNextPage: false, hasPreviousPage: false});
    setIsScheduleListOpen(true);
  };

  if (error) return <p className="text-red-600 p-10">{error}</p>;

  return (
    <div className="space-y-6">
      {/* Header Section */}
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

      {/* Filter Section */}
      <div className="flex flex-wrap gap-4 bg-white p-4 rounded-xl border">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setMeta(p => ({ ...p, page: 1 })); }}
            placeholder="Cari nama talent..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <select
          value={selectedGenre}
          onChange={(e) => { setSelectedGenre(e.target.value); setMeta(p => ({ ...p, page: 1 })); }}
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
          onChange={(e) => { setSelectedCategory(e.target.value); setMeta(p => ({ ...p, page: 1 })); }}
          className="border px-4 py-2 rounded-lg outline-none bg-white min-w-[150px]"
        >
          <option value="">Semua Kategori</option>
          <option value="SOLO">Solo</option>
          <option value="GROUP">Group</option>
        </select>
      </div>

      {/* Table Section */}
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
              {isLoading ? (
                <tr><td colSpan={6} className="py-10 text-center text-gray-400">Memuat data...</td></tr>
              ) : talents?.length === 0 ? (
                <tr><td colSpan={6} className="py-10 text-center text-gray-400">Data talent tidak ditemukan</td></tr>
              ) : (
                talents?.map((t, i) => (
                  <tr key={t.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-center">{(Meta.page - 1) * Meta.size + i + 1}</td>
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img
                        src={t.imageUrl ?? "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
                        alt={t.name}
                        className="w-10 h-10 rounded-full object-cover border cursor-pointer"
                        onClick={() => {
                          const input = document.createElement("input");
                          input.type = "file";
                          input.onchange = async (e: any) => {
                            const file = e.target.files[0];
                            if (file) await updateImageHandler(t.id, file);
                          };
                          input.click();
                        }}
                      />
                      <span className="font-medium text-gray-800">{t.name}</span>
                    </td>
                    <td className="px-6 py-4 text-center"><span className="px-3 py-1 bg-gray-100 rounded-full text-xs">{t.genre}</span></td>
                    <td className="px-6 py-4 text-center">{t.category}</td>
                    <td className="px-6 py-4 text-center font-bold text-yellow-700">Rp {t.hourlyRate.toLocaleString("id-ID")}</td>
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
          <p className="text-sm text-gray-500">Total: {Meta.totalItems} Talent</p>
          <div className="flex gap-2">
            <button disabled={!Meta.hasPreviousPage} onClick={() => setMeta(p => ({ ...p, page: p.page - 1 }))} className="px-3 py-1 border rounded bg-white disabled:opacity-50">Prev</button>
            <span className="px-3 py-1 bg-blue-600 text-white rounded">{Meta.page}</span>
            <button disabled={!Meta.hasNextPage} onClick={() => setMeta(p => ({ ...p, page: p.page + 1 }))} className="px-3 py-1 border rounded bg-white disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>

      {/* --- MODAL TALENT --- */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl shadow-2xl">
            <div className="p-6 border-b flex justify-between">
              <h3 className="text-xl font-bold">{editingId !== null ? "Edit Talent" : "Tambah Talent"}</h3>
              <button onClick={() => setIsModalOpen(false)}><X /></button>
            </div>
            <form onSubmit={handleSubmit(onSubmitTalent)} className="p-6 space-y-4">
              <input {...register("name", { required: true })} placeholder="Nama Talent" className="w-full border p-2 rounded outline-none focus:ring-2 focus:ring-blue-500" />
              <div className="grid grid-cols-2 gap-4">
                <select {...register("genre", { required: true })} className="w-full border p-2 rounded">
                  <option value="">-- Pilih Genre --</option>
                  <option value="POP">Pop</option><option value="ROCK">Rock</option><option value="JAZZ">Jazz</option>
                  <option value="ELECTRONIC">Electronic</option><option value="OTHERS">Others</option>
                </select>
                <select {...register("category", { required: true })} className="w-full border p-2 rounded">
                  <option value="">-- Pilih Kategori --</option>
                  <option value="GROUP">Group</option><option value="SOLO">Solo</option>
                </select>
              </div>
              <input type="number" {...register("hourlyRate", { required: true })} placeholder="Tarif per Jam" className="w-full border p-2 rounded" />
              <textarea {...register("description")} rows={4} placeholder="Deskripsi" className="w-full border p-2 rounded" />
              <div className="flex justify-end gap-3 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded">Batal</button>
                <button type="submit" disabled={isSubmitting} className="px-6 py-2 bg-blue-600 text-white rounded font-bold">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- MODAL TAMBAH SCHEDULE (OFF/CUTI) --- */}
      {isAddScheduleOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-2xl">
            <div className="p-4 border-b flex justify-between items-center bg-gray-50 rounded-t-xl">
              <h3 className="font-bold">Atur Status Off/Cuti</h3>
              <button onClick={() => setIsAddScheduleOpen(false)}><X size={20}/></button>
            </div>
            <form onSubmit={scheduleForm.handleSubmit(onSubmitSchedule)} className="p-6 space-y-4">
              <select {...scheduleForm.register("talentId", { required: true })} className="w-full border p-2 rounded">
                <option value="">-- Pilih Talent --</option>
                {talents?.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
              <input type="date" {...scheduleForm.register("date", { required: true })} className="w-full border p-2 rounded" />
              <div className="flex gap-2">
                <input type="time" {...scheduleForm.register("startTime")} className="flex-1 border p-2 rounded" />
                <input type="time" {...scheduleForm.register("endTime")} className="flex-1 border p-2 rounded" />
              </div>
              <select {...scheduleForm.register("status")} className="w-full border p-2 rounded bg-gray-50">
                <option value="OFF">OFF / CUTI</option>
                <option value="AVAILABLE">AVAILABLE</option>
              </select>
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

      {/* --- MODAL LIST JADWAL TALENT --- */}
      {isScheduleListOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-[60] p-4">
          <div className="bg-white rounded-xl w-full max-w-2xl shadow-2xl overflow-hidden">
            <div className="p-4 border-b flex justify-between items-center bg-gray-50">
              <h3 className="font-bold">Daftar Jadwal</h3>
              <button onClick={() => setIsScheduleListOpen(false)}><X size={20}/></button>
            </div>
            <div className="p-6 max-h-[60vh] overflow-y-auto">
              {scheduleLoading ? <p className="text-center">Memuat...</p> : (
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr><th className="p-2 text-left">Tanggal</th><th className="p-2 text-left">Waktu</th><th className="p-2 text-center">Status</th></tr>
                  </thead>
                  <tbody className="divide-y">
                    {(schedules && schedules.length > 0) ? (
                      schedules.map((s) => (
                        <tr key={s.id}>
                          <td className="p-2">{s.date}</td>
                          <td className="p-2">{s.startTime} - {s.endTime}</td>
                          <td className="p-2 text-center">
                            <span className={`px-2 py-1 rounded text-[10px] font-bold ${s.scheduleStatus === 'OFF' ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                              {s.scheduleStatus}
                            </span>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={3} className="p-4 text-center text-gray-400">
                          Belum ada jadwal
                        </td>
                      </tr>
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