import { useEffect, useState } from "react";
import { ArrowDownLeft, Download } from "lucide-react";
import { useTransactionStore } from "../../store/transactionStore";
import { useBookingStore } from "../../store/bookingStore";
import DashboardCard from "../../Component/admin/molecules/CardAdmin";
import * as XLSX from 'xlsx';
import { useTalentStore } from "../../store/talent.store";
import type { Paging } from "../../store/types/api.types";
import Swal from "sweetalert2";

export default function Transaction() {
  /* ================= STATE ================= */
  const [selectedStatus, setSelectedStatus] = useState('');
  const [meta, setMeta] = useState<Paging>({
    page: 1,
    size: 5,
    totalItems: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPreviousPage: false,
  });
  const { transactions, fetchTransaction, isLoading, error, fetchTransactionAll } = useTransactionStore();
  const { Bookings, fetchBooking } = useBookingStore();
  const { talents, fetchTalent } = useTalentStore();

  const loadTransactions = async () => {
    try {
      const res = await fetchTransaction(
        {
          page: meta.page,
          size: meta.size,
        } as any,
        selectedStatus || undefined
      );

      if (res?.paging) {
        setMeta(res.paging);
      }
    } catch (err) {
      console.error("Gagal load transaksi:", err);
    }
  };

  useEffect(() => {
    fetchBooking({ page: 1, size: 1000 } as any);
    fetchTalent({ page: 1, size: 1000 } as any);
  }, []);

  useEffect(() => {
    loadTransactions();
  }, [meta.page, meta.size, selectedStatus]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'settlement':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'capture':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'expire':
        return 'bg-red-100 text-red-700 border-red-200';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusName = (status: string) => {
    switch (status) {
      case 'pending':
        return 'PENDING';
      case 'EXPIRE':
        return 'FAILED';
      default:
        return "PAID";
    }
  }

  const totalMasuk = transactions?.reduce((sum, t) => sum + t.grossAmount, 0) ?? 0;

  const handleExportExcel = async () => {
  const allTransactions = await fetchTransactionAll();

    if (!allTransactions.data || allTransactions.data.length === 0) {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Tidak ada data untuk diexport",
      });
      return;
    }

    const excelData = allTransactions.data.map((tx, index) => {
      const booking = Bookings?.find(b => b.id === tx.bookingId);
      const talent = talents?.find(t => t.id === booking?.talentId);

      return {
        No: index + 1,
        "ID Transaksi": tx.id,
        "Tujuan Booking": booking?.purpose ?? "-",
        "Nama Talent": talent?.name ?? "-",
        Tanggal: tx.createdAt,
        Bank: tx.bank ?? "-",
        "Metode Pembayaran": tx.paymentType,
        "Jumlah (Rp)": tx.grossAmount,
        Status: tx.transactionStatus,
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(excelData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Transaksi");

    XLSX.writeFile(
      workbook,
      `Transaksi_${new Date().toISOString().slice(0, 10)}.xlsx`
    );
  };

  if (error) return <div className="p-10 text-red-500 font-semibold">{error}</div>;

  return (
    <div className="space-y-6 px-4 sm:px-6 lg:px-10 py-6">
      <div className="flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <h2 className="font-bold text-[#2D3748] text-2xl sm:text-3xl">Transaksi Keuangan</h2>
          <p className="text-[#718096] text-sm">Kelola dan pantau seluruh arus kas pembayaran.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between bg-white p-4 rounded-xl border border-[#CBD5E0]">
        <div className="flex flex-col md:flex-row flex-1 gap-3">

          <select
            value={selectedStatus}
            onChange={(e) => {
              setSelectedStatus(e.target.value);
              setMeta(prev => ({ ...prev, page: 1 }));
            }}
            className="px-4 py-2 bg-white border border-[#CBD5E0] rounded-lg outline-none text-sm min-w-[180px]"
          >
            <option value="">Semua Status</option>
            <option value="PENDING">Pending</option>
            <option value="PAID">Settlement / Success</option>
            <option value="FAILED">Failed</option>
          </select>
        </div>

        <button
          onClick={handleExportExcel}
          className="bg-[#2D3748] text-white px-4 py-2 rounded-lg hover:bg-black flex items-center justify-center gap-2 active:scale-95 transition text-sm"
        >
          <Download size={16} /> Export ke Excel
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <DashboardCard
          title="Total Nominal (Halaman Ini)"
          value={`Rp ${totalMasuk.toLocaleString('id-ID')}`}
          icon={ArrowDownLeft}
          bgClass="bg-white"
          textClass="text-blue-600"
        />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-[#CBD5E0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left">
            <thead className="bg-[#F7FAFC] border-b text-[#718096]">
              <tr>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-center">No</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider">Keterangan / Tujuan</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-center">Tanggal</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-center">Metode</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-right">Jumlah</th>
                <th className="px-6 py-4 font-semibold uppercase tracking-wider text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {isLoading ? (
                <tr><td colSpan={6} className="py-20 text-center text-gray-400">Memuat data transaksi...</td></tr>
              ) : transactions?.length === 0 ? (
                <tr><td colSpan={6} className="py-20 text-center text-gray-400">Tidak ada transaksi ditemukan</td></tr>
              ) : (
                transactions?.map((tx, index) => {
                  const booking = Bookings?.find(b => b.id === tx.bookingId);
                  const talent = talents?.find(t => t.id === booking?.talentId);
                  return (
                    <tr key={tx.id} className="hover:bg-[#F7FAFC] transition-colors">
                      <td className="px-6 py-4 text-center text-gray-500">
                        {(meta.page - 1) * meta.size + index + 1}
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-[#2D3748]">{booking?.purpose ?? 'Tanpa Keterangan'}</p>
                        <p className="text-xs text-[#718096]">Talent: {talent?.name ?? '-'}</p>
                        <p className="text-[10px] text-blue-500 font-mono mt-1">{tx.id}</p>
                      </td>
                      <td className="px-6 py-4 text-center text-gray-600">
                        {tx.createdAt.split(' ')[0]}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex flex-col items-center">
                          <span className="text-xs font-bold text-gray-700">{tx.paymentType?.replace('_', ' ')}</span>
                          <span className="text-[10px] text-gray-400">{tx.bank?.toUpperCase() ?? '-'}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-right font-bold text-[#2D3748]">
                        Rp {tx.grossAmount.toLocaleString('id-ID')}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold border ${getStatusColor(tx.transactionStatus)}`}>
                          {getStatusName(tx.transactionStatus)}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 p-6 border-t bg-[#F7FAFC]">
          <span className="text-xs text-[#718096]">
            Total {meta.totalItems} data ditemukan
          </span>
          <div className="flex items-center gap-2">
            <button
              disabled={!meta.hasPreviousPage || isLoading}
              onClick={() => setMeta(prev => ({ ...prev, page: prev.page - 1 }))}
              className="px-4 py-2 text-sm border rounded-lg bg-white hover:bg-gray-50 disabled:opacity-50 transition shadow-sm"
            >
              Previous
            </button>
            
            <div className="flex gap-1">
              {Array.from({ length: meta.totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => setMeta(prev => ({ ...prev, page: i + 1 }))}
                  className={`w-9 h-9 text-sm rounded-lg border transition shadow-sm ${
                    meta.page === i + 1 
                      ? "bg-[#3182CE] text-white border-[#3182CE]" 
                      : "bg-white text-gray-600 border-[#CBD5E0] hover:bg-gray-50"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>

            <button
              disabled={!meta.hasNextPage || isLoading}
              onClick={() => setMeta(prev => ({ ...prev, page: prev.page + 1 }))}
              className="px-4 py-2 text-sm border rounded-lg bg-white hover:bg-gray-50 disabled:opacity-50 transition shadow-sm"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}