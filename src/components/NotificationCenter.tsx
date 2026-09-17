import React, { useState } from 'react';
import { 
  Bell, 
  Check, 
  Send, 
  AlertTriangle, 
  Clock, 
  CheckCircle2, 
  Wrench, 
  MessageSquare,
  Sparkles,
  Mail,
  ShieldCheck
} from 'lucide-react';
import { NotificationItem, LoanRequest } from '../types';
import { formatDate } from '../utils/qrUtils';

interface NotificationCenterProps {
  notifications: NotificationItem[];
  loans: LoanRequest[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
  onSendBatchOverdueReminders: () => void;
  onNavigateToLoans: () => void;
}

export const NotificationCenter: React.FC<NotificationCenterProps> = ({
  notifications,
  loans,
  onMarkRead,
  onMarkAllRead,
  onSendBatchOverdueReminders,
  onNavigateToLoans,
}) => {
  const [filter, setFilter] = useState<string>('semua');
  const [reminderToast, setReminderToast] = useState<string>('');

  const overdueLoans = loans.filter((l) => l.status === 'Terlambat');

  const filteredNotifs = notifications.filter((n) => {
    if (filter === 'unread') return !n.read;
    if (filter === 'overdue') return n.type === 'loan_overdue';
    if (filter === 'requests') return n.type === 'loan_request';
    return true;
  });

  const handleSendBatchReminders = () => {
    onSendBatchOverdueReminders();
    setReminderToast(`Berhasil mengirimkan pengingat notifikasi otomatis ke ${overdueLoans.length} peminjam terlambat!`);
    setTimeout(() => setReminderToast(''), 4000);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <Bell className="w-5 h-5 text-blue-600" />
            Pusat Notifikasi & Sistem Pengingat
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Pemberitahuan otomatis pengajuan peminjaman, peringatan jatuh tempo, dan riwayat kirim pengingat.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {notifications.some((n) => !n.read) && (
            <button
              onClick={onMarkAllRead}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
            >
              <Check className="w-4 h-4 text-blue-600" />
              <span>Tandai Semua Dibaca</span>
            </button>
          )}

          {overdueLoans.length > 0 && (
            <button
              onClick={handleSendBatchReminders}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-md shadow-rose-200 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>Kirim Pengingat Terlambat ({overdueLoans.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Reminder Toast Alert */}
      {reminderToast && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 shadow-xs">
          <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>{reminderToast}</span>
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex border border-slate-200 bg-white p-1.5 rounded-2xl gap-1 overflow-x-auto shadow-sm">
        <button
          onClick={() => setFilter('semua')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            filter === 'semua'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          Semua ({notifications.length})
        </button>

        <button
          onClick={() => setFilter('unread')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            filter === 'unread'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          Belum Dibaca ({notifications.filter((n) => !n.read).length})
        </button>

        <button
          onClick={() => setFilter('overdue')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            filter === 'overdue'
              ? 'bg-rose-600 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          ⚠️ Peringatan Terlambat
        </button>

        <button
          onClick={() => setFilter('requests')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            filter === 'requests'
              ? 'bg-amber-500 text-white shadow-xs'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
          }`}
        >
          📩 Pengajuan Baru
        </button>
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {filteredNotifs.length === 0 ? (
          <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 text-slate-400 text-xs shadow-sm">
            <Bell className="w-10 h-10 mx-auto mb-2 opacity-30" />
            <p className="font-bold text-slate-800">Tidak ada notifikasi dalam kategori ini.</p>
          </div>
        ) : (
          filteredNotifs.map((notif) => {
            const isUnread = !notif.read;

            return (
              <div
                key={notif.id}
                onClick={() => onMarkRead(notif.id)}
                className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-4 ${
                  isUnread
                    ? 'bg-white border-blue-300 shadow-sm'
                    : 'bg-white/70 border-slate-200 hover:border-slate-300'
                }`}
              >
                {/* Icon */}
                <div
                  className={`p-2.5 rounded-xl shrink-0 ${
                    notif.type === 'loan_overdue'
                      ? 'bg-rose-100 text-rose-700'
                      : notif.type === 'loan_request'
                      ? 'bg-amber-100 text-amber-700'
                      : 'bg-blue-100 text-blue-700'
                  }`}
                >
                  {notif.type === 'loan_overdue' ? (
                    <AlertTriangle className="w-5 h-5" />
                  ) : notif.type === 'loan_request' ? (
                    <Clock className="w-5 h-5" />
                  ) : (
                    <Bell className="w-5 h-5" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      {notif.title}
                      {isUnread && (
                        <span className="w-2 h-2 rounded-full bg-blue-600" />
                      )}
                    </h4>
                    <span className="text-[11px] text-slate-400 shrink-0 font-medium">
                      {formatDate(notif.timestamp)}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">{notif.message}</p>

                  {notif.type === 'loan_request' && (
                    <div className="pt-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onNavigateToLoans();
                        }}
                        className="text-xs text-blue-600 hover:text-blue-700 font-bold cursor-pointer underline"
                      >
                        Buka Halaman Persetujuan Peminjaman →
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
