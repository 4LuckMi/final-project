import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTalentStore } from "../../store/talent.store";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { TalentRequest } from "../../store/types/talent";
import type { Paging } from "../../store/types/api.types";


export default function ManageTalent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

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

  const [Meta, setMeta] = useState<Paging>({
    page: 1,
    size: 5,
    totalItems: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const loadTalents = async () => {
    try {
      const res = await fetchTalent(
        {
          page: Meta.page,
          size: Meta.size,
        } as any,
        selectedGenre || undefined,
        selectedCategory || undefined,
        searchTerm || undefined
      );

      if (res.paging) {
        setMeta((prev) => ({
          ...prev,
          ...res.paging,
        }));
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadTalents();
  }, [Meta.page, Meta.size, selectedGenre, selectedCategory, searchTerm]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<TalentRequest>();

  const onSubmit: SubmitHandler<TalentRequest> = async (data) => {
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
    loadTalents(); // Refresh data
  };

  if (error) return <p className="text-red-600 p-10">{error}</p>;

  return (
    <div className="space-y-6">
      
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-bold text-[#2D3748]">Daftar Talent</h2>
          <p className="text-[#718096]">Kelola data artis dan penampil</p>
        </div>
        <button
          onClick={() => {
            reset();
            setEditingId(null);
            setIsModalOpen(true);
          }}
          className="bg-[#3182CE] text-white px-4 py-2 rounded-lg flex items-center gap-2 active:scale-95 transition"
        >
          <Plus size={18} />
          Tambah Talent
        </button>
      </div>

      <div className="flex flex-wrap gap-4 bg-white p-4 rounded-xl border">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setMeta((prev) => ({ ...prev, page: 1 }));
            }}
            placeholder="Cari nama talent..."
            className="w-full pl-10 pr-4 py-2 border rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={selectedGenre}
          onChange={(e) => {
            setSelectedGenre(e.target.value);
            setMeta((prev) => ({ ...prev, page: 1 }));
          }}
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
          onChange={(e) => {
            setSelectedCategory(e.target.value);
            setMeta((prev) => ({ ...prev, page: 1 }));
          }}
          className="border px-4 py-2 rounded-lg outline-none bg-white min-w-[150px]"
        >
          <option value="">Semua Kategori</option>
          <option value="SOLO">Solo</option>
          <option value="GROUP">Group</option>
        </select>
      </div>

      {/*  */}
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
                <tr>
                  <td colSpan={6} className="py-10 text-center text-gray-400">Memuat data...</td>
                </tr>
              ) : talents?.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-10 text-center text-gray-400">Data talent tidak ditemukan</td>
                </tr>
              ) : (
                talents?.map((t, i) => (
                  <tr key={t.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-center">
                      {(Meta.page - 1) * Meta.size + i + 1}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={t.imageUrl ?? "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6"}
                          alt={t.name}
                          className="w-10 h-10 rounded-full object-cover cursor-pointer border"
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
                      </div>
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
             <button
                disabled={!Meta.hasPreviousPage}
                onClick={() => setMeta(p => ({...p, page: p.page - 1}))}
                className="px-3 py-1 border rounded bg-white disabled:opacity-50"
             >Prev</button>
             <span className="px-3 py-1 bg-blue-600 text-white rounded">{Meta.page}</span>
             <button
                disabled={!Meta.hasNextPage}
                onClick={() => setMeta(p => ({...p, page: p.page + 1}))}
                className="px-3 py-1 border rounded bg-white disabled:opacity-50"
             >Next</button>
           </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full max-w-2xl">
            <div className="p-6 border-b flex justify-between">
              <h3 className="text-xl font-bold">
                {editingId !== null ? "Edit Talent" : "Tambah Talent"}
              </h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              <input {...register("name", { required: true })} placeholder="Nama Talent" className="w-full border p-2 rounded" />
              {errors.name && <p className="text-red-600">Mohon diisi nama talent</p>}
              <select
                {...register("genre", { required: true })}
                className="w-full border p-2 rounded"
              >
                <option value="">-- Pilih Genre --</option>

                <option value="POP">Pop</option>
                <option value="ROCK">Rock</option>
                <option value="JAZZ">Jazz</option>
                <option value="CLASSICAL">Classical</option>
                <option value="ELECTRONIC">Electronic</option>
                <option value="HIP_HOP">Hip Hop</option>
                <option value="REGGAE">Reggae</option>
                <option value="COUNTRY">Country</option>
                <option value="OTHERS">Others</option>
              </select>
              <select {...register("category", { required: true })} className="w-full border p-2 rounded">
                <option value="">-- Pilih Kategori --</option>
                <option value="GROUP">Group</option>
                <option value="SOLO">Solo</option>
              </select>
              {errors.category && <p className="text-red-600">Mohon pilih kategori</p>}

              <input type="number" {...register("hourlyRate", { required: true })} placeholder="Tarif per Jam" className="w-full border p-2 rounded" />
              <textarea {...register("description")} rows={4} placeholder="Deskripsi" className="w-full border p-2 rounded" />
              {errors.description && <p className="text-red-600">Mohon isi tarif</p>}


              <div className="flex justify-end gap-3">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded">
                  Batal
                </button>
                <button type="submit" disabled={isSubmitting} className="px-6 py-2 bg-gradient-to-r from-[#D4AF37] to-[#B7791F] text-white rounded">
                  {editingId !== null ? "Update" : "Simpan"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}  

    </div>
  );
}