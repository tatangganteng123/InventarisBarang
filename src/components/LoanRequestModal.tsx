import React, { useState } from 'react';
import { X, FileCheck2, Calendar, User, Building2, Package, ShieldCheck, Lock, CheckCircle, UserCheck, Users, Edit3 } from 'lucide-react';
import { Asset, UserProfile, LoanRequest } from '../types';
import { DEMO_USERS } from '../data/mockData';

interface LoanRequestModalProps {
  availableAssets: Asset[];
  preselectedAsset?: Asset | null;
  currentUser: UserProfile;
  onClose: () => void;
  onSubmitLoan: (loanData: Omit<LoanRequest, 'id' | 'status'>, autoApprove?: boolean) => void;
}

export const LoanRequestModal: React.FC<LoanRequestModalProps> = ({
  availableAssets,
  preselectedAsset,
  currentUser,
  onClose,
  onSubmitLoan,
}) => {
  const isStaff = currentUser.role === 'karyawan';
  const isAdmin = currentUser.role === 'admin';

  // Admin borrower mode
  const [adminBorrowerMode, setAdminBorrowerMode] = useState<'self' | 'staff' | 'manual'>('self');
  const [autoApprove, setAutoApprove] = useState<boolean>(true);

  const [selectedAssetId, setSelectedAssetId] = useState<string>(
    preselectedAsset ? preselectedAsset.id : availableAssets[0]?.id || ''
  );
  const [borrowerName, setBorrowerName] = useState<string>(currentUser.name);
  const [borrowerEmail, setBorrowerEmail] = useState<string>(currentUser.email);
  const [department, setDepartment] = useState<string>(currentUser.department);
  const [startDate, setStartDate] = useState<string>('2026-08-06');
  const [expectedReturnDate, setExpectedReturnDate] = useState<string>('2026-08-12');
  const [purpose, setPurpose] = useState<string>('');

  const selectedAsset = availableAssets.find((a) => a.id === selectedAssetId) || preselectedAsset;

  const handleAdminModeChange = (mode: 'self' | 'staff' | 'manual') => {
    setAdminBorrowerMode(mode);
    if (mode === 'self') {
      setBorrowerName(currentUser.name);
      setBorrowerEmail(currentUser.email);
      setDepartment(currentUser.department);
    } else if (mode === 'staff') {
      // Pick first staff member as default
      const firstStaff = DEMO_USERS.find((u) => u.role === 'karyawan') || DEMO_USERS[0];
      if (firstStaff) {
        setBorrowerName(firstStaff.name);
        setBorrowerEmail(firstStaff.email);
        setDepartment(firstStaff.department);
      }
    }
  };

  const handleSelectStaffPreset = (email: string) => {
    const found = DEMO_USERS.find((u) => u.email === email);
    if (found) {
      setBorrowerName(found.name);
      setBorrowerEmail(found.email);
      setDepartment(found.department);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAsset || !purpose.trim()) return;

    const finalBorrowerName = isStaff
      ? currentUser.name
      : adminBorrowerMode === 'self'
      ? currentUser.name
      : borrowerName;

    const finalBorrowerEmail = isStaff
      ? currentUser.email
      : adminBorrowerMode === 'self'
      ? currentUser.email
      : borrowerEmail;

    const finalDept = isStaff
      ? currentUser.department
      : adminBorrowerMode === 'self'
      ? currentUser.department
      : department;

    onSubmitLoan(
      {
        assetId: selectedAsset.id,
        assetName: selectedAsset.name,
        assetCategory: selectedAsset.category,
        borrowerName: finalBorrowerName,
        borrowerEmail: finalBorrowerEmail,
        department: finalDept,
        requestDate: '2026-08-05',
        startDate,
        expectedReturnDate,
        purpose,
      },
      isAdmin ? autoApprove : false
    );

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-800">
                {isStaff ? 'Formulir Pengajuan Peminjaman' : 'Formulir Peminjaman Barang'}
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                {isStaff
                  ? 'Pengajuan Anda akan diteruskan ke Tim Admin Inventaris untuk disetujui.'
                  : 'Admin dapat meminjam untuk diri sendiri atau mendaftarkan peminjaman staf lain.'}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-800 rounded-xl hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Select Asset */}
          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Pilih Barang Inventaris <span className="text-rose-500">*</span>
            </label>
            
            {preselectedAsset ? (
              <div className="p-3 rounded-xl bg-blue-50/60 border border-blue-200 flex items-center justify-between text-xs">
                <div>
                  <span className="font-mono text-blue-700 font-bold mr-2">{preselectedAsset.id}</span>
                  <span className="font-bold text-slate-800">{preselectedAsset.name}</span>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white text-blue-800 border border-blue-200">
                  {preselectedAsset.category}
                </span>
              </div>
            ) : availableAssets.length === 0 ? (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                Tidak ada barang yang saat ini berstatus 'Tersedia'.
              </div>
            ) : (
              <select
                value={selectedAssetId}
                onChange={(e) => setSelectedAssetId(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              >
                {availableAssets.map((asset) => (
                  <option key={asset.id} value={asset.id}>
                    {asset.id} - {asset.name} ({asset.category} • {asset.location})
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Borrower Information */}
          {isStaff ? (
            /* Staff Mode: Locked profile */
            <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-700 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Identitas Peminjam (Terautentikasi)
                </span>
                <span className="text-[10px] font-bold bg-slate-200 text-slate-700 px-2 py-0.5 rounded flex items-center gap-1">
                  <Lock className="w-3 h-3" /> Terkunci
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Nama Staf</span>
                  <span className="font-bold text-slate-800">{currentUser.name}</span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-400 block font-medium">Departemen</span>
                  <span className="font-bold text-slate-800">{currentUser.department}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-[10px] text-slate-400 block font-medium">Email</span>
                  <span className="font-mono text-slate-600">{currentUser.email}</span>
                </div>
              </div>
            </div>
          ) : (
            /* Admin Mode: Can choose Self, Staff Preset, or Custom Input */
            <div className="space-y-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-blue-600" />
                  Subjek Peminjam Barang
                </label>
                <span className="text-[10px] font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                  Mode Admin
                </span>
              </div>

              {/* Mode Selection Tabs for Admin */}
              <div className="grid grid-cols-3 gap-1.5 p-1 bg-white rounded-xl border border-slate-200 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => handleAdminModeChange('self')}
                  className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all cursor-pointer ${
                    adminBorrowerMode === 'self'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Saya Sendiri</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleAdminModeChange('staff')}
                  className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all cursor-pointer ${
                    adminBorrowerMode === 'staff'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Users className="w-3.5 h-3.5" />
                  <span>Pilih Staf</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleAdminModeChange('manual')}
                  className={`flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg transition-all cursor-pointer ${
                    adminBorrowerMode === 'manual'
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Manual</span>
                </button>
              </div>

              {/* Sub-view: Admin Self */}
              {adminBorrowerMode === 'self' && (
                <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-800">{currentUser.name}</span>
                    <span className="text-[10px] font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-blue-200">
                      Akun Admin Aktif
                    </span>
                  </div>
                  <div className="text-slate-600 text-[11px] font-medium">
                    Divisi: <strong className="text-slate-800">{currentUser.department}</strong> • Email: <span className="font-mono">{currentUser.email}</span>
                  </div>
                </div>
              )}

              {/* Sub-view: Staff Selection */}
              {adminBorrowerMode === 'staff' && (
                <div className="space-y-2">
                  <label className="text-[11px] font-semibold text-slate-600 block">Pilih Nama Karyawan / Staf</label>
                  <select
                    onChange={(e) => handleSelectStaffPreset(e.target.value)}
                    value={borrowerEmail}
                    className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs text-slate-800 font-medium"
                  >
                    {DEMO_USERS.map((u) => (
                      <option key={u.email} value={u.email}>
                        {u.name} ({u.department}) {u.role === 'admin' ? '• Admin' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Sub-view: Manual Inputs or Editable details */}
              {adminBorrowerMode !== 'self' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">Nama Peminjam</label>
                    <input
                      type="text"
                      required
                      value={borrowerName}
                      onChange={(e) => setBorrowerName(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 font-medium"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">Departemen / Divisi</label>
                    <select
                      value={department}
                      onChange={(e) => setDepartment(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 font-medium"
                    >
                      <option value="Gudang & IT Inventaris">Gudang & IT Inventaris</option>
                      <option value="Teknologi Informasi (IT)">Teknologi Informasi (IT)</option>
                      <option value="Pemasaran & Sales">Pemasaran & Sales</option>
                      <option value="Sumber Daya Manusia (HR)">Sumber Daya Manusia (HR)</option>
                      <option value="Keuangan & Akuntansi">Keuangan & Akuntansi</option>
                      <option value="Desain & Kreatif">Desain & Kreatif</option>
                      <option value="Operasional Kantor">Operasional Kantor</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-[11px] font-semibold text-slate-600 block mb-1">Email Peminjam</label>
                    <input
                      type="email"
                      required
                      value={borrowerEmail}
                      onChange={(e) => setBorrowerEmail(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl p-2 text-xs text-slate-800 focus:ring-2 focus:ring-blue-500 font-medium"
                    />
                  </div>
                </div>
              )}

              {/* Admin Instant Approval Checkbox */}
              <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 mt-2">
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={autoApprove}
                    onChange={(e) => setAutoApprove(e.target.checked)}
                    className="mt-0.5 w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300 cursor-pointer"
                  />
                  <div>
                    <span className="text-xs font-bold text-emerald-900 block">
                      Langsung Setujui & Aktifkan Peminjaman
                    </span>
                    <span className="text-[11px] text-emerald-700 font-medium">
                      Status barang langsung menjadi 'Dipinjam' dan tercatat resmi tanpa antrean verifikasi.
                    </span>
                  </div>
                </label>
              </div>

            </div>
          )}

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Tanggal Mulai Pinjam</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Estimasi Tanggal Kembali</label>
              <input
                type="date"
                required
                value={expectedReturnDate}
                onChange={(e) => setExpectedReturnDate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">
              Keperluan & Lokasi Penggunaan <span className="text-rose-500">*</span>
            </label>
            <textarea
              required
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="Jelaskan kebutuhan pemakaian barang (misal: tugas maintenance server, presentasi di Ruang Meeting B, dsb)..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              rows={3}
            />
          </div>

          {/* Submit */}
          <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={!selectedAsset}
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-emerald-200 transition-all cursor-pointer flex items-center gap-1.5"
            >
              <CheckCircle className="w-4 h-4" />
              <span>
                {isStaff
                  ? 'Kirim Pengajuan Peminjaman'
                  : autoApprove
                  ? 'Pinjam & Setujui Langsung'
                  : 'Simpan Pengajuan'}
              </span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
