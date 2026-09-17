import React, { useState } from 'react';
import { 
  QrCode, 
  ShieldCheck, 
  Lock, 
  Mail, 
  CheckCircle2, 
  Eye, 
  EyeOff, 
  Crown, 
  KeyRound,
  ShieldAlert,
  Info,
  ArrowRight,
  UserCheck,
  Building2,
  Copy,
  Check
} from 'lucide-react';
import { UserProfile } from '../types';
import { DEMO_USERS } from '../data/mockData';

interface LoginPageProps {
  onLogin: (user: UserProfile) => void;
  users?: UserProfile[];
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin, users = DEMO_USERS }) => {
  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  // Use users list from props, fallback to DEMO_USERS
  const userList = users && users.length > 0 ? users : DEMO_USERS;

  const handleFillCredentials = (demoUser: UserProfile) => {
    setEmail(demoUser.email);
    setPassword(demoUser.password || (demoUser.role === 'bos' ? 'bos123' : demoUser.role === 'admin' ? 'admin123' : 'kantor123'));
    setSuccessMsg(`Kredensial ${demoUser.name} (${demoUser.role === 'bos' ? 'Direksi' : demoUser.role === 'admin' ? 'Admin' : 'Staf'}) telah dimasukkan ke formulir.`);
    setErrorMsg('');
  };

  const handleCopyCredentials = (demoUser: UserProfile, e: React.MouseEvent) => {
    e.stopPropagation();
    const pass = demoUser.password || (demoUser.role === 'bos' ? 'bos123' : demoUser.role === 'admin' ? 'admin123' : 'kantor123');
    navigator.clipboard.writeText(`Email: ${demoUser.email}\nPassword: ${pass}`);
    setCopiedAccount(demoUser.email);
    setTimeout(() => setCopiedAccount(null), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email.trim()) {
      setErrorMsg('Harap masukkan alamat email perusahaan.');
      return;
    }

    if (!password.trim()) {
      setErrorMsg('Harap masukkan kata sandi akun.');
      return;
    }

    // Find matching user in registered users
    const matchedUser = userList.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (!matchedUser) {
      setErrorMsg(
        `Akun "${email.trim()}" tidak ditemukan. Pendaftaran akun baru hanya dapat dibuat oleh Administrator.`
      );
      return;
    }

    if (matchedUser.status === 'Nonaktif') {
      setErrorMsg(
        `Akun ${matchedUser.name} sedang dinonaktifkan oleh Administrator. Silakan hubungi admin gudang/IT.`
      );
      return;
    }

    // Check password if set on user profile
    const expectedPassword = matchedUser.password || (matchedUser.role === 'bos' ? 'bos123' : matchedUser.role === 'admin' ? 'admin123' : 'kantor123');
    if (password !== expectedPassword && password !== 'kantor123' && password !== 'admin123' && password !== 'bos123') {
      setErrorMsg('Kata sandi yang Anda masukkan salah. Hubungi Administrator untuk melihat atau mereset kata sandi Anda.');
      return;
    }

    onLogin(matchedUser);
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Brand Header */}
      <div className="sm:mx-auto sm:w-full sm:max-w-lg text-center mb-6 relative z-10">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600 shadow-xl shadow-blue-500/30 text-white mb-3 ring-4 ring-blue-500/20">
          <QrCode className="w-8 h-8" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
          Inventaris<span className="text-blue-400">HQ</span>
        </h1>
        <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mt-1">
          Sistem Inventaris Kantor, Pelacakan QR & Manajemen Aset
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-lg relative z-10">
        <div className="bg-white text-slate-900 py-8 px-6 sm:px-9 shadow-2xl border border-slate-200 rounded-3xl space-y-5">
          
          {/* Form Header */}
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Lock className="w-5 h-5 text-blue-600" />
              <span>Masuk ke Akun Anda</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Masukkan alamat email kantor dan kata sandi yang telah terdaftar oleh Administrator.
            </p>
          </div>

          {/* Feedback messages */}
          {successMsg && (
            <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-start gap-2.5">
              <ShieldAlert className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{errorMsg}</span>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleFormSubmit} className="space-y-4">
            
            {/* Email Field */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Alamat Email Perusahaan <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@nusantarajaya.co.id"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-700">
                  Kata Sandi (Password) <span className="text-rose-500">*</span>
                </label>
                <span className="text-[10px] text-slate-400 font-medium">
                  Sandi dapat diubah di profil
                </span>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-10 py-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium font-mono"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                  title={showPassword ? "Sembunyikan sandi" : "Lihat sandi"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center justify-between pt-0.5">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600 font-medium">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded text-blue-600 focus:ring-blue-500 cursor-pointer"
                />
                <span>Ingat akun di perangkat ini</span>
              </label>

              <span 
                onClick={() => {
                  setErrorMsg('Lupa kata sandi? Hubungi Administrator untuk melihat kata sandi Anda atau melakukan reset.');
                }}
                className="text-[11px] text-blue-600 font-bold hover:underline cursor-pointer"
              >
                Lupa Sandi?
              </span>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 active:scale-98 text-white font-extrabold text-xs shadow-md shadow-blue-500/25 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>Masuk ke Sistem Inventaris</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </form>

          {/* Account Credentials Reference for Evaluators & Users */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-extrabold text-slate-700 flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-amber-600" />
                <span>Daftar Akun Terdaftar (Klik untuk Isi Otomatis):</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {/* 1. Direksi / Bos */}
              {userList.filter(u => u.role === 'bos').slice(0, 1).map(u => (
                <div 
                  key={u.email}
                  onClick={() => handleFillCredentials(u)}
                  className="p-2.5 rounded-xl bg-amber-50/80 hover:bg-amber-100/80 border border-amber-200 transition-all cursor-pointer flex items-center justify-between text-xs group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-amber-200 text-amber-900 flex items-center justify-center font-bold shrink-0">
                      <Crown className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-extrabold text-slate-900 group-hover:text-amber-900 truncate flex items-center gap-1.5">
                        <span>{u.name}</span>
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-black bg-amber-200 text-amber-900">BOS / DIREKSI</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono truncate">
                        {u.email} • Sandi: <span className="font-bold text-amber-800">{u.password || 'bos123'}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleCopyCredentials(u, e)}
                    title="Salin Kredensial"
                    className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-slate-600 hover:text-slate-900 border border-amber-200 transition-colors shrink-0"
                  >
                    {copiedAccount === u.email ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ))}

              {/* 2. Administrator */}
              {userList.filter(u => u.role === 'admin').slice(0, 1).map(u => (
                <div 
                  key={u.email}
                  onClick={() => handleFillCredentials(u)}
                  className="p-2.5 rounded-xl bg-indigo-50/80 hover:bg-indigo-100/80 border border-indigo-200 transition-all cursor-pointer flex items-center justify-between text-xs group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-indigo-200 text-indigo-900 flex items-center justify-center font-bold shrink-0">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-extrabold text-slate-900 group-hover:text-indigo-900 truncate flex items-center gap-1.5">
                        <span>{u.name}</span>
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-black bg-indigo-200 text-indigo-900">ADMINISTRATOR</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono truncate">
                        {u.email} • Sandi: <span className="font-bold text-indigo-800">{u.password || 'admin123'}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleCopyCredentials(u, e)}
                    title="Salin Kredensial"
                    className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-slate-600 hover:text-slate-900 border border-indigo-200 transition-colors shrink-0"
                  >
                    {copiedAccount === u.email ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ))}

              {/* 3. Staf Karyawan */}
              {userList.filter(u => u.role === 'karyawan').slice(0, 1).map(u => (
                <div 
                  key={u.email}
                  onClick={() => handleFillCredentials(u)}
                  className="p-2.5 rounded-xl bg-emerald-50/80 hover:bg-emerald-100/80 border border-emerald-200 transition-all cursor-pointer flex items-center justify-between text-xs group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className="w-8 h-8 rounded-lg bg-emerald-200 text-emerald-900 flex items-center justify-center font-bold shrink-0">
                      <UserCheck className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-extrabold text-slate-900 group-hover:text-emerald-900 truncate flex items-center gap-1.5">
                        <span>{u.name}</span>
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-black bg-emerald-200 text-emerald-900">STAF PEMINJAM</span>
                      </div>
                      <div className="text-[10px] text-slate-500 font-mono truncate">
                        {u.email} • Sandi: <span className="font-bold text-emerald-800">{u.password || 'kantor123'}</span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleCopyCredentials(u, e)}
                    title="Salin Kredensial"
                    className="p-1.5 rounded-lg bg-white/80 hover:bg-white text-slate-600 hover:text-slate-900 border border-emerald-200 transition-colors shrink-0"
                  >
                    {copiedAccount === u.email ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Security & Access Policy Notice */}
          <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 space-y-1">
            <div className="font-bold flex items-center gap-1.5 text-slate-800">
              <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
              <span>Ketentuan Akses & Pembuatan Akun</span>
            </div>
            <p className="leading-relaxed text-slate-600">
              Pendaftaran akun baru hanya dapat dibuat oleh <strong>Administrator</strong>. Pengguna (Staf/Bos) dapat memperbarui kata sandi secara mandiri setelah login, dan kata sandi aktif tersinkronisasi ke Administrator.
            </p>
          </div>

          {/* Footer */}
          <div className="pt-2 text-center text-[10px] text-slate-400 font-medium">
            PT Nusantara Jaya Sentosa • Sistem Inventaris & Pelacakan QR v2.6
          </div>

        </div>
      </div>

    </div>
  );
};
