import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { StaffPortal } from './components/StaffPortal';
import { BosDashboard } from './components/BosDashboard';
import { UserManagement } from './components/UserManagement';
import { LoginPage } from './components/LoginPage';
import { AssetList } from './components/AssetList';
import { AssetDetailModal } from './components/AssetDetailModal';
import { QRScannerModal } from './components/QRScannerModal';
import { LoanManagement } from './components/LoanManagement';
import { AddEditAssetModal } from './components/AddEditAssetModal';
import { LoanRequestModal } from './components/LoanRequestModal';
import { NotificationCenter } from './components/NotificationCenter';
import { PrintQRSheet } from './components/PrintQRSheet';

import { Asset, LoanRequest, LoanStatus, NotificationItem, UserProfile, ConditionStatus } from './types';
import { 
  INITIAL_USER, 
  INITIAL_ASSETS, 
  INITIAL_LOANS, 
  INITIAL_NOTIFICATIONS,
  DEMO_USERS
} from './data/mockData';

export default function App() {
  // Authentication state - default to false so login mode is displayed from the beginning
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    const savedAuth = localStorage.getItem('inv_auth');
    return savedAuth !== null ? JSON.parse(savedAuth) : false;
  });

  // User state
  const [currentUser, setCurrentUser] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('inv_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });

  // Managed Users list (managed by Admin, includes Bos accounts)
  const [users, setUsers] = useState<UserProfile[]>(() => {
    const saved = localStorage.getItem('inv_managed_users');
    return saved ? JSON.parse(saved) : DEMO_USERS;
  });

  const [assets, setAssets] = useState<Asset[]>(() => {
    const saved = localStorage.getItem('inv_assets');
    return saved ? JSON.parse(saved) : INITIAL_ASSETS;
  });

  const [loans, setLoans] = useState<LoanRequest[]>(() => {
    const saved = localStorage.getItem('inv_loans');
    return saved ? JSON.parse(saved) : INITIAL_LOANS;
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('inv_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  // UI state
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Modal controls
  const [selectedAssetDetail, setSelectedAssetDetail] = useState<Asset | null>(null);
  const [isAddAssetOpen, setIsAddAssetOpen] = useState(false);
  const [assetToEdit, setAssetToEdit] = useState<Asset | null>(null);
  
  const [isLoanModalOpen, setIsLoanModalOpen] = useState(false);
  const [preselectedAssetForLoan, setPreselectedAssetForLoan] = useState<Asset | null>(null);

  const [isScannerOpen, setIsScannerOpen] = useState(false);

  // Save to localStorage when updated
  useEffect(() => {
    localStorage.setItem('inv_auth', JSON.stringify(isAuthenticated));
  }, [isAuthenticated]);

  useEffect(() => {
    localStorage.setItem('inv_assets', JSON.stringify(assets));
  }, [assets]);

  useEffect(() => {
    localStorage.setItem('inv_loans', JSON.stringify(loans));
  }, [loans]);

  useEffect(() => {
    localStorage.setItem('inv_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('inv_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('inv_managed_users', JSON.stringify(users));
  }, [users]);

  // User Management Handlers (Admin managed)
  const handleAddUser = (newUser: UserProfile) => {
    setUsers((prev) => [newUser, ...prev]);
    addNotification({
      title: '👤 Akun Pengguna Dibuat',
      message: `Akun baru ${newUser.name} (${newUser.role === 'bos' ? 'Direksi / Bos' : newUser.role === 'admin' ? 'Administrator' : 'Staf'}) berhasil ditambahkan ke sistem.`,
      type: 'system',
    });
  };

  const handleUpdateUser = (email: string, updated: Partial<UserProfile>) => {
    setUsers((prev) =>
      prev.map((u) => (u.email.toLowerCase() === email.toLowerCase() ? { ...u, ...updated } : u))
    );
    if (currentUser.email.toLowerCase() === email.toLowerCase()) {
      setCurrentUser((prev) => ({ ...prev, ...updated }));
    }
    addNotification({
      title: '✏️ Profil Pengguna Diperbarui',
      message: `Data akun ${updated.name || email} telah disimpan.`,
      type: 'system',
    });
  };

  const handleDeleteUser = (email: string) => {
    const targetUser = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    setUsers((prev) => prev.filter((u) => u.email.toLowerCase() !== email.toLowerCase()));
    addNotification({
      title: '🗑️ Akun Pengguna Dihapus',
      message: `Akun ${targetUser?.name || email} telah dihapus dari sistem.`,
      type: 'system',
    });
  };

  const handleUpdateUserPassword = (newPassword: string) => {
    const now = new Date().toISOString();
    handleUpdateUser(currentUser.email, {
      password: newPassword,
      passwordChangedAt: now,
      lastPasswordChangeBy: currentUser.name,
    });
    addNotification({
      title: '🔐 Kata Sandi Berhasil Diperbarui',
      message: `${currentUser.name} (${currentUser.role === 'bos' ? 'Direksi' : currentUser.role === 'admin' ? 'Administrator' : 'Staf'}) telah mengubah kata sandi. Password aktif tersinkronisasi ke Administrator.`,
      type: 'system',
    });
  };

  // Auth Handlers
  const handleLogin = (user: UserProfile) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    // If new custom user, append to managed users
    setUsers((prev) => {
      const exists = prev.some((u) => u.email.toLowerCase() === user.email.toLowerCase());
      return exists ? prev : [user, ...prev];
    });
    addNotification({
      title: '👋 Selamat Datang!',
      message: `Anda masuk sebagai ${user.name} (${
        user.role === 'bos' ? '👑 Direksi / Bos' : user.role === 'admin' ? '🛡️ Administrator' : '👥 Staf'
      }).`,
      type: 'system',
    });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsMobileMenuOpen(false);
  };

  const handleSwitchUser = (user: UserProfile) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    addNotification({
      title: '🔄 Akun Berganti',
      message: `Beralih ke akun ${user.name} (${user.department}).`,
      type: 'system',
    });
  };

  // Role Toggle
  const handleRoleToggle = () => {
    const nextRole = currentUser.role === 'admin' ? 'karyawan' : 'admin';
    setCurrentUser({
      ...currentUser,
      role: nextRole,
      name: nextRole === 'admin' ? 'Budi Kurniawan (Admin)' : 'Siti Rahmawati (Staf)',
      department: nextRole === 'admin' ? 'Gudang & IT Inventaris' : 'Pemasaran & Sales',
    });
  };

  // Notification helpers
  const handleMarkNotificationRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const addNotification = (notif: Omit<NotificationItem, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: NotificationItem = {
      ...notif,
      id: `NOTIF-${Date.now().toString().slice(-5)}`,
      timestamp: new Date().toISOString(),
      read: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  // Asset CRUD
  const handleSaveAsset = (assetData: Partial<Asset>) => {
    if (assetToEdit) {
      setAssets((prev) =>
        prev.map((a) => (a.id === assetToEdit.id ? ({ ...a, ...assetData } as Asset) : a))
      );
      addNotification({
        title: '✏️ Perubahan Data Aset',
        message: `Data aset ${assetData.name} (${assetData.id}) berhasil diperbarui oleh admin.`,
        type: 'maintenance',
        relatedAssetId: assetData.id,
      });
    } else {
      const newAsset: Asset = assetData as Asset;
      setAssets((prev) => [newAsset, ...prev]);
      addNotification({
        title: '📦 Aset Baru Terdaftar',
        message: `Aset "${newAsset.name}" dengan Kode ${newAsset.id} berhasil ditambahkan ke inventaris kantor.`,
        type: 'maintenance',
        relatedAssetId: newAsset.id,
      });
    }
    setAssetToEdit(null);
  };

  const handleDeleteAsset = (assetId: string) => {
    const targetAsset = assets.find((a) => a.id === assetId);
    if (!targetAsset) return;

    if (confirm(`Apakah Anda yakin ingin menghapus aset "${targetAsset.name}" (${assetId})?`)) {
      setAssets((prev) => prev.filter((a) => a.id !== assetId));
      addNotification({
        title: '🗑️ Aset Dihapus',
        message: `Aset "${targetAsset.name}" (${assetId}) telah dihapus dari inventaris kantor.`,
        type: 'maintenance',
      });
    }
  };

  // Loan Management logic
  const handleSaveLoanRequest = (
    loanData: Omit<LoanRequest, 'id' | 'status'>,
    autoApprove: boolean = false
  ) => {
    const newStatus: LoanStatus = autoApprove ? 'Disetujui' : 'Perlu Persetujuan';
    const newLoan: LoanRequest = {
      ...loanData,
      id: `LND-2026-${String(loans.length + 101).padStart(3, '0')}`,
      status: newStatus,
      approvalNotes: autoApprove ? 'Peminjaman disetujui langsung oleh Admin' : undefined,
    };

    setLoans((prev) => [newLoan, ...prev]);

    if (autoApprove) {
      // Immediately set asset to Dipinjam with borrower details
      setAssets((prev) =>
        prev.map((a) =>
          a.id === newLoan.assetId
            ? {
                ...a,
                status: 'Dipinjam',
                assignedTo: newLoan.borrowerName,
                borrowerDept: newLoan.department,
                dueDate: newLoan.expectedReturnDate,
              }
            : a
        )
      );

      addNotification({
        title: '✅ Peminjaman Berhasil Dicatat',
        message: `Barang "${newLoan.assetName}" berhasil dipinjam oleh ${newLoan.borrowerName} (${newLoan.department}) hingga ${newLoan.expectedReturnDate}.`,
        type: 'loan_approved',
        relatedAssetId: newLoan.assetId,
        relatedLoanId: newLoan.id,
      });
    } else {
      addNotification({
        title: '📩 Permintaan Peminjaman Baru',
        message: `${newLoan.borrowerName} (${newLoan.department}) mengajukan peminjaman "${newLoan.assetName}".`,
        type: 'loan_request',
        relatedAssetId: newLoan.assetId,
        relatedLoanId: newLoan.id,
      });
    }
  };

  const handleApproveLoan = (loanId: string, approvalNotes?: string) => {
    const loan = loans.find((l) => l.id === loanId);
    if (!loan) return;

    // Update loan status
    setLoans((prev) =>
      prev.map((l) =>
        l.id === loanId
          ? { ...l, status: 'Disetujui', approvalNotes: approvalNotes || 'Disetujui oleh admin' }
          : l
      )
    );

    // Update corresponding asset status & assignment
    setAssets((prev) =>
      prev.map((a) =>
        a.id === loan.assetId
          ? {
              ...a,
              status: 'Dipinjam',
              assignedTo: loan.borrowerName,
              borrowerDept: loan.department,
              dueDate: loan.expectedReturnDate,
            }
          : a
      )
    );

    addNotification({
      title: '✅ Peminjaman Disetujui',
      message: `Peminjaman barang "${loan.assetName}" oleh ${loan.borrowerName} telah disetujui.`,
      type: 'loan_approved',
      relatedAssetId: loan.assetId,
      relatedLoanId: loan.id,
    });
  };

  const handleRejectLoan = (loanId: string, approvalNotes?: string) => {
    const loan = loans.find((l) => l.id === loanId);
    if (!loan) return;

    setLoans((prev) =>
      prev.map((l) =>
        l.id === loanId
          ? { ...l, status: 'Ditolak', approvalNotes: approvalNotes || 'Ditolak oleh admin' }
          : l
      )
    );

    addNotification({
      title: '❌ Peminjaman Ditolak',
      message: `Pengajuan peminjaman "${loan.assetName}" oleh ${loan.borrowerName} ditolak.`,
      type: 'loan_rejected',
      relatedAssetId: loan.assetId,
      relatedLoanId: loan.id,
    });
  };

  const handleCancelLoan = (loanId: string) => {
    const loan = loans.find((l) => l.id === loanId);
    if (!loan) return;

    setLoans((prev) => prev.filter((l) => l.id !== loanId));

    addNotification({
      title: '🚫 Pengajuan Dibatalkan',
      message: `Pengajuan peminjaman barang "${loan.assetName}" telah dibatalkan.`,
      type: 'system',
      relatedAssetId: loan.assetId,
    });
  };

  const handleCompleteReturn = (loanId: string, returnCondition: ConditionStatus) => {
    const loan = loans.find((l) => l.id === loanId);
    if (!loan) return;

    const actualReturnDate = '2026-08-05';

    // Update loan
    setLoans((prev) =>
      prev.map((l) =>
        l.id === loanId
          ? { ...l, status: 'Selesai', actualReturnDate, returnCondition }
          : l
      )
    );

    // Update asset
    setAssets((prev) =>
      prev.map((a) => {
        if (a.id === loan.assetId) {
          const updatedHistory = [
            ...(a.history || []),
            {
              id: `HIS-${Date.now().toString().slice(-4)}`,
              assetId: a.id,
              borrowerName: loan.borrowerName,
              department: loan.department,
              startDate: loan.startDate,
              endDate: loan.expectedReturnDate,
              actualReturnDate,
              status: 'Selesai' as const,
              notes: `Kondisi saat kembali: ${returnCondition}`,
            },
          ];

          return {
            ...a,
            status: returnCondition.includes('Rusak') ? 'Perbaikan' : 'Tersedia',
            condition: returnCondition,
            assignedTo: undefined,
            borrowerDept: undefined,
            dueDate: undefined,
            history: updatedHistory,
          };
        }
        return a;
      })
    );

    addNotification({
      title: '🔄 Pengembalian Barang Selesai',
      message: `Aset "${loan.assetName}" telah dikembalikan oleh ${loan.borrowerName} dengan kondisi (${returnCondition}).`,
      type: 'loan_returned',
      relatedAssetId: loan.assetId,
      relatedLoanId: loan.id,
    });
  };

  const handleSendOverdueReminder = (loan: LoanRequest) => {
    addNotification({
      title: '🔔 Pengingat Notifikasi Dikirim',
      message: `Notifikasi pengingat pengembalian "${loan.assetName}" dikirimkan ke email ${loan.borrowerEmail} dan WhatsApp ${loan.borrowerName}.`,
      type: 'loan_overdue',
      relatedAssetId: loan.assetId,
      relatedLoanId: loan.id,
    });
  };

  const handleAddMaintenanceRecord = (assetId: string, description: string, cost: number) => {
    setAssets((prev) =>
      prev.map((a) => {
        if (a.id === assetId) {
          const updatedMaint = [
            ...(a.maintenance || []),
            {
              id: `MNT-${Date.now().toString().slice(-4)}`,
              assetId,
              date: '2026-08-05',
              description,
              cost,
              technician: 'Teknisi Internal IT',
              status: 'Proses' as const,
            },
          ];
          return {
            ...a,
            status: 'Perbaikan',
            maintenance: updatedMaint,
          };
        }
        return a;
      })
    );

    addNotification({
      title: '🔧 Catatan Servis Ditambahkan',
      message: `Aset ${assetId} dimasukkan ke status Perbaikan/Maintenance.`,
      type: 'maintenance',
      relatedAssetId: assetId,
    });
  };

  // Derived counters
  const pendingLoansCount = loans.filter((l) => l.status === 'Perlu Persetujuan').length;
  const overdueLoansCount = loans.filter((l) => l.status === 'Terlambat').length;
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;
  const availableAssets = assets.filter((a) => a.status === 'Tersedia');

  // If not authenticated, render Login Page
  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} users={users} />;
  }

  const isAdmin = currentUser.role === 'admin';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col">
      
      {/* Top Navigation Bar */}
      <Navbar
        currentUser={currentUser}
        onRoleToggle={handleRoleToggle}
        onLogout={handleLogout}
        onSwitchUser={handleSwitchUser}
        onUpdateUserPassword={handleUpdateUserPassword}
        notifications={notifications}
        onMarkNotificationRead={handleMarkNotificationRead}
        onMarkAllNotificationsRead={handleMarkAllNotificationsRead}
        onOpenScanner={() => setIsScannerOpen(true)}
        onOpenAddAsset={() => {
          setAssetToEdit(null);
          setIsAddAssetOpen(true);
        }}
        onOpenLoanRequest={() => {
          setPreselectedAssetForLoan(null);
          setIsLoanModalOpen(true);
        }}
        onNavigateToNotifications={() => setActiveTab('notifications')}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />

      {/* Main Container Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        
        {/* Left Sidebar */}
        <Sidebar
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          pendingLoansCount={pendingLoansCount}
          unreadNotificationsCount={unreadNotificationsCount}
          overdueLoansCount={overdueLoansCount}
          currentUser={currentUser}
          isMobileMenuOpen={isMobileMenuOpen}
          setIsMobileMenuOpen={setIsMobileMenuOpen}
        />

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0 overflow-y-auto">
          {activeTab === 'dashboard' && (
            currentUser.role === 'bos' ? (
              <BosDashboard
                currentUser={currentUser}
                assets={assets}
                loans={loans}
                onOpenScanner={() => setIsScannerOpen(true)}
                onNavigateTab={(tab) => setActiveTab(tab)}
                onSelectAsset={(asset) => setSelectedAssetDetail(asset)}
              />
            ) : isAdmin ? (
              <Dashboard
                assets={assets}
                loans={loans}
                currentUser={currentUser}
                onOpenScanner={() => setIsScannerOpen(true)}
                onOpenAddAsset={() => {
                  setAssetToEdit(null);
                  setIsAddAssetOpen(true);
                }}
                onOpenLoanRequest={() => {
                  setPreselectedAssetForLoan(null);
                  setIsLoanModalOpen(true);
                }}
                onNavigateTab={(tab) => setActiveTab(tab)}
                onSendOverdueReminder={handleSendOverdueReminder}
                onSelectAsset={(asset) => setSelectedAssetDetail(asset)}
              />
            ) : (
              <StaffPortal
                currentUser={currentUser}
                assets={assets}
                loans={loans}
                onOpenLoanRequest={(asset) => {
                  setPreselectedAssetForLoan(asset || null);
                  setIsLoanModalOpen(true);
                }}
                onOpenScanner={() => setIsScannerOpen(true)}
                onSelectAsset={(asset) => setSelectedAssetDetail(asset)}
                onNavigateToLoans={() => setActiveTab('loans')}
                onCancelLoanRequest={handleCancelLoan}
                onReturnAsset={(loanId, condition) => handleCompleteReturn(loanId, condition)}
              />
            )
          )}

          {activeTab === 'users' && (
            <UserManagement
              users={users}
              currentUser={currentUser}
              onAddUser={handleAddUser}
              onUpdateUser={handleUpdateUser}
              onDeleteUser={handleDeleteUser}
              onSwitchUser={handleSwitchUser}
            />
          )}

          {activeTab === 'assets' && (
            <AssetList
              assets={assets}
              currentUser={currentUser}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSelectAsset={(asset) => setSelectedAssetDetail(asset)}
              onOpenAddAsset={() => {
                setAssetToEdit(null);
                setIsAddAssetOpen(true);
              }}
              onOpenLoanForAsset={(asset) => {
                setPreselectedAssetForLoan(asset);
                setIsLoanModalOpen(true);
              }}
              onDeleteAsset={handleDeleteAsset}
              onEditAsset={(asset) => {
                setAssetToEdit(asset);
                setIsAddAssetOpen(true);
              }}
            />
          )}

          {activeTab === 'scan' && (
            <div className="space-y-6">
              <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm text-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-black text-slate-900 mb-1">Pindai QR Aset Langsung</h2>
                  <p className="text-xs text-slate-500 font-medium max-w-xl">
                    Gunakan kamera perangkat Anda atau simulator untuk mendeteksi QR Code yang tertera pada label fisik aset kantor untuk melihat status, meminjam, atau melaporkan kendala.
                  </p>
                </div>
                <button
                  onClick={() => setIsScannerOpen(true)}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-200 cursor-pointer shrink-0 transition-all"
                >
                  Buka Pemindai Kamera & Simulator
                </button>
              </div>

              {/* Directly inline quick scanner catalog list */}
              <AssetList
                assets={assets}
                currentUser={currentUser}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onSelectAsset={(asset) => setSelectedAssetDetail(asset)}
                onOpenAddAsset={() => {
                  setAssetToEdit(null);
                  setIsAddAssetOpen(true);
                }}
                onOpenLoanForAsset={(asset) => {
                  setPreselectedAssetForLoan(asset);
                  setIsLoanModalOpen(true);
                }}
                onDeleteAsset={handleDeleteAsset}
                onEditAsset={(asset) => {
                  setAssetToEdit(asset);
                  setIsAddAssetOpen(true);
                }}
              />
            </div>
          )}

          {activeTab === 'loans' && (
            <LoanManagement
              loans={loans}
              currentUser={currentUser}
              onOpenLoanRequest={() => {
                setPreselectedAssetForLoan(null);
                setIsLoanModalOpen(true);
              }}
              onApproveLoan={handleApproveLoan}
              onRejectLoan={handleRejectLoan}
              onCompleteReturn={(loanId, condition) => handleCompleteReturn(loanId, condition)}
              onSendReminder={handleSendOverdueReminder}
              onCancelLoan={handleCancelLoan}
            />
          )}

          {activeTab === 'notifications' && (
            <NotificationCenter
              notifications={notifications}
              loans={loans}
              onMarkRead={handleMarkNotificationRead}
              onMarkAllRead={handleMarkAllNotificationsRead}
              onSendBatchOverdueReminders={() => {
                loans
                  .filter((l) => l.status === 'Terlambat')
                  .forEach((l) => handleSendOverdueReminder(l));
              }}
              onNavigateToLoans={() => setActiveTab('loans')}
            />
          )}

          {activeTab === 'print' && <PrintQRSheet assets={assets} />}
        </main>
      </div>

      {/* MODALS */}
      {selectedAssetDetail && (
        <AssetDetailModal
          asset={selectedAssetDetail}
          onClose={() => setSelectedAssetDetail(null)}
          currentUser={currentUser}
          onOpenLoanForAsset={(asset) => {
            setPreselectedAssetForLoan(asset);
            setIsLoanModalOpen(true);
          }}
          onAddMaintenanceRecord={handleAddMaintenanceRecord}
        />
      )}

      {isAddAssetOpen && (
        <AddEditAssetModal
          assetToEdit={assetToEdit}
          onClose={() => {
            setIsAddAssetOpen(false);
            setAssetToEdit(null);
          }}
          onSave={handleSaveAsset}
          existingAssetCount={assets.length}
        />
      )}

      {isLoanModalOpen && (
        <LoanRequestModal
          availableAssets={availableAssets}
          preselectedAsset={preselectedAssetForLoan}
          currentUser={currentUser}
          onClose={() => {
            setIsLoanModalOpen(false);
            setPreselectedAssetForLoan(null);
          }}
          onSubmitLoan={handleSaveLoanRequest}
        />
      )}

      {isScannerOpen && (
        <QRScannerModal
          assets={assets}
          currentUser={currentUser}
          onClose={() => setIsScannerOpen(false)}
          onSelectAsset={(asset) => setSelectedAssetDetail(asset)}
          onOpenLoanForAsset={(asset) => {
            setPreselectedAssetForLoan(asset);
            setIsLoanModalOpen(true);
          }}
          onReturnAsset={(assetId) => {
            const activeLoan = loans.find(
              (l) => l.assetId === assetId && (l.status === 'Disetujui' || l.status === 'Terlambat')
            );
            if (activeLoan) {
              handleCompleteReturn(activeLoan.id, 'Sangat Baik');
            }
          }}
          onReportMaintenance={(assetId) => handleAddMaintenanceRecord(assetId, 'Laporan kerusakan hasil scan QR', 0)}
        />
      )}

    </div>
  );
}

