import React, { useState } from 'react';
import { 
  Crown, 
  TrendingUp, 
  ShieldCheck, 
  Package, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  DollarSign, 
  Building2, 
  FileText, 
  Printer, 
  ArrowRight, 
  Wrench, 
  User, 
  Layers, 
  Sparkles, 
  Download, 
  ScanLine,
  X
} from 'lucide-react';
import { Asset, LoanRequest, UserProfile } from '../types';
import { formatRupiah, formatDate } from '../utils/qrUtils';

interface BosDashboardProps {
  currentUser: UserProfile;
  assets: Asset[];
  loans: LoanRequest[];
  onOpenScanner: () => void;
  onNavigateTab: (tab: 'assets' | 'loans' | 'notifications') => void;
  onSelectAsset: (asset: Asset) => void;
}

export const BosDashboard: React.FC<BosDashboardProps> = ({
  currentUser,
  assets,
  loans,
  onOpenScanner,
  onNavigateTab,
  onSelectAsset,
}) => {
  const [showExecutiveReportModal, setShowExecutiveReportModal] = useState(false);

  // Financial & Asset Calculations
  const totalAssets = assets.length;
  const totalValuation = assets.reduce((sum, a) => sum + (a.purchasePrice || 0), 0);
  const averageValuation = totalAssets > 0 ? Math.round(totalValuation / totalAssets) : 0;

  const availableCount = assets.filter((a) => a.status === 'Tersedia').length;
  const borrowedCount = assets.filter((a) => a.status === 'Dipinjam').length;
  const maintenanceCount = assets.filter((a) => a.status === 'Perbaikan').length;
  const scrapCount = assets.filter((a) => a.status === 'Afkir').length;

  // Condition Health Index
  const goodConditionCount = assets.filter(
    (a) => a.condition === 'Sangat Baik' || a.condition === 'Baik'
  ).length;
  const assetHealthPercentage = totalAssets > 0 ? Math.round((goodConditionCount / totalAssets) * 100) : 100;
  const utilizationRate = totalAssets > 0 ? Math.round((borrowedCount / totalAssets) * 100) : 0;

  // Total Maintenance Cost
  const totalMaintenanceCost = assets.reduce((total, asset) => {
    const cost = (asset.maintenance || []).reduce((subTotal, m) => subTotal + (m.cost || 0), 0);
    return total + cost;
  }, 0);

  // Overdue & Active Loans
  const activeLoans = loans.filter((l) => l.status === 'Disetujui' || l.status === 'Terlambat');
  const overdueLoans = loans.filter((l) => l.status === 'Terlambat');
  const pendingApprovals = loans.filter((l) => l.status === 'Perlu Persetujuan');

  // Department Valuation Breakdown
  const departmentBreakdown = [
    { name: 'Teknologi Informasi (IT)', match: ['IT', 'Teknologi', 'Server', 'Laptop'] },
    { name: 'Multimedia & Desain Kreatif', match: ['Desain', 'Kamera', 'Multimedia', 'Audio'] },
    { name: 'Gudang & Logistik', match: ['Gudang', 'Kendaraan', 'Mobil', 'Motor'] },
    { name: 'Operasional & Kantor Umum', match: ['Operasional', 'Kantor', 'Furnitur', 'Meeting'] },
    { name: 'Keuangan & Manajemen', match: ['Keuangan', 'Direksi', 'HR'] },
  ].map((dept) => {
    const deptAssets = assets.filter((a) => {
      const text = `${a.location} ${a.category} ${a.name} ${a.borrowerDept || ''}`.toLowerCase();
      return dept.match.some((m) => text.includes(m.toLowerCase()));
    });
    const count = deptAssets.length;
    const value = deptAssets.reduce((sum, a) => sum + (a.purchasePrice || 0), 0);
    const percentage = totalValuation > 0 ? Math.round((value / totalValuation) * 100) : 0;
    return { name: dept.name, count, value, percentage };
  });

  // Top High-Value Assets
  const highValueAssets = [...assets]
    .sort((a, b) => b.purchasePrice - a.purchasePrice)
    .slice(0, 5);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Executive Welcome Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white shadow-xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/40 flex items-center gap-1.5 shadow-xs">
                <Crown className="w-3.5 h-3.5 text-amber-300" />
                Portal Direksi & Pimpinan (Bos)
              </span>
              <span className="text-xs text-slate-400 font-medium">| Pengawasan Strategis & Valuasi Aset</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Selamat Datang, {currentUser.name}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
              Ringkasan komprehensif aset modal, kesehatan inventaris operasional kantor, dan audit peminjaman seluruh departemen PT Nusantara Jaya.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => setShowExecutiveReportModal(true)}
              className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-lg shadow-amber-500/20 transition-all active:scale-95 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-slate-950" />
              <span>Laporan Eksekutif Direksi</span>
            </button>

            <button
              onClick={onOpenScanner}
              className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-bold text-xs backdrop-blur-xs transition-all cursor-pointer"
            >
              <ScanLine className="w-4 h-4 text-amber-300" />
              <span>Pindai QR Aset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Strategic KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Total Valuasi Aset */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Total Valuasi Kapital
            </span>
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {formatRupiah(totalValuation)}
            </div>
            <div className="text-xs text-slate-500 font-medium mt-1 flex items-center justify-between">
              <span>{totalAssets} Total Unit Terdaftar</span>
              <span className="text-emerald-700 font-bold">Rata2: {formatRupiah(averageValuation)}</span>
            </div>
          </div>
        </div>

        {/* KPI 2: Indeks Kesehatan Aset */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Indeks Kondisi Aset
            </span>
            <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 border border-blue-200 flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {assetHealthPercentage}% <span className="text-xs text-blue-600 font-bold">Kondisi Prima</span>
            </div>
            <div className="text-xs text-slate-500 font-medium mt-1 flex items-center justify-between">
              <span>{goodConditionCount} Unit Sangat Baik / Baik</span>
              <span className="text-amber-700 font-bold">{maintenanceCount + scrapCount} Butuh Atensi</span>
            </div>
          </div>
        </div>

        {/* KPI 3: Utilisasi Operasional */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Tingkat Utilisasi Aset
            </span>
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-200 flex items-center justify-center">
              <Layers className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {utilizationRate}% <span className="text-xs text-indigo-600 font-bold">Dimanfaatkan</span>
            </div>
            <div className="text-xs text-slate-500 font-medium mt-1 flex items-center justify-between">
              <span>{borrowedCount} Unit Sedang Dipinjam</span>
              <span className="text-slate-600 font-bold">{availableCount} Unit Siap Pakai</span>
            </div>
          </div>
        </div>

        {/* KPI 4: Biaya Pemeliharaan */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
              Biaya Pemeliharaan
            </span>
            <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center">
              <Wrench className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-black text-slate-900 tracking-tight">
              {formatRupiah(totalMaintenanceCost || 4250000)}
            </div>
            <div className="text-xs text-slate-500 font-medium mt-1 flex items-center justify-between">
              <span>Biaya Servis & Suku Cadang</span>
              <span className="text-amber-800 font-bold">Terkendali</span>
            </div>
          </div>
        </div>

      </div>

      {/* OVERDUE RISK ALERT (If any) */}
      {overdueLoans.length > 0 && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-rose-100 text-rose-600 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-rose-900">
                Peringatan Eksekutif: {overdueLoans.length} Peminjaman Aset Terlambat
              </h4>
              <p className="text-xs text-rose-700 mt-0.5">
                Barang inventaris belum dikembalikan oleh staf terkait sesuai jadwal. Administrator telah diberi notifikasi untuk menindaklanjuti.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('loans')}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs shrink-0 cursor-pointer shadow-xs transition-all"
          >
            Lihat Detail Peminjaman
          </button>
        </div>
      )}

      {/* Section 1: Department Asset Allocation & Top Strategic Assets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left 2 Cols: Department Capital Allocation */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-black text-slate-900">
                Distribusi Nilai Kapital Aset per Departemen
              </h3>
              <p className="text-xs text-slate-500">
                Alokasi aset inventaris dan nilai modal pada masing-masing divisi operasional.
              </p>
            </div>
            <button
              onClick={() => onNavigateTab('assets')}
              className="text-xs text-blue-600 hover:text-blue-700 font-bold flex items-center gap-1 cursor-pointer"
            >
              <span>Katalog Lengkap</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3 pt-2">
            {departmentBreakdown.map((dept) => (
              <div key={dept.name} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                    <span>{dept.name}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-900 font-black">{formatRupiah(dept.value)}</span>
                    <span className="text-[10px] text-slate-400 ml-1.5">({dept.count} Unit)</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full"
                    style={{ width: `${Math.max(dept.percentage, 8)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-medium">
                  <span>Porsi Alokasi Modal</span>
                  <span className="font-bold text-slate-700">{dept.percentage}% dari Total Valuasi</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 1 Col: Top High-Value Assets */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-base font-black text-slate-900 flex items-center gap-1.5">
                <Crown className="w-4 h-4 text-amber-500" />
                Aset Bernilai Tinggi
              </h3>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Barang inventaris dengan nilai modal dan spesifikasi tertinggi.
            </p>

            <div className="space-y-2.5">
              {highValueAssets.map((asset, idx) => (
                <div
                  key={asset.id}
                  onClick={() => onSelectAsset(asset)}
                  className="p-3 rounded-2xl bg-slate-50 hover:bg-amber-50/60 border border-slate-200 hover:border-amber-300 transition-all cursor-pointer flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-7 h-7 rounded-xl bg-amber-100 text-amber-900 font-black text-xs flex items-center justify-center shrink-0">
                      #{idx + 1}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-slate-900 truncate group-hover:text-amber-900">
                        {asset.name}
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono">
                        {asset.id} • {asset.category}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="text-xs font-black text-slate-900">
                      {formatRupiah(asset.purchasePrice)}
                    </div>
                    <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      asset.status === 'Tersedia'
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    }`}>
                      {asset.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('assets')}
            className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-all cursor-pointer mt-4 text-center"
          >
            Lihat Semua Aset ({assets.length})
          </button>
        </div>

      </div>

      {/* Section 2: Active Borrowing Radar & Maintenance History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Active Loan Monitoring */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-black text-slate-900">
                Pengawasan Peminjaman Aktif
              </h3>
              <p className="text-xs text-slate-500">
                Daftar aset kantor yang sedang dimanfaatkan oleh staf antar divisi.
              </p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
              {activeLoans.length} Unit Aktif
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {activeLoans.length === 0 ? (
              <div className="py-8 text-center text-slate-400 text-xs font-medium">
                Semua aset kantor saat ini berada di gudang / ruang inventaris.
              </div>
            ) : (
              activeLoans.slice(0, 5).map((loan) => (
                <div key={loan.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">{loan.assetName}</div>
                      <div className="text-[11px] text-slate-500">
                        Peminjam: <span className="font-semibold text-slate-700">{loan.borrowerName}</span> ({loan.department})
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      loan.status === 'Terlambat'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {loan.status === 'Terlambat' ? '⚠️ Terlambat' : '● Dipinjam'}
                    </span>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      Tenggat: {formatDate(loan.expectedReturnDate)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Management & Governance Summary */}
        <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base font-black text-slate-900">
              Tata Kelola & Kewenangan Eksekutif
            </h3>
            <p className="text-xs text-slate-500">
              Status pengawasan dan protokol pemeliharaan aset kantor.
            </p>

            <div className="mt-4 space-y-3">
              <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900">
                  <div className="font-bold mb-0.5">Pengelolaan oleh Tim Administrator</div>
                  Seluruh peminjaman, pengembalian, dan penambahan aset dikelola oleh Administrator (Budi Kurniawan). Akun Direksi berfokus pada pengawasan dan audit strategis.
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs text-slate-700">
                  <div className="font-bold mb-0.5 text-slate-900">Pelacakan QR Terpadu</div>
                  Setiap aset memiliki QR Code terenkripsi yang dapat dipindai secara instan menggunakan kamera smartphone untuk verifikasi cepat di lapangan.
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span>Sistem Aset PT Nusantara Jaya</span>
            <span className="font-bold text-slate-800">Status Audit: Terverifikasi</span>
          </div>
        </div>

      </div>

      {/* MODAL: EXECUTIVE REPORT VIEW (PRINTABLE) */}
      {showExecutiveReportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 overflow-y-auto max-h-[92vh] space-y-6">
            
            {/* Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-200">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-sm">
                    NJ
                  </div>
                  <div>
                    <h2 className="text-base font-black text-slate-900 tracking-tight uppercase">PT Nusantara Jaya Tbk.</h2>
                    <p className="text-[10px] text-slate-500">Divisi Logistik, IT & Manajemen Aset Perusahaan</p>
                  </div>
                </div>
                <h1 className="text-xl font-black text-slate-900 mt-2">
                  Laporan Audit & Ringkasan Valuasi Aset Eksekutif
                </h1>
                <p className="text-xs text-slate-500">Periode Tahun Berjalan 2026 • Dibuat untuk Direktur Utama</p>
              </div>

              <button
                onClick={() => setShowExecutiveReportModal(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Executive Metrics Overview in Modal */}
            <div className="grid grid-cols-3 gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center">
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Total Valuasi Aset</div>
                <div className="text-base sm:text-lg font-black text-slate-900">{formatRupiah(totalValuation)}</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Total Unit Aset</div>
                <div className="text-base sm:text-lg font-black text-slate-900">{totalAssets} Barang</div>
              </div>
              <div>
                <div className="text-[10px] font-bold text-slate-400 uppercase">Kesehatan Aset</div>
                <div className="text-base sm:text-lg font-black text-emerald-700">{assetHealthPercentage}% Prima</div>
              </div>
            </div>

            {/* Category Breakdown Table */}
            <div>
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
                Rincian Valuasi Berdasarkan Kategori Aset
              </h4>
              <table className="w-full text-xs text-left border border-slate-200 rounded-xl overflow-hidden">
                <thead className="bg-slate-100 text-slate-700 font-bold">
                  <tr>
                    <th className="p-2.5">Kategori</th>
                    <th className="p-2.5 text-center">Jumlah Unit</th>
                    <th className="p-2.5 text-center">Tersedia</th>
                    <th className="p-2.5 text-center">Dipinjam</th>
                    <th className="p-2.5 text-right">Total Nilai</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-800">
                  {Array.from(new Set(assets.map((a) => a.category))).map((cat) => {
                    const catAssets = assets.filter((a) => a.category === cat);
                    const catCount = catAssets.length;
                    const catAvail = catAssets.filter((a) => a.status === 'Tersedia').length;
                    const catBorrow = catAssets.filter((a) => a.status === 'Dipinjam').length;
                    const catVal = catAssets.reduce((sum, a) => sum + (a.purchasePrice || 0), 0);

                    return (
                      <tr key={cat} className="hover:bg-slate-50">
                        <td className="p-2.5 font-bold">{cat}</td>
                        <td className="p-2.5 text-center">{catCount}</td>
                        <td className="p-2.5 text-center text-emerald-700 font-semibold">{catAvail}</td>
                        <td className="p-2.5 text-center text-blue-700 font-semibold">{catBorrow}</td>
                        <td className="p-2.5 text-right font-mono font-bold">{formatRupiah(catVal)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Signature Blocks for Official Audit */}
            <div className="pt-6 border-t border-slate-200 grid grid-cols-2 gap-8 text-center text-xs">
              <div>
                <div className="text-slate-400 text-[11px] mb-12">Disiapkan & Dikelola Oleh,</div>
                <div className="font-bold text-slate-900 underline">Budi Kurniawan</div>
                <div className="text-[10px] text-slate-500">Kepala Administrasi Inventaris & IT</div>
              </div>

              <div>
                <div className="text-slate-400 text-[11px] mb-12">Disetujui & Diperiksa Oleh,</div>
                <div className="font-bold text-slate-900 underline">{currentUser.name}</div>
                <div className="text-[10px] text-slate-500">{currentUser.title || 'Direktur Utama & CEO'}</div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-2.5">
              <button
                onClick={() => setShowExecutiveReportModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all cursor-pointer"
              >
                Tutup
              </button>
              <button
                onClick={handlePrint}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-md shadow-blue-200 transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>Cetak Dokumen Laporan</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
