import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ScanLine, 
  FileCheck2, 
  Bell, 
  Printer, 
  Building2,
  Clock,
  ShieldCheck,
  ChevronRight,
  Users,
  Crown,
  UserCheck
} from 'lucide-react';
import { UserProfile } from '../types';

export type ActiveTab = 'dashboard' | 'assets' | 'scan' | 'loans' | 'notifications' | 'print' | 'users';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  pendingLoansCount: number;
  unreadNotificationsCount: number;
  overdueLoansCount: number;
  currentUser: UserProfile;
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  pendingLoansCount,
  unreadNotificationsCount,
  overdueLoansCount,
  currentUser,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
}) => {
  const isAdmin = currentUser.role === 'admin';
  const isBos = currentUser.role === 'bos';

  const menuItems = isAdmin
    ? [
        {
          id: 'dashboard' as ActiveTab,
          label: 'Dashboard Admin',
          icon: LayoutDashboard,
          badge: overdueLoansCount > 0 ? `${overdueLoansCount} Terlambat` : null,
          badgeColor: 'bg-rose-500/20 text-rose-700 border-rose-500/30',
        },
        {
          id: 'assets' as ActiveTab,
          label: 'Kelola Aset Kantor',
          icon: Package,
        },
        {
          id: 'scan' as ActiveTab,
          label: 'Pindai & Melacak QR',
          icon: ScanLine,
          highlight: true,
        },
        {
          id: 'loans' as ActiveTab,
          label: 'Kelola & Persetujuan',
          icon: FileCheck2,
          badge: pendingLoansCount > 0 ? `${pendingLoansCount} Baru` : null,
          badgeColor: 'bg-amber-500/20 text-amber-800 border-amber-500/30',
        },
        {
          id: 'users' as ActiveTab,
          label: 'Kelola Pengguna & Bos',
          icon: Users,
          badge: 'Admin',
          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300 font-bold',
        },
        {
          id: 'notifications' as ActiveTab,
          label: 'Pusat Notifikasi',
          icon: Bell,
          badge: unreadNotificationsCount > 0 ? `${unreadNotificationsCount}` : null,
          badgeColor: 'bg-blue-500/20 text-blue-800 border-blue-500/30',
        },
        {
          id: 'print' as ActiveTab,
          label: 'Cetak Label QR',
          icon: Printer,
        },
      ]
    : isBos
    ? [
        {
          id: 'dashboard' as ActiveTab,
          label: 'Dasbor Eksekutif',
          icon: Crown,
          badge: 'Direksi',
          badgeColor: 'bg-amber-100 text-amber-900 border-amber-300 font-black',
        },
        {
          id: 'assets' as ActiveTab,
          label: 'Katalog Aset Kantor',
          icon: Package,
        },
        {
          id: 'scan' as ActiveTab,
          label: 'Pindai QR Barang',
          icon: ScanLine,
          highlight: true,
        },
        {
          id: 'loans' as ActiveTab,
          label: 'Pengawasan Peminjaman',
          icon: FileCheck2,
          badge: overdueLoansCount > 0 ? `${overdueLoansCount} Terlambat` : null,
          badgeColor: 'bg-rose-500/20 text-rose-700 border-rose-500/30',
        },
        {
          id: 'notifications' as ActiveTab,
          label: 'Pusat Notifikasi',
          icon: Bell,
          badge: unreadNotificationsCount > 0 ? `${unreadNotificationsCount}` : null,
          badgeColor: 'bg-blue-500/20 text-blue-800 border-blue-500/30',
        },
      ]
    : [
        {
          id: 'dashboard' as ActiveTab,
          label: 'Portal Staf',
          icon: LayoutDashboard,
          badge: overdueLoansCount > 0 ? `${overdueLoansCount} Terlambat` : null,
          badgeColor: 'bg-rose-500/20 text-rose-700 border-rose-500/30',
        },
        {
          id: 'assets' as ActiveTab,
          label: 'Katalog Aset Kantor',
          icon: Package,
        },
        {
          id: 'scan' as ActiveTab,
          label: 'Pindai QR Barang',
          icon: ScanLine,
          highlight: true,
        },
        {
          id: 'loans' as ActiveTab,
          label: 'Peminjaman Saya',
          icon: FileCheck2,
          badge: pendingLoansCount > 0 ? `${pendingLoansCount} Diproses` : null,
          badgeColor: 'bg-amber-500/20 text-amber-800 border-amber-500/30',
        },
        {
          id: 'notifications' as ActiveTab,
          label: 'Pusat Notifikasi',
          icon: Bell,
          badge: unreadNotificationsCount > 0 ? `${unreadNotificationsCount}` : null,
          badgeColor: 'bg-blue-500/20 text-blue-800 border-blue-500/30',
        },
      ];

  const handleSelectTab = (tabId: ActiveTab) => {
    setActiveTab(tabId);
    setIsMobileMenuOpen(false);
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-slate-200 text-slate-600 p-4">
      
      {/* Office Header info */}
      <div className="mb-6 p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center gap-3">
        <div className="p-2 rounded-lg bg-blue-100 text-blue-600 border border-blue-200">
          <Building2 className="w-5 h-5" />
        </div>
        <div className="overflow-hidden">
          <h4 className="text-xs font-bold text-slate-800 tracking-wide uppercase truncate">
            PT Nusantara Jaya
          </h4>
          <p className="text-[11px] text-slate-500 truncate">Kantor Pusat Jakarta</p>
        </div>
      </div>

      {/* Nav Menu */}
      <nav className="flex-1 space-y-1.5">
        <div className="px-2 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
          Menu Utama
        </div>

        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium transition-all duration-150 cursor-pointer ${
                isActive
                  ? 'bg-blue-50 text-blue-600 font-bold shadow-2xs'
                  : item.highlight
                  ? 'bg-blue-600 text-white hover:bg-blue-500 shadow-md shadow-blue-200 font-bold'
                  : 'hover:bg-slate-50 text-slate-600 hover:text-slate-900'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : item.highlight ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </div>

              {item.badge ? (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${item.badgeColor}`}>
                  {item.badge}
                </span>
              ) : (
                <ChevronRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
              )}
            </button>
          );
        })}
      </nav>

      {/* User Info & Quick Stats at bottom */}
      <div className="mt-auto pt-4 border-t border-slate-200 space-y-3">
        <div className={`p-3 rounded-2xl border transition-all ${
          isBos 
            ? 'bg-amber-50/70 border-amber-200 ring-1 ring-amber-200/50' 
            : isAdmin 
            ? 'bg-indigo-50/50 border-indigo-200' 
            : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
              {isBos ? (
                <Crown className="w-3.5 h-3.5 text-amber-600" />
              ) : isAdmin ? (
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
              ) : (
                <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
              )}
              <span>Sesi Pengguna</span>
            </span>
            <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase font-mono font-bold ${
              isBos 
                ? 'bg-amber-200 text-amber-900 border border-amber-300' 
                : isAdmin 
                ? 'bg-indigo-200 text-indigo-900 border border-indigo-300' 
                : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
            }`}>
              {currentUser.role === 'bos' ? '👑 DIREKSI' : currentUser.role}
            </span>
          </div>
          <p className="text-xs font-bold text-slate-800 truncate">{currentUser.name}</p>
          <p className="text-[11px] text-slate-500 truncate">{currentUser.title || currentUser.department}</p>
        </div>

        <div className="text-[10px] text-slate-400 text-center flex items-center justify-center gap-1 font-medium">
          <Clock className="w-3 h-3 text-slate-400" />
          <span>Status Sistem: Active (v2.6)</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-64 shrink-0 h-[calc(100vh-4rem)] sticky top-16">
        {navContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative flex-1 max-w-xs w-full h-full z-50">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
};
