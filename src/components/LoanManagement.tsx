import React, { useState } from 'react';
import { 
  FileCheck2, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  Send, 
  User, 
  Calendar, 
  PlusCircle, 
  MessageSquare,
  Sparkles,
  RotateCcw,
  Tag
} from 'lucide-react';
import { LoanRequest, LoanStatus, ConditionStatus, UserProfile } from '../types';
import { formatDate, calculateDaysOverdue } from '../utils/qrUtils';

interface LoanManagementProps {
  loans: LoanRequest[];
  currentUser: UserProfile;
  onOpenLoanRequest: () => void;
  onApproveLoan: (loanId: string, notes?: string) => void;
  onRejectLoan: (loanId: string, notes?: string) => void;
  onCompleteReturn: (loanId: string, returnCondition: ConditionStatus) => void;
  onSendReminder: (loan: LoanRequest) => void;
  onCancelLoan?: (loanId: string) => void;
}

export const LoanManagement: React.FC<LoanManagementProps> = ({
  loans,
  currentUser,
  onOpenLoanRequest,
  onApproveLoan,
  onRejectLoan,
  onCompleteReturn,
  onSendReminder,
  onCancelLoan,
}) => {
  const isAdmin = currentUser.role === 'admin';
  const [activeTab, setActiveTab] = useState<'pending' | 'active' | 'overdue' | 'completed'>('pending');
  const [filterMyLoansOnly, setFilterMyLoansOnly] = useState<boolean>(!isAdmin);
  const [selectedLoanForReturn, setSelectedLoanForReturn] = useState<LoanRequest | null>(null);
  const [returnCondition, setReturnCondition] = useState<ConditionStatus>('Sangat Baik');

  const [selectedLoanForAction, setSelectedLoanForAction] = useState<LoanRequest | null>(null);
  const [approvalNotes, setApprovalNotes] = useState<string>('');
  const [actionType, setActionType] = useState<'approve' | 'reject' | null>(null);

  // Filter based on borrower if filterMyLoansOnly is active
  const isMyLoan = (loan: LoanRequest) =>
    loan.borrowerEmail.toLowerCase() === currentUser.email.toLowerCase() ||
    loan.borrowerName.toLowerCase() === currentUser.name.toLowerCase();

  const baseLoans = filterMyLoansOnly
    ? loans.filter(isMyLoan)
    : loans;

  // Filtered loans based on tab
  const pendingLoans = baseLoans.filter((l) => l.status === 'Perlu Persetujuan');
  const activeLoans = baseLoans.filter((l) => l.status === 'Disetujui');
  const overdueLoans = baseLoans.filter((l) => l.status === 'Terlambat');
  const completedLoans = baseLoans.filter((l) => l.status === 'Selesai' || l.status === 'Ditolak');

  const getTabLoans = () => {
    switch (activeTab) {
      case 'pending':
        return pendingLoans;
      case 'active':
        return activeLoans;
      case 'overdue':
        return overdueLoans;
      case 'completed':
        return completedLoans;
    }
  };

  const handleActionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLoanForAction || !actionType) return;

    if (actionType === 'approve') {
      onApproveLoan(selectedLoanForAction.id, approvalNotes);
    } else {
      onRejectLoan(selectedLoanForAction.id, approvalNotes);
    }

    setSelectedLoanForAction(null);
    setActionType(null);
    setApprovalNotes('');
  };

  const handleReturnSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLoanForReturn) return;

    onCompleteReturn(selectedLoanForReturn.id, returnCondition);
    setSelectedLoanForReturn(null);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <FileCheck2 className="w-5 h-5 text-emerald-600" />
            {isAdmin ? 'Kelola & Persetujuan Peminjaman Barang' : 'Pusat Peminjaman & Pengembalian Saya'}
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            {isAdmin
              ? 'Pantau pengajuan masuk, verifikasi status persetujuan, dan kelola alur pengembalian aset kantor.'
              : `Kelola riwayat peminjaman barang dan pengajuan aktif untuk akun ${currentUser.name}.`}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Filter Scope Toggle (Staff only) */}
          {!isAdmin ? (
            <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 text-xs">
              <button
                onClick={() => setFilterMyLoansOnly(false)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  !filterMyLoansOnly ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Semua ({loans.length})
              </button>
              <button
                onClick={() => setFilterMyLoansOnly(true)}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                  filterMyLoansOnly ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Milik Saya ({loans.filter((l) => l.borrowerEmail.toLowerCase() === currentUser.email.toLowerCase() || l.borrowerName.toLowerCase() === currentUser.name.toLowerCase()).length})
              </button>
            </div>
          ) : (
            <span className="text-xs font-bold text-slate-500 bg-slate-100 px-3 py-1.5 rounded-xl border border-slate-200">
              Total Catatan: {loans.length}
            </span>
          )}

          {!isAdmin && (
            <button
              onClick={onOpenLoanRequest}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md shadow-emerald-200 cursor-pointer shrink-0"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Ajukan Pinjam</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border border-slate-200 bg-white p-1.5 rounded-2xl gap-1 overflow-x-auto shadow-sm">
        <button
          onClick={() => setActiveTab('pending')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'pending'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Perlu Persetujuan ({pendingLoans.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('active')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'active'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>Sedang Dipinjam ({activeLoans.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('overdue')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'overdue'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Terlambat Kembali ({overdueLoans.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('completed')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeTab === 'completed'
              ? 'bg-slate-800 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          <RotateCcw className="w-4 h-4" />
          <span>Selesai & Riwayat ({completedLoans.length})</span>
        </button>
      </div>

      {/* LOAN LIST FOR ACTIVE TAB */}
      <div className="space-y-3">
        {getTabLoans().length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 text-slate-400 text-xs shadow-sm">
            <FileCheck2 className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="font-bold text-slate-800">Tidak ada data peminjaman di kategori ini.</p>
          </div>
        ) : (
          getTabLoans().map((loan) => {
            const isOverdue = loan.status === 'Terlambat';
            const daysOverdue = calculateDaysOverdue(loan.expectedReturnDate);

            return (
              <div
                key={loan.id}
                className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-all shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4 text-slate-800"
              >
                {/* Main Info */}
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {loan.assetId}
                    </span>
                    <h3 className="text-sm font-bold text-slate-800">{loan.assetName}</h3>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        loan.status === 'Perlu Persetujuan'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : loan.status === 'Disetujui'
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : loan.status === 'Terlambat'
                          ? 'bg-rose-100 text-rose-800 border border-rose-200'
                          : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      }`}
                    >
                      {loan.status} {isOverdue ? `(${daysOverdue} Hari)` : ''}
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 flex flex-wrap items-center gap-x-4 gap-y-1">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      Peminjam: <strong className="text-slate-800">{loan.borrowerName}</strong> ({loan.department})
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      Periode: {formatDate(loan.startDate)} sd {formatDate(loan.expectedReturnDate)}
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 italic bg-slate-50 p-2 rounded-lg border border-slate-200">
                    Keperluan: "{loan.purpose}"
                  </div>

                  {loan.approvalNotes && (
                    <div className="text-xs text-blue-700 font-semibold">
                      Catatan Persetujuan: {loan.approvalNotes}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
                  
                  {/* Staff Cancel Own Pending Loan */}
                  {loan.status === 'Perlu Persetujuan' && !isAdmin && isMyLoan(loan) && onCancelLoan && (
                    <button
                      onClick={() => onCancelLoan(loan.id)}
                      className="px-3.5 py-1.5 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-700 border border-slate-200 hover:border-rose-200 text-xs font-bold transition-all cursor-pointer shadow-2xs"
                    >
                      Batalkan Pengajuan
                    </button>
                  )}

                  {/* Admin Approval Buttons */}
                  {loan.status === 'Perlu Persetujuan' && isAdmin && (
                    <>
                      <button
                        onClick={() => {
                          setSelectedLoanForAction(loan);
                          setActionType('approve');
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                      >
                        Setujui
                      </button>
                      <button
                        onClick={() => {
                          setSelectedLoanForAction(loan);
                          setActionType('reject');
                        }}
                        className="px-3.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                      >
                        Tolak
                      </button>
                    </>
                  )}

                  {/* Return Check-in button */}
                  {(loan.status === 'Disetujui' || loan.status === 'Terlambat') && (
                    <button
                      onClick={() => setSelectedLoanForReturn(loan)}
                      className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                    >
                      {isAdmin ? 'Proses Pengembalian' : 'Kembalikan Barang'}
                    </button>
                  )}

                  {/* Send Overdue Reminder (Admin only) */}
                  {loan.status === 'Terlambat' && isAdmin && (
                    <button
                      onClick={() => onSendReminder(loan)}
                      className="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>Kirim Pengingat</span>
                    </button>
                  )}

                </div>

              </div>
            );
          })
        )}
      </div>

      {/* MODAL APPROVE / REJECT */}
      {selectedLoanForAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-xl">
            <h3 className="text-base font-extrabold text-slate-800">
              {actionType === 'approve' ? 'Konfirmasi Persetujuan Peminjaman' : 'Penolakan Pengajuan Peminjaman'}
            </h3>

            <p className="text-xs text-slate-600">
              Aset: <strong className="text-slate-900">{selectedLoanForAction.assetName}</strong> oleh{' '}
              <strong className="text-slate-900">{selectedLoanForAction.borrowerName}</strong>
            </p>

            <form onSubmit={handleActionSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Catatan Persetujuan / Alasan (Opsional)
                </label>
                <textarea
                  value={approvalNotes}
                  onChange={(e) => setApprovalNotes(e.target.value)}
                  placeholder="Tambahkan instruksi pengambilan barang atau alasan penolakan..."
                  className="w-full bg-slate-100 border border-slate-200 rounded-xl p-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  rows={3}
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedLoanForAction(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className={`px-4 py-2 rounded-xl text-xs font-bold text-white shadow-md ${
                    actionType === 'approve' ? 'bg-emerald-600 hover:bg-emerald-500' : 'bg-rose-600 hover:bg-rose-500'
                  }`}
                >
                  {actionType === 'approve' ? 'Ya, Setujui Peminjaman' : 'Tolak Pengajuan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL RETURN INSPECTION */}
      {selectedLoanForReturn && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-xl">
            <h3 className="text-base font-extrabold text-slate-800 flex items-center gap-2">
              <RotateCcw className="w-5 h-5 text-blue-600" />
              Proses Pengembalian Aset Kantor
            </h3>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div className="font-bold text-slate-800">{selectedLoanForReturn.assetName}</div>
              <div className="text-slate-600">Peminjam: {selectedLoanForReturn.borrowerName}</div>
            </div>

            <form onSubmit={handleReturnSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-2">
                  Pilih Kondisi Fisik Barang saat Dikembalikan:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['Sangat Baik', 'Baik', 'Rusak Ringan', 'Rusak Berat'] as ConditionStatus[]).map((cond) => (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => setReturnCondition(cond)}
                      className={`p-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                        returnCondition === cond
                          ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {cond}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedLoanForReturn(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md cursor-pointer"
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
