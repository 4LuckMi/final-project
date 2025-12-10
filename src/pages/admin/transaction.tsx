import { useState } from "react";
import { useApp } from "../../contexts/AppContext";
import { Download, Search, ArrowDownLeft, ArrowUpRight, Wallet } from "lucide-react";

export default function Transaction(){
    const { transactions } = useApp();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredTransactions = transactions.filter(t => 
        t.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
        t.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const handleExport = () => {
        const columns = ["ID Transaksi", "Keterangan", "Ref Booking", "Tanggal", "Tipe", "Jumlah", "Status"];
        const rows = filteredTransactions.map(t => [
        t.id,
        t.description,
        t.bookingId,
        t.date,
        t.type,
        `Rp ${t.amount.toLocaleString('id-ID')}`,
        t.status
        ]);
    }

    return(
         <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#2D3748]">Transaksi Keuangan</h2>
          <p className="text-[#718096] text-sm">Riwayat pembayaran masuk dan keluar.</p>
        </div>
        <button 
          onClick={handleExport}
          className="bg-white text-[#2D3748] px-4 py-2 rounded-lg border border-[#CBD5E0] hover:bg-gray-50 transition-all flex items-center gap-2 shadow-sm active:scale-95"
        >
          <Download size={18} />
          Export PDF
        </button>
      </div>

      <div className="flex gap-4 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0AEC0]" size={20} />
          <input
            type="text"
            placeholder="Cari ID Transaksi atau Keterangan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-[#CBD5E0] rounded-lg focus:ring-2 focus:ring-[#3182CE] focus:border-[#3182CE] outline-none text-[#2D3748]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-[#CBD5E0] flex items-center justify-between">
           <div>
              <p className="text-sm text-[#718096]">Total Masuk</p>
              <h3 className="text-xl font-bold text-green-600">
                Rp {transactions.filter(t => t.type === 'Payment' && t.status === 'Success').reduce((sum, t) => sum + t.amount, 0).toLocaleString('id-ID')}
              </h3>
           </div>
           <div className="p-3 bg-green-100 text-green-600 rounded-lg">
             <ArrowDownLeft size={24} />
           </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-[#CBD5E0] flex items-center justify-between">
           <div>
              <p className="text-sm text-[#718096]">Total Keluar / Refund</p>
              <h3 className="text-xl font-bold text-red-600">
                Rp {transactions.filter(t => t.type === 'Refund' && t.status === 'Success').reduce((sum, t) => sum + t.amount, 0).toLocaleString('id-ID')}
              </h3>
           </div>
           <div className="p-3 bg-red-100 text-red-600 rounded-lg">
             <ArrowUpRight size={24} />
           </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-[#CBD5E0] flex items-center justify-between">
           <div>
              <p className="text-sm text-[#718096]">Pending</p>
              <h3 className="text-xl font-bold text-yellow-600">
                Rp {transactions.filter(t => t.status === 'Pending').reduce((sum, t) => sum + t.amount, 0).toLocaleString('id-ID')}
              </h3>
           </div>
           <div className="p-3 bg-yellow-100 text-yellow-600 rounded-lg">
             <Wallet size={24} />
           </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-[#CBD5E0] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-[#F7FAFC] border-b border-[#E2E8F0]">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">ID Transaksi</th>
                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Keterangan</th>
                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Tanggal</th>
                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Tipe</th>
                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Jumlah</th>
                <th className="px-6 py-4 text-xs font-semibold text-[#4A5568] uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {filteredTransactions.map(tx => (
                <tr key={tx.id} className="hover:bg-[#F7FAFC] transition-colors">
                  <td className="px-6 py-4 font-mono text-sm text-[#2D3748]">{tx.id}</td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-[#2D3748]">{tx.description}</p>
                    <p className="text-xs text-[#718096]">Ref Booking: {tx.bookingId}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#718096]">{tx.date}</td>
                  <td className="px-6 py-4">
                     <span className={`flex items-center gap-1 text-sm font-medium ${tx.type === 'Payment' ? 'text-green-600' : 'text-red-600'}`}>
                        {tx.type === 'Payment' ? <ArrowDownLeft size={14}/> : <ArrowUpRight size={14}/>}
                        {tx.type}
                     </span>
                  </td>
                  <td className={`px-6 py-4 font-bold ${tx.type === 'Payment' ? 'text-[#2D3748]' : 'text-red-600'}`}>
                    Rp {tx.amount.toLocaleString('id-ID')}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        tx.status === 'Success' ? 'bg-green-100 text-green-700 border-green-200' :
                        tx.status === 'Pending' ? 'bg-yellow-100 text-yellow-700 border-yellow-200' :
                        'bg-red-100 text-red-700 border-red-200'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
              {filteredTransactions.length === 0 && (
                <tr>
                   <td colSpan={6} className="px-6 py-8 text-center text-[#A0AEC0]">Data tidak ditemukan.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    )
}