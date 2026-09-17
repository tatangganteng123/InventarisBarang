import React, { useState } from 'react';
import { 
  QrCode, 
  Bell, 
  Search, 
  UserCheck, 
  ShieldAlert, 
  Check, 
  Menu, 
  X,
  ExternalLink,
  PlusCircle,
  ScanLine,
  LogOut,
  ChevronDown,
  Users,
  Building2,
  ShieldCheck,
  Crown,
  KeyRound
} from 'lucide-react';
import { NotificationItem, UserProfile } from '../types';
import { formatDate } from '../utils/qrUtils';
import { DEMO_USERS } from '../data/mockData';
import { ChangePasswordModal } from './ChangePasswordModal';

interface NavbarProps {
  currentUser: UserProfile;
  onRoleToggle: () => void;
  onLogout: () => void;
  onSwitchUser: (user: UserProfile) => void;
  onUpdateUserPassword: (newPassword: string) => void;
  notifications: NotificationItem[];
  onMarkNotificationRead: (id: string) => void;
  onMarkAllNotificationsRead: () => void;
  onOpenScanner: () => void;
  onOpenAddAsset: () => void;
  onOpenLoanRequest: () => void;
  onNavigateToNotifications: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onRoleToggle,
  onLogout,
  onSwitchUser,
  onUpdateUserPassword,
  notifications,
  onMarkNotificationRead,
  onMarkAllNotificationsRead,
  onOpenScanner,
  onOpenAddAsset,
  onOpenLoanRequest,
  onNavigateToNotifications,
  searchQuery,
  onSearchChange,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}) => {
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showUserDropdown, setShowUserDropdown] = useState(false);
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const isBos = currentUser.role === 'bos';
  const isAdmin = currentUser.role === 'admin';

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 text-slate-800 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Mobile Menu Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-500 hover:text-slate-900 rounded-lg focus:outline-none cursor-pointer"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <div className="flex items-center gap-2.5 cursor-pointer">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-500/20">
                <QrCode className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-lg font-extrabold tracking-tight text-slate-800 flex items-center gap-1">
                  Inventaris<span className="text-blue-600">HQ</span>
                </span>
                <span className="hidden sm:block text-[10px] text-slate-500 -mt-1 font-semibold tracking-wider">
                  SISTEM MANAJEMEN ASET
                </span>
              </div>
            </div>
          </div>

          {/* Quick Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-6">
            <div className="relative w-full">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Cari aset (nama, kode AST-..., serial)..."
                className="w-full bg-slate-100 border-none rounded-full pl-10 pr-4 py-1.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
              />
            </div>
          </div>

          {/* Quick Action Buttons & Profile */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Quick Scan Button */}
            <button
              onClick={onOpenScanner}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-200 transition-all active:scale-95 cursor-pointer"
            >
              <ScanLine className="w-4 h-4" />
              <span className="hidden sm:inline">Pindai QR</span>
            </button>

            {/* Quick Add / Request Button based on role */}
            {isAdmin ? (
              <button
                onClick={onOpenAddAsset}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 text-xs font-semibold transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-indigo-600" />
                <span>Aset Baru</span>
              </button>
            ) : isBos ? (
              <span className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-900 border border-amber-300 text-xs font-black">
                <Crown className="w-3.5 h-3.5 text-amber-600" />
                <span>Mode Direksi</span>
              </span>
            ) : (
              <button
                onClick={onOpenLoanRequest}
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all cursor-pointer shadow-sm"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Ajukan Pinjam</span>
              </button>
            )}

            {/* Notification Bell Dropdown */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifDropdown(!showNotifDropdown);
                  setShowUserDropdown(false);
                }}
                className="relative p-2 text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-100 transition-all cursor-pointer"
                aria-label="Notifikasi"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notification Popover Drawer */}
              {showNotifDropdown && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 overflow-hidden text-slate-800">
                  <div className="p-3 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Bell className="w-4 h-4 text-blue-600" />
                      <span className="font-bold text-sm text-slate-800">Notifikasi</span>
                      {unreadCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-700">
                          {unreadCount} Baru
                        </span>
                      )}
                    </div>
                    {unreadCount > 0 && (
                      <button
                        onClick={onMarkAllNotificationsRead}
                        className="text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1 font-semibold cursor-pointer"
                      >
                        <Check className="w-3 h-3" /> Tandai Dibaca
                      </button>
                    )}
                  </div>

                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                    {notifications.length === 0 ? (
                      <div className="p-6 text-center text-slate-400 text-xs">
                        Tidak ada notifikasi.
                      </div>
                    ) : (
                      notifications.slice(0, 5).map((notif) => (
                        <div
                          key={notif.id}
                          onClick={() => onMarkNotificationRead(notif.id)}
                          className={`p-3 hover:bg-slate-50 transition-colors cursor-pointer ${
                            !notif.read ? 'bg-blue-50/60 border-l-3 border-blue-600' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-xs font-bold text-slate-800">
                              {notif.title}
                            </span>
                            <span className="text-[10px] text-slate-400 shrink-0">
                              {formatDate(notif.timestamp)}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                            {notif.message}
                          </p>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="p-2 bg-slate-50 text-center border-t border-slate-100">
                    <button
                      onClick={() => {
                        setShowNotifDropdown(false);
                        onNavigateToNotifications();
                      }}
                      className="text-xs text-blue-600 hover:text-blue-700 font-bold inline-flex items-center gap-1 py-1 cursor-pointer"
                    >
                      Lihat Semua Notifikasi ({notifications.length})
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Profile Dropdown Trigger */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowUserDropdown(!showUserDropdown);
                  setShowNotifDropdown(false);
                }}
                className={`flex items-center gap-2 p-1 pl-2 border rounded-2xl transition-all cursor-pointer ${
                  isBos 
                    ? 'bg-amber-50/80 border-amber-300 hover:bg-amber-100/70' 
                    : 'bg-slate-50 hover:bg-slate-100 border-slate-200'
                }`}
              >
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-extrabold text-slate-800 leading-tight truncate max-w-[120px]">
                    {currentUser.name}
                  </div>
                  <div className={`text-[10px] font-bold uppercase ${
                    isBos ? 'text-amber-800' : isAdmin ? 'text-indigo-700' : 'text-slate-500'
                  }`}>
                    {isBos ? '👑 Direksi' : isAdmin ? 'Administrator' : 'Staf'}
                  </div>
                </div>

                <div className="relative">
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className={`w-8 h-8 rounded-full border-2 object-cover shadow-xs ${
                      isBos ? 'border-amber-400' : 'border-white'
                    }`}
                  />
                  <span
                    className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-white ${
                      isBos ? 'bg-amber-500' : isAdmin ? 'bg-indigo-600' : 'bg-emerald-500'
                    }`}
                  />
                </div>

                <ChevronDown className="w-3.5 h-3.5 text-slate-400 mr-1" />
              </button>

              {/* User Account Popover */}
              {showUserDropdown && (
                <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-3xl shadow-2xl z-50 overflow-hidden text-slate-800 p-2.5 space-y-2.5">
                  
                  {/* Current User Card */}
                  <div className={`p-3 rounded-2xl border ${
                    isBos ? 'bg-amber-50/70 border-amber-200' : 'bg-slate-50 border-slate-200/80'
                  }`}>
                    <div className="flex items-center gap-2.5 mb-2">
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.name}
                        className="w-10 h-10 rounded-full object-cover border border-slate-300"
                      />
                      <div className="overflow-hidden">
                        <h4 className="text-xs font-black text-slate-900 truncate flex items-center gap-1">
                          {currentUser.name}
                          {isBos && <Crown className="w-3 h-3 text-amber-600 shrink-0" />}
                        </h4>
                        <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-[11px] pt-2 border-t border-slate-200">
                      <span className="text-slate-500 font-medium truncate">{currentUser.title || currentUser.department}</span>
                      <span
                        className={`px-2 py-0.5 rounded-md font-extrabold uppercase text-[9px] ${
                          isBos
                            ? 'bg-amber-200 text-amber-900'
                            : isAdmin
                            ? 'bg-indigo-100 text-indigo-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {isBos ? '👑 Direksi' : isAdmin ? 'Admin' : 'Staf'}
                      </span>
                    </div>
                  </div>

                  {/* Switch Account Quick List */}
                  <div className="p-1 space-y-1">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-2 py-1 flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <Users className="w-3 h-3" />
                        Ganti Akun Instan
                      </span>
                      <span className="text-[9px] text-slate-400">Pilih Role</span>
                    </div>

                    {DEMO_USERS.filter((u) => u.email !== currentUser.email).slice(0, 4).map((u) => {
                      const userIsBos = u.role === 'bos';
                      const userIsAdmin = u.role === 'admin';

                      return (
                        <button
                          key={u.email}
                          onClick={() => {
                            onSwitchUser(u);
                            setShowUserDropdown(false);
                          }}
                          className="w-full px-2.5 py-2 rounded-xl hover:bg-slate-100 text-left flex items-center justify-between text-xs transition-colors cursor-pointer"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <img
                              src={u.avatar}
                              alt={u.name}
                              className="w-7 h-7 rounded-full object-cover border border-slate-200 shrink-0"
                            />
                            <div className="truncate max-w-[140px]">
                              <div className="font-bold text-slate-800 text-[11px] truncate flex items-center gap-1">
                                {u.name}
                                {userIsBos && <Crown className="w-2.5 h-2.5 text-amber-600" />}
                              </div>
                              <div className="text-[9px] text-slate-400 truncate">{u.title || u.department}</div>
                            </div>
                          </div>

                          <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                            userIsBos
                              ? 'bg-amber-100 text-amber-800'
                              : userIsAdmin
                              ? 'bg-indigo-100 text-indigo-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {userIsBos ? 'Bos' : userIsAdmin ? 'Admin' : 'Staf'}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Account Actions: Change Password & Logout */}
                  <div className="pt-1.5 border-t border-slate-100 space-y-1">
                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        setIsChangePasswordModalOpen(true);
                      }}
                      className="w-full p-2 rounded-xl text-blue-700 hover:bg-blue-50 border border-blue-100/60 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-2xs"
                    >
                      <KeyRound className="w-3.5 h-3.5 text-blue-600" />
                      <span>Ubah Kata Sandi (Password)</span>
                    </button>

                    <button
                      onClick={() => {
                        setShowUserDropdown(false);
                        onLogout();
                      }}
                      className="w-full p-2 rounded-xl text-rose-600 hover:bg-rose-50 text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Keluar (Logout)</span>
                    </button>
                  </div>

                </div>
              )}
            </div>

          </div>
        </div>
      </div>

      {/* Change Password Modal */}
      <ChangePasswordModal
        isOpen={isChangePasswordModalOpen}
        onClose={() => setIsChangePasswordModalOpen(false)}
        currentUser={currentUser}
        onSaveNewPassword={(newPassword) => {
          onUpdateUserPassword(newPassword);
        }}
      />
    </header>
  );
};


