import { Plus, User, Shield, X, Edit, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useDataUserStore } from "../../store/userAdmin.store";
import { useForm, type SubmitHandler } from "react-hook-form";
import type { AccountAdminRequest } from "../../store/types/allUser";
import { useAuthStore } from "../../store/auth.store";
import type { Paging } from "../../store/types/api.types";
import Swal from "sweetalert2";

export default function AdminAccountPage() {

  const {
    dataUsers,
    fetchDataUser,
    createHandler,
    updateHandler,
    deleteHandler,
    isLoading,
  } = useDataUserStore();

  const {user} = useAuthStore();

  const isSuperAdmin = dataUsers?.filter(
    (u) => u.role === "ROLE_SUPERADMIN"
  );


  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [meta, setMeta] = useState<Paging>({
      page: 1,
      size: 5,
      totalItems: 0,
      totalPages: 0,
      hasNextPage: false,
      hasPreviousPage: false,
    });

  const { register, handleSubmit, reset , formState: { errors }} =
    useForm<AccountAdminRequest>();

    const loadUsers = async () => {
    const res = await fetchDataUser({
      page: meta.page,
      size: meta.size,
    } as any, "ROLE_ADMIN"
  );
    if (res?.paging) setMeta(res.paging);
  };

  useEffect(() => {
    loadUsers();
  }, [meta.page, meta.size, "ROLE_ADMIN"]);

  const onSubmit: SubmitHandler<AccountAdminRequest> = async (
    data
  ) => {
    try {
      const payload: AccountAdminRequest = {
        ...data,
        profileRequest: null,
      };

      if (editingId) {
        await updateHandler(editingId, payload);
      } else {
        await createHandler(payload);
      }

      reset();
      setEditingId(null);
      setIsModalOpen(false);
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Gagal menyimpan data admin",
      })
    }
  };

  const handleEdit = (acc: any) => {
    setEditingId(acc.id);
    reset({
      userName: acc.username,
      email: acc.email,
      role: acc.role,
      profileRequest: null, // 🔥 WAJIB
    });
    setIsModalOpen(true);
  };

  const openDelete = (id: number) => {
    setDeleteId(id);
    setIsDeleteOpen(true);
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    await deleteHandler(deleteId);
    setDeleteId(null);
    setIsDeleteOpen(false);
  };

  const admins = dataUsers?.filter(
    (u) => u.role === "ROLE_ADMIN" || u.role === "ROLE_SUPERADMIN"
  );

  return (
    <div className="space-y-6 px-4 sm:px-6 lg:px-10">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <div>
          <h2 className="font-bold text-[#2D3748] text-2xl sm:text-3xl lg:text-4xl">
            Manajemen Admin
          </h2>
          <p className="text-[#718096] text-sm">
            Kelola akses staff dan administrator.
          </p>
        </div>

        {user?.role === "ROLE_SUPERADMIN" && (
          <button
            onClick={() => {
              reset({
                userName: "",
                email: "",
                role: "ROLE_ADMIN",
                profileRequest: null,
              });
              setEditingId(null);
              setIsModalOpen(true);
            }}
            className="bg-[#3182CE] text-white px-4 py-2 rounded-lg
                       flex items-center gap-2
                       w-full sm:w-auto justify-center"
          >
            <Plus size={18} /> Tambah Admin
          </button>
        )}
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F7FAFC] border-b hidden md:table-header-group">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold uppercase">
                  No
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase">
                  Username
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase">
                  Email
                </th>
                <th className="px-6 py-4 text-xs font-semibold uppercase">
                  Role
                </th>
                {isSuperAdmin && (
                  <th className="px-6 py-4 text-xs font-semibold uppercase text-right">
                    Aksi
                  </th>
                )}
              </tr>
            </thead>

            <tbody className="divide-y">
              {admins?.map((acc, index) => (
                <tr
                  key={acc.id}
                  className="hover:bg-[#F7FAFC] flex flex-col md:table-row border-b md:border-none"
                >
                  <td className="px-4 py-3 md:px-6 md:py-4 items-center">
                    <span className="font-medium">{index + 1}</span>
                  </td>
                  <td className="px-4 py-3 md:px-6 md:py-4 flex items-center gap-2">
                    <User size={16} />
                    <span className="font-medium">{acc.username}</span>
                  </td>

                  <td className="px-4 py-3 md:px-6 md:py-4 text-sm text-gray-600">
                    <span className="md:hidden font-semibold">Email: </span>
                    {acc.email}
                  </td>

                  <td className="px-4 py-3 md:px-6 md:py-4">
                    <span
                      className={`px-2 py-1 text-xs rounded-full
                                  inline-flex items-center gap-1 w-fit ${
                        acc.role === "ROLE_SUPERADMIN"
                          ? "bg-purple-100 text-purple-700"
                          : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      <Shield size={12} />
                      {acc.role === "ROLE_SUPERADMIN"
                        ? "Super Admin"
                        : "Admin"}
                    </span>
                  </td>

                  {user?.role === "ROLE_SUPERADMIN" && (
                    <td className="px-4 py-3 md:px-6 md:py-4 flex md:table-cell justify-end gap-2 text-right">
                      <button
                        onClick={() => handleEdit(acc)}
                        className="p-2 hover:bg-blue-50 rounded"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => openDelete(acc.id)}
                        className="p-2 hover:bg-red-50 rounded text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </td>
                  )}
                </tr>
              ))}

              {admins?.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="text-center py-8 text-gray-400"
                  >
                    Data admin kosong
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        {meta.totalPages >= 1 && (
          <div className="flex flex-wrap justify-center md:justify-end gap-2 p-4">
            <button
              disabled={!meta.hasPreviousPage}
              onClick={() =>
                setMeta((prev) => ({ ...prev, page: prev.page - 1 }))
              }
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              Prev
            </button>

            {Array.from({ length: meta.totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() =>
                  setMeta((prev) => ({ ...prev, page: i + 1 }))
                }
                className={`px-3 py-1 rounded ${
                  meta.page === i + 1
                    ? "bg-blue-600 text-white"
                    : "border"
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              disabled={!meta.hasNextPage}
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
      </div>

      {/* MODAL UPDATE / CREATE */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl w-full mx-4 sm:max-w-md">
            <div className="p-4 sm:p-6 border-b flex justify-between">
              <h3 className="font-bold text-lg">
                {editingId ? "Edit Admin" : "Tambah Admin"}
              </h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X />
              </button>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="p-4 sm:p-6 space-y-3 sm:space-y-4"
            >
              {/* Username */}
              <div className="space-y-1">
                <label>Username</label>
                <input
                  {...register("userName", { required: true })}
                  placeholder="Username"
                  className="w-full border p-2 rounded"
                />
                {errors.userName && (
                  <p className="text-red-600 text-xs">Isi username</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label>Email</label>
                <input
                  {...register("email", { required: true })}
                  placeholder="Email"
                  className="w-full border p-2 rounded"
                />
                {errors.email && (
                  <p className="text-red-600 text-xs">Isi email</p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-1">
                <label>Nomor Telepon</label>
                <input
                  {...register("phoneNumber", { 
                    required: "nomor telepon harus diisi", 
                    pattern:{ 
                      value: /^\d{10,13}$/,
                      message: "Nomor telepon harus 10–13 digit angka"
                    }})}
                  placeholder="Nomor Telepon"
                  className="w-full border p-2 rounded"
                />
                {errors.phoneNumber && (
                  <p className="text-red-600 text-xs">
                    {errors.phoneNumber.message}
                  </p>
                )}
              </div>

              {/* Password */}
              {!editingId && (
                <div className="space-y-1">
                  <label>Password</label>
                  <input
                    type="password"
                    {...register("password", { required: true })}
                    placeholder="Password"
                    className="w-full border p-2 rounded"
                  />
                  {errors.password && (
                    <p className="text-red-600 text-xs">Isi password</p>
                  )}
                </div>
              )}

              <input
                type="hidden"
                {...register("role")}
                value="ROLE_ADMIN"
              />

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="border px-4 py-2 rounded"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="bg-blue-600 text-white px-6 py-2 rounded"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isDeleteOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full mx-4 sm:max-w-sm">
            <h3 className="font-bold text-red-600 text-lg">
              Hapus Admin?
            </h3>
            <p className="text-gray-500 mt-2">
              Data tidak dapat dikembalikan.
            </p>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setIsDeleteOpen(false)}
                className="border px-4 py-2 rounded"
              >
                Batal
              </button>
              <button
                onClick={confirmDelete}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}