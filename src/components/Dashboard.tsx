import React from 'react';
import { 
  Package, 
  CheckCircle2, 
  Clock, 
  Wrench, 
  AlertTriangle, 
  ScanLine, 
  PlusCircle, 
  Printer, 
  ArrowRight, 
  Send,
  Building2,
  ListOrdered
} from 'lucide-react';
import { Asset, LoanRequest, UserProfile } from '../types';
import { formatRupiah, formatDate, calculateDaysOverdue } from '../utils/qrUtils';

interface DashboardProps {
  assets: Asset[];
  loans: LoanRequest[];
  currentUser: UserProfile;
  onOpenScanner: () => void;
  onOpenAddAsset: () => void;
  onOpenLoanRequest: () => void;
  onNavigateTab: (tab: 'assets' | 'loans' | 'print' | 'notifications') => void;
  onSendOverdueReminder: (loan: LoanRequest) => void;
  onSelectAsset: (asset: Asset) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  assets,
  loans,
  currentUser,
  onOpenScanner,
  onOpenAddAsset,
  onOpenLoanRequest,
  onNavigateTab,
  onSendOverdueReminder,
  onSelectAsset,
}) => {
  // Metric calculations
  const totalAssets = assets.length;
  const availableAssets = assets.filter((a) => a.status === 'Tersedia').length;
  const borrowedAssets = assets.filter((a) => a.status === 'Dipinjam').length;
  const maintenanceAssets = assets.filter((a) => a.status === 'Perbaikan').length;
  const totalValue = assets.reduce((sum, a) => sum + a.purchasePrice, 0);

  const overdueLoans = loans.filter((l) => l.status === 'Terlambat');
  const pendingLoans = loans.filter((l) => l.status === 'Perlu Persetujuan');

  // Category statistics
  const categories = Array.from(new Set(assets.map((a) => a.category)));
  const categoryStats = categories.map((cat) => {
    const count = assets.filter((a) => a.category === cat).length;
    const percentage = Math.round((count / totalAssets) * 100) || 0;
    return { category: cat, count, percentage };
  });

  return (
    <div className="space-y-6">
      
      {/* Welcome Banner */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 text-slate-800 shadow-sm relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-600 border border-blue-200">
                Sistem Inventaris Aktif
              </span>
              <span className="text-xs text-slate-400">| Jakarta HQ</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-800">
              Manajemen Inventaris & QR Aset Kantor
            </h1>
            <p className="text-sm text-slate-500 mt-1 max-w-xl">
              Lacak keberadaan barang, kelola alur peminjaman antar departemen, dan pantau status pemeliharaan secara real-time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenScanner}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-200 transition-all cursor-pointer"
            >
              <ScanLine className="w-4 h-4" />
              <span>Pindai QR Code</span>
            </button>
            {currentUser.role === 'admin' ? (
              <button
                onClick={onOpenAddAsset}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold text-xs transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-blue-600" />
                <span>Tambah Aset Baru</span>
              </button>
            ) : (
              <button
                onClick={onOpenLoanRequest}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold text-xs transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-emerald-600" />
                <span>Ajukan Peminjaman</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* OVERDUE ALERTS BANNER (If any) */}
      {overdueLoans.length > 0 && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-rose-100 text-rose-600 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-rose-900">
                ⚠️ PERINGATAN: Ada {overdueLoans.length} Peminjaman Terlambat
              </h4>
              <p className="text-xs text-rose-700 mt-0.5">
                Barang belum dikembalikan hingga tenggat waktu yang ditentukan. Kirimkan notifikasi pengingat ke peminjam.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateTab('loans')}
            className="self-start sm:self-center px-3.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shrink-0 transition-all cursor-pointer flex items-center gap-1.5 shadow-xs"
          >
            <span>Tindak Lanjuti</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* STAT METRICS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        
        {/* Total Assets */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 text-slate-800 shadow-sm">
          <p className="text-slate-500 text-xs font-medium mb-1">Total Aset Terdaftar</p>
          <h3 className="text-3xl font-bold text-slate-800">{totalAssets}</h3>
          <p className="text-slate-500 text-[11px] mt-2 font-medium">
            Nilai: <span className="text-slate-800 font-bold">{formatRupiah(totalValue)}</span>
          </p>
        </div>

        {/* Available */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-medium mb-1">Aset Tersedia</p>
          <h3 className="text-3xl font-bold text-emerald-600">{availableAssets}</h3>
          <p className="text-emerald-600 text-[10px] mt-2 font-bold">Siap di gudang/ruangan</p>
        </div>

        {/* Borrowed */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-medium mb-1">Sedang Dipinjam</p>
          <h3 className="text-3xl font-bold text-blue-600">{borrowedAssets}</h3>
          <p className="text-blue-600 text-[10px] mt-2 font-bold">{pendingLoans.length} Menunggu persetujuan</p>
        </div>

        {/* Maintenance */}
        <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-medium mb-1">Kondisi Perlu Servis</p>
          <h3 className="text-3xl font-bold text-amber-600">{maintenanceAssets}</h3>
          <p className="text-slate-400 text-[10px] mt-2">Dalam pemeliharaan</p>
        </div>

        {/* Overdue */}
        <div className="col-span-2 lg:col-span-1 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <p className="text-slate-500 text-xs font-medium mb-1">Peminjaman Terlambat</p>
          <h3 className="text-3xl font-bold text-rose-600">{overdueLoans.length}</h3>
          <p className="text-rose-600 text-[10px] mt-2 font-bold">Perlu tindakan langsung</p>
        </div>

      </div>

      {/* MAIN TWO-COLUMN DASHBOARD CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT 2-COLS: Active Loans & Pending Approvals */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Pending Approval Section (if any) */}
          {pendingLoans.length > 0 && (
            <div className="p-5 rounded-2xl bg-white border border-amber-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-amber-100 text-amber-700">
                    <Clock className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-800">
                    Pengajuan Peminjaman Perlu Persetujuan ({pendingLoans.length})
                  </h3>
                </div>
                <button
                  onClick={() => onNavigateTab('loans')}
                  className="text-xs text-blue-600 hover:text-blue-700 font-bold cursor-pointer"
                >
                  Buka Kelola
                </button>
              </div>

              <div className="space-y-2.5">
                {pendingLoans.map((loan) => (
                  <div
                    key={loan.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-slate-800">{loan.assetName}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-200 text-slate-700 font-bold">
                          {loan.assetId}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">
                        Peminjam: <span className="text-slate-900 font-semibold">{loan.borrowerName}</span> ({loan.department})
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        Tgl Pinjam: {formatDate(loan.startDate)} sd {formatDate(loan.expectedReturnDate)}
                      </p>
                    </div>

                    <button
                      onClick={() => onNavigateTab('loans')}
                      className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold self-start sm:self-center transition-all cursor-pointer shadow-xs"
                    >
                      Proses Persetujuan
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Overdue Items Quick Action List */}
          {overdueLoans.length > 0 && (
            <div className="p-5 rounded-2xl bg-white border border-rose-200 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  <h3 className="text-sm font-bold text-slate-800">
                    Peminjaman Terlambat (Membutuhkan Notifikasi)
                  </h3>
                </div>
              </div>

              <div className="space-y-3">
                {overdueLoans.map((loan) => {
                  const overdueDays = calculateDaysOverdue(loan.expectedReturnDate);
                  return (
                    <div
                      key={loan.id}
                      className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">{loan.assetName}</span>
                          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-700">
                            Terlambat {overdueDays} Hari
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">
                          Dipinjam oleh: <span className="text-slate-900 font-semibold">{loan.borrowerName}</span> ({loan.department})
                        </p>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          Tenggat Kembali: <span className="text-rose-700 font-bold">{formatDate(loan.expectedReturnDate)}</span>
                        </p>
                      </div>

                      <button
                        onClick={() => onSendOverdueReminder(loan)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold self-start sm:self-center transition-all cursor-pointer shadow-xs"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Kirim Notifikasi</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quick Assets Preview Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <h4 className="font-bold text-slate-800 text-sm">Aset Terbaru</h4>
              <button
                onClick={() => onNavigateTab('assets')}
                className="text-blue-600 text-xs font-semibold hover:text-blue-700 cursor-pointer"
              >
                Lihat Semua ({assets.length})
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] uppercase text-slate-400 font-bold">
                  <tr>
                    <th className="px-6 py-3">ID / QR</th>
                    <th className="px-6 py-3">Nama Aset</th>
                    <th className="px-6 py-3">Kategori</th>
                    <th className="px-6 py-3">Status</th>
                    <th className="px-6 py-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {assets.slice(0, 5).map((asset) => (
                    <tr key={asset.id} className="text-sm text-slate-600 hover:bg-slate-50/60 transition-colors">
                      <td className="px-6 py-4 font-mono text-xs font-bold text-slate-900">{asset.id}</td>
                      <td className="px-6 py-4 font-semibold text-slate-800">{asset.name}</td>
                      <td className="px-6 py-4">{asset.category}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-2.5 py-1 text-[10px] font-bold rounded-full uppercase ${
                            asset.status === 'Tersedia'
                              ? 'bg-emerald-100 text-emerald-700'
                              : asset.status === 'Dipinjam'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-amber-100 text-amber-700'
                          }`}
                        >
                          {asset.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <button
                          onClick={() => onSelectAsset(asset)}
                          className="px-3 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all cursor-pointer"
                        >
                          Detail / QR
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Category Breakdown & Quick Actions */}
        <div className="space-y-6">
          
          {/* Quick Actions Shortcuts */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-3">Aksi Cepat Inventaris</h3>
            
            <div className="grid grid-cols-2 gap-2.5">
              <button
                onClick={onOpenScanner}
                className="p-3 rounded-xl bg-blue-50 hover:bg-blue-100 border border-blue-200 text-blue-700 flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-blue-600 text-white shadow-xs group-hover:scale-105 transition-transform">
                  <ScanLine className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold">Pindai QR Aset</span>
              </button>

              <button
                onClick={onOpenLoanRequest}
                className="p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-emerald-600 text-white shadow-xs group-hover:scale-105 transition-transform">
                  <PlusCircle className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold">Pinjam Barang</span>
              </button>

              <button
                onClick={onOpenAddAsset}
                className="p-3 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-slate-800 text-white group-hover:scale-105 transition-transform">
                  <Package className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold">Tambah Aset</span>
              </button>

              <button
                onClick={() => onNavigateTab('print')}
                className="p-3 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer group"
              >
                <div className="p-2 rounded-lg bg-indigo-600 text-white shadow-xs group-hover:scale-105 transition-transform">
                  <Printer className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold">Cetak Label QR</span>
              </button>
            </div>
          </div>

          {/* Category Distribution Chart/Progress */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center justify-between">
              <span>Distribusi Kategori</span>
              <span className="text-xs text-slate-400 font-normal">{categories.length} Kategori</span>
            </h3>

            <div className="space-y-3.5">
              {categoryStats.map((stat) => (
                <div key={stat.category}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-700 font-medium">{stat.category}</span>
                    <span className="text-slate-500 font-mono">
                      {stat.count} barang ({stat.percentage}%)
                    </span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Scan / Access Banner (matching dark accent card from design) */}
          <div className="bg-slate-900 p-5 rounded-2xl shadow-xl text-white relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1">Akses Cepat</p>
              <h4 className="font-bold mb-3 text-sm">Lokasi Inventaris</h4>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center shrink-0">
                  <Building2 className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-300">Gudang Utama A</p>
                  <p className="text-lg font-bold">85% Kapasitas</p>
                </div>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full -mr-16 -mt-16 blur-2xl"></div>
          </div>

        </div>

      </div>

    </div>
  );
};
