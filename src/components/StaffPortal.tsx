import React, { useState } from 'react';
import { 
  Package, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  PlusCircle, 
  ScanLine, 
  Send, 
  RotateCcw, 
  ArrowRight, 
  Sparkles,
  Calendar,
  Tag,
  MapPin,
  FileCheck2,
  Building2,
  UserCheck,
  XCircle,
  Filter,
  Check
} from 'lucide-react';
import { Asset, AssetCategory, ConditionStatus, LoanRequest, UserProfile } from '../types';
import { formatDate, calculateDaysOverdue } from '../utils/qrUtils';

interface StaffPortalProps {
  currentUser: UserProfile;
  assets: Asset[];
  loans: LoanRequest[];
  onOpenLoanRequest: (preselectedAsset?: Asset) => void;
  onOpenScanner: () => void;
  onSelectAsset: (asset: Asset) => void;
  onNavigateToLoans: () => void;
  onCancelLoanRequest?: (loanId: string) => void;
  onReturnAsset?: (loanId: string, returnCondition: ConditionStatus) => void;
}

export const StaffPortal: React.FC<StaffPortalProps> = ({
  currentUser,
  assets,
  loans,
  onOpenLoanRequest,
  onOpenScanner,
  onSelectAsset,
  onNavigateToLoans,
  onCancelLoanRequest,
  onReturnAsset,
}) => {
  const [catalogCategory, setCatalogCategory] = useState<string>('Semua');
  const [selectedLoanToReturn, setSelectedLoanToReturn] = useState<LoanRequest | null>(null);
  const [returnCondition, setReturnCondition] = useState<ConditionStatus>('Sangat Baik');

  // Filter loans belonging to current staff
  const myLoans = loans.filter(
    (l) =>
      l.borrowerEmail.toLowerCase() === currentUser.email.toLowerCase() ||
      l.borrowerName.toLowerCase() === currentUser.name.toLowerCase()
  );

  const myActiveLoans = myLoans.filter((l) => l.status === 'Disetujui');
  const myPendingLoans = myLoans.filter((l) => l.status === 'Perlu Persetujuan');
  const myOverdueLoans = myLoans.filter((l) => l.status === 'Terlambat');
  const myCompletedLoans = myLoans.filter((l) => l.status === 'Selesai');
  const myRejectedLoans = myLoans.filter((l) => l.status === 'Ditolak');

  // Available assets filtered by category
  const availableAssets = assets
    .filter((a) => a.status === 'Tersedia')
    .filter((a) => catalogCategory === 'Semua' || a.category === catalogCategory);

  const categories: AssetCategory[] = [
    'Elektronik',
    'Furnitur',
    'Multimedia',
    'Alat Kantor',
    'Kendaraan',
    'Perangkat Jaringan',
  ];

  const handleConfirmReturn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLoanToReturn || !onReturnAsset) return;
    onReturnAsset(selectedLoanToReturn.id, returnCondition);
    setSelectedLoanToReturn(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Staff Welcome Banner */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm relative overflow-hidden text-slate-800">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200 flex items-center gap-1">
                <UserCheck className="w-3.5 h-3.5 text-blue-600" />
                Portal Staf & Karyawan
              </span>
              <span className="text-xs text-slate-400 font-medium">| {currentUser.department}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Halo, {currentUser.name} 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-xl font-medium">
              Kelola barang kantor yang Anda gunakan, pantau status pengajuan peminjaman, atau telusuri katalog aset tersedia.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={() => onOpenLoanRequest()}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-200 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Ajukan Peminjaman</span>
            </button>

            <button
              onClick={onOpenScanner}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-xs transition-all cursor-pointer"
            >
              <ScanLine className="w-4 h-4 text-blue-600" />
              <span>Pindai QR Barang</span>
            </button>
          </div>
        </div>
      </div>

      {/* OVERDUE NOTICE FOR THIS USER */}
      {myOverdueLoans.length > 0 && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-xl bg-rose-100 text-rose-600 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-rose-900">
                Peringatan: Anda memiliki {myOverdueLoans.length} barang yang melewati tenggat waktu!
              </h4>
              <p className="text-xs text-rose-700 mt-0.5">
                Mohon segera kembalikan barang ke bagian inventaris atau klik tombol kembalikan di bawah.
              </p>
            </div>
          </div>
          <button
            onClick={onNavigateToLoans}
            className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold shrink-0 transition-all cursor-pointer shadow-xs"
          >
            Lihat Peminjaman Saya
          </button>
        </div>
      )}

      {/* STAFF METRIC TILES */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-500 font-medium">Sedang Saya Pakai</span>
            <CheckCircle2 className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-slate-900">{myActiveLoans.length}</div>
          <p className="text-[11px] text-blue-600 font-semibold mt-1">Aset Aktif</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-500 font-medium">Menunggu Admin</span>
            <Clock className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-amber-600">{myPendingLoans.length}</div>
          <p className="text-[11px] text-amber-700 font-semibold mt-1">Pengajuan Masuk</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-500 font-medium">Status Terlambat</span>
            <AlertTriangle className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl font-black text-rose-600">{myOverdueLoans.length}</div>
          <p className="text-[11px] text-rose-600 font-semibold mt-1">Perlu Dikembalikan</p>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-slate-500 font-medium">Riwayat Selesai</span>
            <RotateCcw className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600">{myCompletedLoans.length}</div>
          <p className="text-[11px] text-emerald-700 font-semibold mt-1">Barang Dikembalikan</p>
        </div>

      </div>

      {/* TWO COLUMNS: Active Borrowed Assets & Pending Requests */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* SECTION: BARANG YANG SEDANG SAYA PINJAM */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <Package className="w-4 h-4 text-blue-600" />
              Barang yang Sedang Saya Gunakan ({myActiveLoans.length + myOverdueLoans.length})
            </h3>
            <button
              onClick={onNavigateToLoans}
              className="text-xs text-blue-600 hover:text-blue-700 font-bold cursor-pointer"
            >
              Lihat Semua
            </button>
          </div>

          {[...myActiveLoans, ...myOverdueLoans].length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200/80 text-slate-400 text-xs">
              <Package className="w-8 h-8 mx-auto mb-2 opacity-40 text-slate-400" />
              <p className="font-bold text-slate-700">Tidak ada barang yang sedang Anda pinjam.</p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Pilih barang di katalog bawah untuk mengajukan peminjaman.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {[...myActiveLoans, ...myOverdueLoans].map((loan) => {
                const isOverdue = loan.status === 'Terlambat';
                const daysOverdue = calculateDaysOverdue(loan.expectedReturnDate);
                const assetData = assets.find((a) => a.id === loan.assetId);

                return (
                  <div
                    key={loan.id}
                    className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                      isOverdue
                        ? 'bg-rose-50/70 border-rose-200'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                          {loan.assetId}
                        </span>
                        <h4 className="text-xs font-bold text-slate-900">{loan.assetName}</h4>
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        Tenggat Waktu:{' '}
                        <span className={isOverdue ? 'text-rose-700 font-bold' : 'text-slate-800 font-semibold'}>
                          {formatDate(loan.expectedReturnDate)}
                        </span>{' '}
                        {isOverdue && `(Terlambat ${daysOverdue} Hari)`}
                      </div>
                      <div className="text-[11px] text-slate-500 italic">
                        Keperluan: "{loan.purpose}"
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
                      <button
                        onClick={() => setSelectedLoanToReturn(loan)}
                        className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                      >
                        Kembalikan
                      </button>
                      {assetData && (
                        <button
                          onClick={() => onSelectAsset(assetData)}
                          className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition-all cursor-pointer shadow-2xs"
                        >
                          QR
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* SECTION: STATUS PENGAJUAN PINJAM SAYA */}
        <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <FileCheck2 className="w-4 h-4 text-amber-500" />
              Status Pengajuan Peminjaman Saya ({myPendingLoans.length})
            </h3>
            <button
              onClick={() => onOpenLoanRequest()}
              className="text-xs text-blue-600 hover:text-blue-700 font-bold cursor-pointer"
            >
              + Pengajuan Baru
            </button>
          </div>

          {myPendingLoans.length === 0 ? (
            <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200/80 text-slate-400 text-xs">
              <Clock className="w-8 h-8 mx-auto mb-2 opacity-40 text-slate-400" />
              <p className="font-bold text-slate-700">Tidak ada pengajuan yang menunggu persetujuan.</p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Semua pengajuan Anda telah diproses oleh admin.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {myPendingLoans.map((loan) => (
                <div
                  key={loan.id}
                  className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-amber-900 bg-amber-100 px-2 py-0.5 rounded">
                        {loan.assetId}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900">{loan.assetName}</h4>
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-200 text-amber-900">
                        Menunggu Persetujuan Admin
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-600 font-medium">
                      Rencana Pakai: {formatDate(loan.startDate)} s/d {formatDate(loan.expectedReturnDate)}
                    </div>
                    <div className="text-[11px] text-slate-500 italic">
                      "{loan.purpose}"
                    </div>
                  </div>

                  {onCancelLoanRequest && (
                    <button
                      onClick={() => onCancelLoanRequest(loan.id)}
                      className="px-3 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-700 border border-slate-200 hover:border-rose-200 text-xs font-bold transition-all cursor-pointer self-start sm:self-center shadow-2xs"
                    >
                      Batalkan
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* REJECTED LOANS FEEDBACK NOTES */}
          {myRejectedLoans.length > 0 && (
            <div className="pt-3 border-t border-slate-100">
              <span className="text-[11px] font-bold text-slate-400 block mb-2">Pengajuan Ditolak Baru-baru Ini:</span>
              <div className="space-y-2">
                {myRejectedLoans.slice(0, 2).map((rej) => (
                  <div key={rej.id} className="p-2.5 rounded-xl bg-slate-50 border border-rose-200 text-xs">
                    <div className="flex items-center gap-2">
                      <XCircle className="w-3.5 h-3.5 text-rose-600" />
                      <span className="font-bold text-slate-800">{rej.assetName}</span>
                      <span className="text-[10px] text-rose-700 font-bold bg-rose-50 px-1.5 py-0.5 rounded">Ditolak</span>
                    </div>
                    {rej.approvalNotes && (
                      <p className="text-[11px] text-slate-600 mt-1 font-medium italic">
                        Alasan Admin: "{rej.approvalNotes}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>

      {/* QUICK CATALOG: BARANG TERSEDIA UNTUK DIPINJAM */}
      <div className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Katalog Aset Kantor Siap Pinjam ({availableAssets.length})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5 font-medium">
              Pilih barang di bawah untuk mengajukan peminjaman secara instan ke tim gudang/IT.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            <button
              onClick={() => setCatalogCategory('Semua')}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                catalogCategory === 'Semua'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900'
              }`}
            >
              Semua
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCatalogCategory(cat)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                  catalogCategory === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:text-slate-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {availableAssets.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-slate-400 text-xs">
            Tidak ada barang tersedia pada kategori '{catalogCategory}'.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableAssets.slice(0, 6).map((asset) => (
              <div
                key={asset.id}
                className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all flex flex-col justify-between group shadow-2xs"
              >
                <div>
                  <div className="relative h-32 rounded-xl bg-slate-200 overflow-hidden mb-2.5">
                    <img
                      src={asset.imageUrl || 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=600&q=80'}
                      alt={asset.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[10px] font-bold shadow-xs">
                      Tersedia
                    </div>
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-white/90 text-slate-800 text-[10px] font-mono font-bold">
                      {asset.id}
                    </div>
                  </div>

                  <h4 className="font-bold text-xs text-slate-900 line-clamp-1 group-hover:text-blue-600 transition-colors">
                    {asset.name}
                  </h4>

                  <div className="text-[11px] text-slate-500 mt-1 flex items-center gap-1 font-medium">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span className="truncate">{asset.location}</span>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-200/80 flex items-center gap-2">
                  <button
                    onClick={() => onSelectAsset(asset)}
                    className="flex-1 py-1.5 rounded-xl bg-white hover:bg-slate-200 text-slate-700 text-xs font-bold border border-slate-200 transition-all cursor-pointer"
                  >
                    Detail
                  </button>
                  <button
                    onClick={() => onOpenLoanRequest(asset)}
                    className="flex-1 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                  >
                    Pinjam
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MODAL RETURN CONFIRMATION FOR STAFF */}
      {selectedLoanToReturn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
                <RotateCcw className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Konfirmasi Pengembalian Barang
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Pastikan barang dalam kondisi fisik yang baik sebelum diserahkan.
                </p>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
              <div className="font-bold text-slate-800">{selectedLoanToReturn.assetName}</div>
              <div className="text-slate-500">Kode: <span className="font-mono font-bold text-blue-700">{selectedLoanToReturn.assetId}</span></div>
            </div>

            <form onSubmit={handleConfirmReturn} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-2">
                  Kondisi Barang Saat Ini:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Sangat Baik', 'Baik', 'Rusak Ringan', 'Rusak Berat'] as ConditionStatus[]).map((cond) => (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => setReturnCondition(cond)}
                      className={`p-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-between ${
                        returnCondition === cond
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <span>{cond}</span>
                      {returnCondition === cond && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setSelectedLoanToReturn(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md cursor-pointer"
                >
                  Selesaikan Pengembalian
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

