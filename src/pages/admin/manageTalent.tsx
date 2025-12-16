import { Pencil, Plus, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useTalentStore } from "../../store/talent.store";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { TalentRequest } from "../../store/types/talent";
import type { Paging } from "../../store/types/api.types";


export default function ManageTalent() {
  const [searchTerm, setSearchTerm] = useState("");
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
    updateImageHandler
  } = useTalentStore();

  const [Meta, setMeta] = useState<Paging>({
    page: 1,
    size: 5,
    totalItems: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  /* ================= FETCH ================= */
  const loadTalents = async () => {
    try {
      const res = await fetchTalent({
        page: Meta.page,
        size: Meta.size,
        totalItems: 0,
        totalPages: 0,
        hasNextPage: false,
        hasPreviousPage: false,
      });

      console.log("PAGING FROM API:", res.paging);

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
  }, [Meta.page, Meta.size]);

  /* ================= FORM ================= */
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
    } catch {
      alert("Terjadi kesalahan saat menyimpan talent");
    }
  };

  /* ================= EDIT ================= */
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

  /* ================= DELETE ================= */
  const handleDelete = async (id: number) => {
    if (!window.confirm("Yakin ingin menghapus talent ini?")) return;
    await deleteHandler(id);
  };

  /* ================= FILTER ================= */
  const keyword = searchTerm.trim().toLowerCase();
  const filteredTalents =
    talents?.filter((t) =>
      `${t.name} ${t.category} ${t.genre}`
        .toLowerCase()
        .includes(keyword)
    ) ?? [];

  if (isLoading) return <p>Memuat data...</p>;
  if (error) return <p className="text-red-600">{error}</p>;

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-4xl font-bold text-[#2D3748]">Daftar Talent</h2>
          <p className="text-[#718096]">Kelola data artis dan penampil</p>
        </div>
      </div>

      {/* SEARCH */}
      <div className="flex justify-between">
        <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Cari talent..."
        className="w-full max-w-md border px-4 py-2 rounded-lg"
      />
      <button
          onClick={() => {
            reset();
            setEditingId(null);
            setIsModalOpen(true);
          }}
          className="bg-[#3182CE] text-white px-4 py-2 rounded-lg flex items-center gap-2"
        >
          <Plus size={18} />
          Tambah Talent
        </button>
      </div>
      

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow border overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3">No</th>
              <th className="px-6 py-3 text-left">Nama</th>
              <th className="px-6 py-3">Genre</th>
              <th className="px-6 py-3">Kategori</th>
              <th className="px-6 py-3">Tarif/Jam</th>
              <th className="px-6 py-3 text-center">Aksi</th>
            </tr>
          </thead>

          <tbody className="text-center">
            {filteredTalents.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-10 text-gray-400">
                  Data talent tidak ditemukan
                </td>
              </tr>
            ) : (
              filteredTalents.map((t, i) => (
                <tr key={t.id} className="border-t hover:bg-gray-50">
                  <td className="px-6 py-4">
                    {(Meta.page - 1) * Meta.size + i + 1}
                  </td>

                  <td className="px-6 py-4 text-left">
                    <div className="flex items-center gap-2 font-semibold">
                      <img
                        src={
                          t.imageUrl ??
                          "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6"
                        }
                        alt={t.name}
                        className="w-10 h-10 rounded-full object-cover cursor-pointer"
                        onClick={() => {
                          const fileInput = document.createElement("input");
                          fileInput.type = "file";
                          fileInput.accept = "image/*";

                          fileInput.onchange = async (e: any) => {
                            const file = e.target.files?.[0];
                            if (!file) return;

                            try {
                              await updateImageHandler(t.id, file);
                            } catch (err) {
                              alert("Gagal upload gambar");
                            }
                          };

                          fileInput.click();
                        }}
                      />

                      <span>{t.name}</span>
                    </div>
                  </td>

                  <td className="px-6 py-4">{t.genre}</td>
                  <td className="px-6 py-4">{t.category}</td>

                  <td className="px-6 py-4 font-bold text-yellow-700">
                    Rp {t.hourlyRate.toLocaleString("id-ID")}
                  </td>

                  <td className="px-6 py-4 flex justify-center gap-3">
                    <button
                      onClick={() => handleEdit(t)}
                      className="text-blue-600 flex items-center gap-1 hover:underline"
                    >
                      <Pencil size={16} /> Edit
                    </button>
                    <button
                      onClick={() => handleDelete(t.id)}
                      className="text-red-600 flex items-center gap-1 hover:underline"
                    >
                      <Trash2 size={16} /> Hapus
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        {Meta.totalPages >= 1 && (
          <div className="flex justify-end items-center gap-2 p-4 border-t">
            <button
              disabled={!Meta.hasPreviousPage}
              onClick={() =>
                setMeta((prev) => ({ ...prev, page: prev.page - 1 }))
              }
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>

            {Array.from({ length: Meta.totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() =>
                  setMeta((prev) => ({ ...prev, page: i + 1 }))
                }
                className={`px-3 py-1 rounded ${
                  Meta.page === i + 1
                    ? "bg-blue-600 text-white"
                    : "border"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={!Meta.hasNextPage}
              onClick={() =>
                setMeta((prev) => ({ ...prev, page: prev.page + 1 }))
              }
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* MODAL */}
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