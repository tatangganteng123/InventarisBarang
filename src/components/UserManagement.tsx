import React, { useState } from 'react';
import { 
  Users, 
  Crown, 
  ShieldCheck, 
  UserCheck, 
  PlusCircle, 
  Search, 
  Filter, 
  Edit3, 
  Trash2, 
  Power, 
  KeyRound, 
  LogIn, 
  Phone, 
  Mail, 
  Building2, 
  Calendar, 
  CheckCircle2, 
  AlertCircle, 
  X, 
  ShieldAlert,
  Sparkles,
  Info,
  Check,
  Eye,
  EyeOff,
  Copy,
  Lock
} from 'lucide-react';
import { UserProfile, UserRole } from '../types';

interface UserManagementProps {
  users: UserProfile[];
  currentUser: UserProfile;
  onAddUser: (user: UserProfile) => void;
  onUpdateUser: (email: string, updated: Partial<UserProfile>) => void;
  onDeleteUser: (email: string) => void;
  onSwitchUser: (user: UserProfile) => void;
}

export const UserManagement: React.FC<UserManagementProps> = ({
  users,
  currentUser,
  onAddUser,
  onUpdateUser,
  onDeleteUser,
  onSwitchUser,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoleFilter, setSelectedRoleFilter] = useState<'all' | UserRole>('all');
  const [selectedStatusFilter, setSelectedStatusFilter] = useState<'all' | 'Aktif' | 'Nonaktif'>('all');

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [resettingUser, setResettingUser] = useState<UserProfile | null>(null);
  const [resetSuccessMsg, setResetSuccessMsg] = useState('');

  // Password visibility & copied state in cards
  const [visiblePasswords, setVisiblePasswords] = useState<Record<string, boolean>>({});
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  // Form states
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formRole, setFormRole] = useState<UserRole>('bos');
  const [formTitle, setFormTitle] = useState('');
  const [formDepartment, setFormDepartment] = useState('Direksi & Manajemen Eksekutif');
  const [formPhone, setFormPhone] = useState('');
  const [formNotes, setFormNotes] = useState('');
  const [formStatus, setFormStatus] = useState<'Aktif' | 'Nonaktif'>('Aktif');
  const [formPassword, setFormPassword] = useState('kantor123');
  const [showFormPassword, setShowFormPassword] = useState(false);
  const [formError, setFormError] = useState('');

  // Stats
  const totalUsers = users.length;
  const bosUsers = users.filter((u) => u.role === 'bos');
  const adminUsers = users.filter((u) => u.role === 'admin');
  const staffUsers = users.filter((u) => u.role === 'karyawan');
  const activeCount = users.filter((u) => u.status !== 'Nonaktif').length;

  // Filtered list
  const filteredUsers = users.filter((u) => {
    const matchesSearch = 
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.title && u.title.toLowerCase().includes(searchQuery.toLowerCase())) ||
      u.department.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesRole = selectedRoleFilter === 'all' || u.role === selectedRoleFilter;
    const userStatus = u.status || 'Aktif';
    const matchesStatus = selectedStatusFilter === 'all' || userStatus === selectedStatusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const togglePasswordVisibility = (email: string) => {
    setVisiblePasswords((prev) => ({
      ...prev,
      [email]: !prev[email],
    }));
  };

  const handleCopyPassword = (email: string, pass: string) => {
    navigator.clipboard.writeText(pass);
    setCopiedEmail(email);
    setTimeout(() => setCopiedEmail(null), 2000);
  };

  const openAddModal = (presetRole: UserRole = 'bos') => {
    setFormRole(presetRole);
    if (presetRole === 'bos') {
      setFormTitle('Direktur Operasional & Aset');
      setFormDepartment('Direksi & Manajemen Eksekutif');
      setFormNotes('Akun Direksi dengan hak pengawasan dan valuasi aset.');
      setFormPassword('bos123');
    } else if (presetRole === 'admin') {
      setFormTitle('Staff Administrasi & IT');
      setFormDepartment('Gudang & IT Inventaris');
      setFormNotes('Pengelola operasional data dan peminjaman aset.');
      setFormPassword('admin123');
    } else {
      setFormTitle('Staff Operasional');
      setFormDepartment('Pemasaran & Sales');
      setFormNotes('Pengguna umum pengaju peminjaman barang kantor.');
      setFormPassword('kantor123');
    }
    setFormName('');
    setFormEmail('');
    setFormPhone('0812-');
    setFormStatus('Aktif');
    setShowFormPassword(false);
    setFormError('');
    setIsAddModalOpen(true);
  };

  const openEditModal = (user: UserProfile) => {
    setEditingUser(user);
    setFormName(user.name);
    setFormEmail(user.email);
    setFormRole(user.role);
    setFormTitle(user.title || '');
    setFormDepartment(user.department);
    setFormPhone(user.phone || '');
    setFormNotes(user.notes || '');
    setFormStatus(user.status || 'Aktif');
    setFormPassword(user.password || (user.role === 'admin' ? 'admin123' : user.role === 'bos' ? 'bos123' : 'kantor123'));
    setShowFormPassword(false);
    setFormError('');
  };

  const handleSaveNewUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim()) {
      setFormError('Nama lengkap dan alamat email wajib diisi.');
      return;
    }

    // Check duplicate email
    if (users.some((u) => u.email.toLowerCase() === formEmail.trim().toLowerCase())) {
      setFormError('Alamat email sudah terdaftar di sistem.');
      return;
    }

    // Assign avatar based on role
    const avatar = formRole === 'bos'
      ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80'
      : formRole === 'admin'
      ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80'
      : 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80';

    const assignedPassword = formPassword.trim() || (formRole === 'bos' ? 'bos123' : formRole === 'admin' ? 'admin123' : 'kantor123');

    const newUser: UserProfile = {
      id: `USR-${String(users.length + 1).padStart(3, '0')}`,
      name: formName.trim(),
      email: formEmail.trim(),
      role: formRole,
      department: formDepartment,
      title: formTitle.trim() || (formRole === 'bos' ? 'Pimpinan Eksekutif' : formRole === 'admin' ? 'Administrator' : 'Staf'),
      phone: formPhone.trim() || '0812-0000-0000',
      status: formStatus,
      password: assignedPassword,
      joinedDate: new Date().toISOString().split('T')[0],
      notes: formNotes.trim() || (formRole === 'bos' ? 'Akun Direksi' : 'Akun Pengguna'),
      avatar: avatar,
    };

    onAddUser(newUser);
    setIsAddModalOpen(false);
  };

  const handleSaveEditUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;
    if (!formName.trim()) {
      setFormError('Nama lengkap wajib diisi.');
      return;
    }

    const updatedPass = formPassword.trim() || editingUser.password || 'kantor123';
    const isPassChanged = updatedPass !== editingUser.password;

    onUpdateUser(editingUser.email, {
      name: formName.trim(),
      role: formRole,
      department: formDepartment,
      title: formTitle.trim(),
      phone: formPhone.trim(),
      notes: formNotes.trim(),
      status: formStatus,
      password: updatedPass,
      ...(isPassChanged ? {
        passwordChangedAt: new Date().toISOString(),
        lastPasswordChangeBy: 'Administrator',
      } : {}),
    });

    setEditingUser(null);
  };

  const handleToggleStatus = (user: UserProfile) => {
    const currentStatus = user.status || 'Aktif';
    const newStatus = currentStatus === 'Aktif' ? 'Nonaktif' : 'Aktif';
    onUpdateUser(user.email, { status: newStatus });
  };

  const handleResetPassword = (user: UserProfile) => {
    setResettingUser(user);
    setResetSuccessMsg('');
  };

  const confirmResetPassword = () => {
    if (!resettingUser) return;
    const defaultResetPass = resettingUser.role === 'admin' ? 'admin123' : resettingUser.role === 'bos' ? 'bos123' : 'kantor123';
    
    onUpdateUser(resettingUser.email, {
      password: defaultResetPass,
      passwordChangedAt: new Date().toISOString(),
      lastPasswordChangeBy: 'Administrator (Reset Default)',
    });

    setResetSuccessMsg(`Kata sandi akun ${resettingUser.name} telah direset ke: ${defaultResetPass}`);
    setTimeout(() => {
      setResettingUser(null);
      setResetSuccessMsg('');
    }, 2500);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm text-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
              Kelola Hak Akses & Akun Bos
            </span>
            <span className="text-xs text-slate-400">| Panel Kontrol Administrator</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900">
            Manajemen Pengguna & Akun Direksi (Bos)
          </h1>
          <p className="text-xs text-slate-500 font-medium mt-1 max-w-2xl">
            Sebagai Administrator, Anda berwenang membuat, memperbarui, mengatur sandi, dan mengelola hak akses akun Pimpinan/Direksi (Bos) serta Staf Karyawan secara terpusat.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            onClick={() => openAddModal('bos')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs shadow-md shadow-amber-200 transition-all cursor-pointer"
          >
            <Crown className="w-4 h-4 text-amber-100" />
            <span>+ Buat Akun Bos</span>
          </button>

          <button
            onClick={() => openAddModal('karyawan')}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-md shadow-blue-200 transition-all cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Tambah Akun Staf</span>
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Total Users */}
        <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] text-slate-500 font-bold uppercase tracking-wider">Total Pengguna</div>
            <div className="text-xl font-black text-slate-900">{totalUsers} <span className="text-xs font-semibold text-slate-400">Akun</span></div>
          </div>
        </div>

        {/* Bos / Direksi Accounts */}
        <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-200 text-amber-900 flex items-center justify-center shrink-0">
            <Crown className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] text-amber-800 font-bold uppercase tracking-wider">Akun Bos / Direksi</div>
            <div className="text-xl font-black text-amber-900">{bosUsers.length} <span className="text-xs font-semibold text-amber-700">Pimpinan</span></div>
          </div>
        </div>

        {/* Administrator Accounts */}
        <div className="p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-indigo-200 text-indigo-900 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] text-indigo-800 font-bold uppercase tracking-wider">Administrator</div>
            <div className="text-xl font-black text-indigo-900">{adminUsers.length} <span className="text-xs font-semibold text-indigo-700">Pengelola</span></div>
          </div>
        </div>

        {/* Staff Accounts */}
        <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-200 text-emerald-900 flex items-center justify-center shrink-0">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] text-emerald-800 font-bold uppercase tracking-wider">Karyawan / Staf</div>
            <div className="text-xl font-black text-emerald-900">{staffUsers.length} <span className="text-xs font-semibold text-emerald-700">Peminjam</span></div>
          </div>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Search box */}
          <div className="relative flex-1">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari pengguna (nama, email, jabatan, departemen)..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            />
          </div>

          {/* Role Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
            <button
              onClick={() => setSelectedRoleFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap transition-all cursor-pointer ${
                selectedRoleFilter === 'all'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Semua ({users.length})
            </button>
            <button
              onClick={() => setSelectedRoleFilter('bos')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap flex items-center gap-1 transition-all cursor-pointer ${
                selectedRoleFilter === 'bos'
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100'
              }`}
            >
              <Crown className="w-3.5 h-3.5" />
              <span>Bos / Direksi ({bosUsers.length})</span>
            </button>
            <button
              onClick={() => setSelectedRoleFilter('admin')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap flex items-center gap-1 transition-all cursor-pointer ${
                selectedRoleFilter === 'admin'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-indigo-50 text-indigo-800 border border-indigo-200 hover:bg-indigo-100'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Admin ({adminUsers.length})</span>
            </button>
            <button
              onClick={() => setSelectedRoleFilter('karyawan')}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap flex items-center gap-1 transition-all cursor-pointer ${
                selectedRoleFilter === 'karyawan'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Staf ({staffUsers.length})</span>
            </button>
          </div>

        </div>
      </div>

      {/* User Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredUsers.length === 0 ? (
          <div className="col-span-full p-12 text-center bg-white rounded-3xl border border-slate-200">
            <Users className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-700">Tidak ada data pengguna yang sesuai.</p>
            <p className="text-xs text-slate-400 mt-1">Coba sesuaikan kata kunci pencarian atau filter peran.</p>
          </div>
        ) : (
          filteredUsers.map((user) => {
            const isCurrentUser = user.email.toLowerCase() === currentUser.email.toLowerCase();
            const isBos = user.role === 'bos';
            const isAdmin = user.role === 'admin';
            const isActive = user.status !== 'Nonaktif';

            return (
              <div 
                key={user.email} 
                className={`p-5 rounded-3xl bg-white border transition-all relative flex flex-col justify-between shadow-xs hover:shadow-md ${
                  isBos 
                    ? 'border-amber-300 ring-1 ring-amber-200/60 bg-gradient-to-b from-amber-50/30 to-white' 
                    : isAdmin
                    ? 'border-indigo-200'
                    : 'border-slate-200'
                }`}
              >
                <div>
                  
                  {/* Top Badges */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      {isBos ? (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300 flex items-center gap-1 shadow-2xs">
                          <Crown className="w-3.5 h-3.5 text-amber-700" />
                          Akun Bos / Direksi
                        </span>
                      ) : isAdmin ? (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100 text-indigo-900 border border-indigo-300 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5 text-indigo-700" />
                          Administrator
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-900 border border-emerald-300 flex items-center gap-1">
                          <UserCheck className="w-3.5 h-3.5 text-emerald-700" />
                          Staf Karyawan
                        </span>
                      )}

                      {isCurrentUser && (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-blue-600 text-white">
                          Anda
                        </span>
                      )}
                    </div>

                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                      isActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}>
                      {isActive ? '● Aktif' : '○ Nonaktif'}
                    </span>
                  </div>

                  {/* Profile Header */}
                  <div className="flex items-start gap-3.5 mb-3">
                    <div className="relative shrink-0">
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className={`w-13 h-13 rounded-2xl object-cover border-2 ${
                          isBos ? 'border-amber-400 ring-2 ring-amber-300/40' : 'border-slate-200'
                        }`}
                      />
                      {isBos && (
                        <div className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-amber-500 text-white flex items-center justify-center shadow-xs">
                          <Crown className="w-3 h-3" />
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-black text-slate-900 truncate flex items-center gap-1.5">
                        {user.name}
                      </h3>
                      <p className={`text-xs font-bold truncate ${isBos ? 'text-amber-800' : 'text-blue-700'}`}>
                        {user.title || (isBos ? 'Direktur Utama' : isAdmin ? 'Administrator' : 'Staf')}
                      </p>
                      <div className="text-[11px] text-slate-500 font-medium truncate flex items-center gap-1 mt-0.5">
                        <Building2 className="w-3 h-3 text-slate-400 shrink-0" />
                        <span>{user.department}</span>
                      </div>
                    </div>
                  </div>

                  {/* Info details */}
                  <div className="p-3 rounded-2xl bg-slate-50/80 border border-slate-100 text-[11px] space-y-1.5 mb-3">
                    <div className="flex items-center gap-2 text-slate-600 truncate font-mono">
                      <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">{user.email}</span>
                    </div>
                    {user.phone && (
                      <div className="flex items-center gap-2 text-slate-600 truncate">
                        <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{user.phone}</span>
                      </div>
                    )}
                    {user.notes && (
                      <div className="text-[10px] text-slate-500 italic pt-1 border-t border-slate-200/60 line-clamp-2">
                        "{user.notes}"
                      </div>
                    )}
                  </div>

                  {/* Active Password & Visibility Box for Admin */}
                  {(() => {
                    const activeUserPassword = user.password || (isBos ? 'bos123' : isAdmin ? 'admin123' : 'kantor123');
                    const isVisible = !!visiblePasswords[user.email];
                    const isCopied = copiedEmail === user.email;

                    return (
                      <div className="p-3 rounded-2xl bg-slate-900 text-white text-xs mb-3 shadow-xs">
                        <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1.5">
                          <span className="flex items-center gap-1 text-slate-300">
                            <KeyRound className="w-3 h-3 text-amber-400" />
                            Kata Sandi (Diketahui Admin)
                          </span>
                          {user.passwordChangedAt ? (
                            <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950 px-1.5 py-0.5 rounded border border-emerald-700">
                              Diubah Pengguna
                            </span>
                          ) : (
                            <span className="text-[9px] text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                              Sandi Default
                            </span>
                          )}
                        </div>

                        <div className="flex items-center justify-between bg-slate-800/90 rounded-xl px-2.5 py-1.5 border border-slate-700">
                          <div className="font-mono text-xs text-amber-300 tracking-wider select-all">
                            {isVisible ? activeUserPassword : '••••••••••••'}
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => togglePasswordVisibility(user.email)}
                              title={isVisible ? "Sembunyikan Sandi" : "Lihat Kata Sandi"}
                              className="p-1 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                            >
                              {isVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5 text-amber-400" />}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleCopyPassword(user.email, activeUserPassword)}
                              title="Salin Kata Sandi"
                              className="p-1 rounded-lg hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                            >
                              {isCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </div>
                        </div>

                        {user.passwordChangedAt && (
                          <div className="text-[10px] text-slate-400 mt-1.5 flex items-center justify-between">
                            <span>Diubah: {new Date(user.passwordChangedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</span>
                            <span className="text-slate-300 font-semibold truncate max-w-[120px]">oleh {user.lastPasswordChangeBy || 'Pengguna'}</span>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                </div>

                {/* Bottom Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-1.5">
                  <div className="flex items-center gap-1">
                    {/* Edit Profile */}
                    <button
                      onClick={() => openEditModal(user)}
                      title="Edit Akun"
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>

                    {/* Reset Password */}
                    <button
                      onClick={() => handleResetPassword(user)}
                      title="Reset Kata Sandi / PIN"
                      className="p-2 rounded-xl bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-800 font-bold text-xs transition-all cursor-pointer"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                    </button>

                    {/* Toggle Active Status */}
                    {!isCurrentUser && (
                      <button
                        onClick={() => handleToggleStatus(user)}
                        title={isActive ? 'Nonaktifkan Akun' : 'Aktifkan Akun'}
                        className={`p-2 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                          isActive 
                            ? 'bg-slate-100 hover:bg-rose-100 text-slate-600 hover:text-rose-700'
                            : 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                        }`}
                      >
                        <Power className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {/* Delete account */}
                    {!isCurrentUser && (
                      <button
                        onClick={() => {
                          if (confirm(`Yakin ingin menghapus akun ${user.name} (${user.email})?`)) {
                            onDeleteUser(user.email);
                          }
                        }}
                        title="Hapus Akun"
                        className="p-2 rounded-xl bg-slate-100 hover:bg-rose-100 text-slate-500 hover:text-rose-700 font-bold text-xs transition-all cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Switch to this user (Impersonate / Quick Login) */}
                  <button
                    onClick={() => onSwitchUser(user)}
                    className={`px-3 py-1.5 rounded-xl font-black text-[11px] transition-all flex items-center gap-1 cursor-pointer shrink-0 ${
                      isBos
                        ? 'bg-amber-500 hover:bg-amber-600 text-white shadow-xs'
                        : isAdmin
                        ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                        : 'bg-blue-600 hover:bg-blue-500 text-white'
                    }`}
                  >
                    <LogIn className="w-3 h-3" />
                    <span>Masuk Sbg {isBos ? 'Bos' : user.role === 'admin' ? 'Admin' : 'Staf'}</span>
                  </button>

                </div>

              </div>
            );
          })
        )}
      </div>

      {/* MODAL: TAMBAH AKUN PENGGUNA / BOS */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 overflow-y-auto max-h-[90vh] space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
                  <Crown className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">Buat & Daftarkan Akun Baru</h3>
                  <p className="text-[11px] text-slate-500">Kelola akun Bos / Direksi atau Staf di sistem inventaris</p>
                </div>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNewUser} className="space-y-3.5">
              
              {/* Role Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Tipe Peran Akun (Role) <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFormRole('bos');
                      setFormDepartment('Direksi & Manajemen Eksekutif');
                      setFormTitle('Direktur Operasional & Aset');
                    }}
                    className={`p-2.5 rounded-xl border text-xs font-extrabold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      formRole === 'bos'
                        ? 'bg-amber-50 text-amber-900 border-amber-400 ring-2 ring-amber-400/20'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Crown className="w-4 h-4 text-amber-600" />
                    <span>👑 Bos / Direksi</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setFormRole('admin');
                      setFormDepartment('Gudang & IT Inventaris');
                      setFormTitle('Staff Administrasi & IT');
                    }}
                    className={`p-2.5 rounded-xl border text-xs font-extrabold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      formRole === 'admin'
                        ? 'bg-indigo-50 text-indigo-900 border-indigo-400 ring-2 ring-indigo-400/20'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-indigo-600" />
                    <span>🛡️ Administrator</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setFormRole('karyawan');
                      setFormDepartment('Pemasaran & Sales');
                      setFormTitle('Staff Pemasaran');
                    }}
                    className={`p-2.5 rounded-xl border text-xs font-extrabold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      formRole === 'karyawan'
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-400 ring-2 ring-emerald-400/20'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                    <span>👤 Karyawan / Staf</span>
                  </button>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Lengkap & Gelar <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder={formRole === 'bos' ? 'Contoh: Ir. Hendra Kusuma, M.B.A.' : 'Contoh: Siti Rahmawati'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>

              {/* Title / Jabatan */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Jabatan / Posisi Resmi
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder={formRole === 'bos' ? 'Contoh: Direktur Utama & CEO' : 'Contoh: Senior IT Specialist'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Alamat Email Kantor <span className="text-rose-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder={formRole === 'bos' ? 'bos@perusahaan.co.id' : 'nama@perusahaan.co.id'}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>

              {/* Department & Phone Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Departemen / Divisi
                  </label>
                  <select
                    value={formDepartment}
                    onChange={(e) => setFormDepartment(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="Direksi & Manajemen Eksekutif">Direksi & Manajemen Eksekutif</option>
                    <option value="Dewan Komisaris">Dewan Komisaris</option>
                    <option value="Teknologi Informasi">Teknologi Informasi (IT)</option>
                    <option value="Gudang & IT Inventaris">Gudang & IT Inventaris</option>
                    <option value="Keuangan & Akuntansi">Keuangan & Akuntansi</option>
                    <option value="Pemasaran & Sales">Pemasaran & Sales</option>
                    <option value="Desain & Kreatif">Desain & Kreatif</option>
                    <option value="Sumber Daya Manusia (HR)">Sumber Daya Manusia (HR)</option>
                    <option value="Operasional Kantor">Operasional Kantor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nomor Kontak / WhatsApp
                  </label>
                  <input
                    type="text"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    placeholder="0812-xxxx-xxxx"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>
              </div>

              {/* Status & Password Default */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Status Akun
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as 'Aktif' | 'Nonaktif')}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="Aktif">Aktif (Dapat Login)</option>
                    <option value="Nonaktif">Nonaktif (Diblokir)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Sandi / PIN Akses Awal
                  </label>
                  <div className="relative">
                    <input
                      type={showFormPassword ? 'text' : 'password'}
                      value={formPassword}
                      onChange={(e) => setFormPassword(e.target.value)}
                      placeholder="kantor123"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-3.5 pr-8 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowFormPassword(!showFormPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showFormPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Catatan Wewenang / Hak Akses
                </label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  placeholder="Catatan tambahan wewenang..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>

              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                  {formError}
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs shadow-md shadow-amber-200 transition-all cursor-pointer"
                >
                  Simpan & Daftarkan Akun
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* MODAL: EDIT AKUN */}
      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 overflow-y-auto max-h-[90vh] space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-blue-100 text-blue-800">
                  <Edit3 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900">Perbarui Profil: {editingUser.name}</h3>
                  <p className="text-[11px] text-slate-500">{editingUser.email}</p>
                </div>
              </div>
              <button
                onClick={() => setEditingUser(null)}
                className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditUser} className="space-y-3.5">
              
              {/* Role Selection */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Tipe Peran Akun (Role)
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setFormRole('bos')}
                    className={`p-2.5 rounded-xl border text-xs font-extrabold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      formRole === 'bos'
                        ? 'bg-amber-50 text-amber-900 border-amber-400 ring-2 ring-amber-400/20'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Crown className="w-4 h-4 text-amber-600" />
                    <span>👑 Bos / Direksi</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormRole('admin')}
                    className={`p-2.5 rounded-xl border text-xs font-extrabold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      formRole === 'admin'
                        ? 'bg-indigo-50 text-indigo-900 border-indigo-400 ring-2 ring-indigo-400/20'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4 text-indigo-600" />
                    <span>🛡️ Administrator</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setFormRole('karyawan')}
                    className={`p-2.5 rounded-xl border text-xs font-extrabold flex flex-col items-center gap-1 transition-all cursor-pointer ${
                      formRole === 'karyawan'
                        ? 'bg-emerald-50 text-emerald-900 border-emerald-400 ring-2 ring-emerald-400/20'
                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                    <span>👤 Karyawan / Staf</span>
                  </button>
                </div>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Nama Lengkap & Gelar <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>

              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Jabatan / Posisi
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>

              {/* Department & Phone */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Departemen
                  </label>
                  <select
                    value={formDepartment}
                    onChange={(e) => setFormDepartment(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="Direksi & Manajemen Eksekutif">Direksi & Manajemen Eksekutif</option>
                    <option value="Dewan Komisaris">Dewan Komisaris</option>
                    <option value="Teknologi Informasi">Teknologi Informasi (IT)</option>
                    <option value="Gudang & IT Inventaris">Gudang & IT Inventaris</option>
                    <option value="Keuangan & Akuntansi">Keuangan & Akuntansi</option>
                    <option value="Pemasaran & Sales">Pemasaran & Sales</option>
                    <option value="Desain & Kreatif">Desain & Kreatif</option>
                    <option value="Sumber Daya Manusia (HR)">Sumber Daya Manusia (HR)</option>
                    <option value="Operasional Kantor">Operasional Kantor</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nomor Telepon
                  </label>
                  <input
                    type="text"
                    value={formPhone}
                    onChange={(e) => setFormPhone(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                </div>
              </div>

              {/* Status & Password in Edit Modal */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Status Akun
                  </label>
                  <select
                    value={formStatus}
                    onChange={(e) => setFormStatus(e.target.value as 'Aktif' | 'Nonaktif')}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                  >
                    <option value="Aktif">Aktif (Dapat Login)</option>
                    <option value="Nonaktif">Nonaktif (Diblokir)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Kata Sandi Akun (Admin)
                  </label>
                  <div className="relative">
                    <input
                      type={showFormPassword ? 'text' : 'password'}
                      value={formPassword}
                      onChange={(e) => setFormPassword(e.target.value)}
                      placeholder="Masukkan sandi baru"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-3.5 pr-8 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowFormPassword(!showFormPassword)}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      {showFormPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              </div>

              {editingUser.passwordChangedAt && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-center justify-between">
                  <span>Terakhir diubah oleh: <strong>{editingUser.lastPasswordChangeBy || 'Pengguna'}</strong></span>
                  <span className="text-[10px] text-amber-700">{new Date(editingUser.passwordChangedAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              )}

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Catatan Wewenang / Hak Akses
                </label>
                <textarea
                  rows={2}
                  value={formNotes}
                  onChange={(e) => setFormNotes(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>

              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium">
                  {formError}
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingUser(null)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-md shadow-blue-200 transition-all cursor-pointer"
                >
                  Simpan Perubahan
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* MODAL: RESET PASSWORD CONFIRMATION */}
      {resettingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 text-center space-y-4">
            
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
              <KeyRound className="w-6 h-6" />
            </div>

            <div>
              <h3 className="text-base font-black text-slate-900">Reset Sandi & Akses Akun</h3>
              <p className="text-xs text-slate-500 mt-1">
                Apakah Anda ingin mereset kata sandi akun <strong>{resettingUser.name}</strong> ({resettingUser.email}) ke kata sandi standar kantor?
              </p>
            </div>

            <div className="p-3 rounded-2xl bg-slate-100 border border-slate-200 font-mono text-xs text-slate-700">
              Sandi Baru: <span className="font-bold text-blue-600">kantor123</span>
            </div>

            {resetSuccessMsg && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>{resetSuccessMsg}</span>
              </div>
            )}

            <div className="flex items-center justify-center gap-2 pt-2">
              <button
                onClick={() => setResettingUser(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs transition-all cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={confirmResetPassword}
                className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs shadow-md shadow-amber-200 transition-all cursor-pointer"
              >
                Konfirmasi Reset Sandi
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
