import React, { useEffect, useState } from 'react';
import { 
  X, 
  QrCode, 
  Download, 
  Printer, 
  Tag, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Wrench, 
  History, 
  User, 
  AlertCircle,
  Plus
} from 'lucide-react';
import { Asset, UserProfile } from '../types';
import { generateQRCodeDataUrl, formatRupiah, formatDate } from '../utils/qrUtils';

interface AssetDetailModalProps {
  asset: Asset | null;
  onClose: () => void;
  currentUser: UserProfile;
  onOpenLoanForAsset: (asset: Asset) => void;
  onAddMaintenanceRecord: (assetId: string, description: string, cost: number) => void;
}

export const AssetDetailModal: React.FC<AssetDetailModalProps> = ({
  asset,
  onClose,
  currentUser,
  onOpenLoanForAsset,
  onAddMaintenanceRecord,
}) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'info' | 'history' | 'maintenance'>('info');
  const [showAddMaintenance, setShowAddMaintenance] = useState(false);
  const [maintDesc, setMaintDesc] = useState('');
  const [maintCost, setMaintCost] = useState('');

  useEffect(() => {
    if (asset) {
      // Encode Asset ID & Name into QR Payload
      const qrPayload = JSON.stringify({
        id: asset.id,
        name: asset.name,
        category: asset.category,
        sn: asset.serialNumber,
      });

      generateQRCodeDataUrl(qrPayload).then((url) => {
        setQrDataUrl(url);
      });
    }
  }, [asset]);

  if (!asset) return null;

  const handleDownloadQR = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `QR-LABEL-${asset.id}.png`;
    link.click();
  };

  const handlePrintLabel = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;

    printWindow.document.write(`
      <html>
        <head>
          <title>Cetak Label QR - ${asset.id}</title>
          <style>
            body { font-family: sans-serif; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; background: #fff; }
            .label-card { border: 2px solid #0f172a; border-radius: 12px; padding: 16px; width: 280px; text-align: center; }
            .company { font-weight: bold; font-size: 11px; color: #475569; text-transform: uppercase; letter-spacing: 1px; }
            .title { font-size: 14px; font-weight: bold; color: #0f172a; margin: 8px 0 4px; }
            .code { font-family: monospace; font-size: 16px; font-weight: bold; color: #2563eb; background: #eff6ff; padding: 4px; border-radius: 4px; display: inline-block; }
            .qr-img { width: 180px; height: 180px; margin: 10px auto; }
            .meta { font-size: 10px; color: #64748b; margin-top: 8px; border-top: 1px solid #e2e8f0; pt: 8px; }
          </style>
        </head>
        <body>
          <div class="label-card">
            <div class="company">PT Nusantara Jaya • ASET KANTOR</div>
            <div class="title">${asset.name}</div>
            <div class="code">${asset.id}</div>
            <div><img src="${qrDataUrl}" class="qr-img" /></div>
            <div class="meta">Lokasi: ${asset.location} | Serial: ${asset.serialNumber}</div>
          </div>
          <script>
            window.onload = function() { window.print(); window.close(); };
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  };

  const handleSaveMaintenance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!maintDesc) return;
    onAddMaintenanceRecord(asset.id, maintDesc, Number(maintCost) || 0);
    setMaintDesc('');
    setMaintCost('');
    setShowAddMaintenance(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Modal Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
              <QrCode className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">{asset.id}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-200 text-slate-700">
                  {asset.category}
                </span>
              </div>
              <h3 className="text-lg font-extrabold text-slate-800 mt-0.5">{asset.name}</h3>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-800 rounded-xl hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-5">
          <button
            onClick={() => setActiveTab('info')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'info'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Spesifikasi & Label QR
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'history'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Riwayat Peminjaman ({asset.history?.length || 0})
          </button>
          <button
            onClick={() => setActiveTab('maintenance')}
            className={`py-3 px-4 text-xs font-bold border-b-2 transition-all cursor-pointer ${
              activeTab === 'maintenance'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Catatan Perbaikan ({asset.maintenance?.length || 0})
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[70vh] overflow-y-auto">
          {activeTab === 'info' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* QR Code Printable Card */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col items-center justify-center text-center shadow-xs">
                <span className="text-[10px] font-bold text-slate-500 tracking-wider uppercase mb-2">
                  Label Resmi QR Code Aset
                </span>

                {qrDataUrl ? (
                  <img
                    src={qrDataUrl}
                    alt={`QR Code ${asset.id}`}
                    className="w-44 h-44 rounded-xl bg-white p-2 shadow-sm border border-slate-200"
                  />
                ) : (
                  <div className="w-44 h-44 rounded-xl bg-slate-200 flex items-center justify-center text-slate-500 text-xs font-medium">
                    Generating...
                  </div>
                )}

                <div className="mt-3 font-mono font-bold text-sm text-blue-700 bg-blue-50 px-3 py-1 rounded-lg border border-blue-200">
                  {asset.id}
                </div>

                <div className="mt-4 flex flex-col w-full gap-2">
                  <button
                    onClick={handleDownloadQR}
                    className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold border border-slate-200 shadow-xs transition-all cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-blue-600" />
                    <span>Unduh Gambar QR</span>
                  </button>

                  <button
                    onClick={handlePrintLabel}
                    className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Cetak Stiker Label</span>
                  </button>
                </div>
              </div>

              {/* Details & Specs */}
              <div className="md:col-span-2 space-y-4">
                
                {/* Status Box */}
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between shadow-xs">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-slate-500">Status Aset</span>
                    <div className="mt-1 flex items-center gap-2">
                      <span
                        className={`px-3 py-1 rounded-lg text-xs font-bold ${
                          asset.status === 'Tersedia'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : asset.status === 'Dipinjam'
                            ? 'bg-amber-100 text-amber-800 border border-amber-200'
                            : 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                        }`}
                      >
                        {asset.status}
                      </span>
                      <span className="text-xs text-slate-600 font-medium">
                        Kondisi: <span className="text-slate-900 font-bold">{asset.condition}</span>
                      </span>
                    </div>
                  </div>

                  {asset.status === 'Tersedia' && currentUser.role === 'karyawan' && (
                    <button
                      onClick={() => {
                        onClose();
                        onOpenLoanForAsset(asset);
                      }}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                    >
                      Pinjam Aset Ini
                    </button>
                  )}
                </div>

                {/* Specs List */}
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs">
                    <span className="text-[10px] text-slate-500 block font-medium">Nomor Seri (S/N)</span>
                    <span className="font-mono text-slate-800 font-bold">{asset.serialNumber}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs">
                    <span className="text-[10px] text-slate-500 block font-medium">Lokasi Awal/Penyimpanan</span>
                    <span className="text-slate-800 font-bold truncate block">{asset.location}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs">
                    <span className="text-[10px] text-slate-500 block font-medium">Tanggal Perolehan</span>
                    <span className="text-slate-800 font-bold">{formatDate(asset.purchaseDate)}</span>
                  </div>

                  <div className="p-3 rounded-xl bg-white border border-slate-200 shadow-xs">
                    <span className="text-[10px] text-slate-500 block font-medium">Nilai Pembelian</span>
                    <span className="text-emerald-700 font-bold">{formatRupiah(asset.purchasePrice)}</span>
                  </div>
                </div>

                {/* Description */}
                <div className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs">
                  <span className="text-[10px] text-slate-500 block font-bold mb-1">Deskripsi / Catatan Perangkat</span>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">{asset.description}</p>
                </div>

                {/* Current Borrower Info if any */}
                {asset.assignedTo && (
                  <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-3">
                    <User className="w-5 h-5 text-amber-600 shrink-0" />
                    <div>
                      <div className="text-xs font-bold">Sedang Dipinjam Oleh:</div>
                      <div className="text-xs text-slate-900 font-bold mt-0.5">
                        {asset.assignedTo} ({asset.borrowerDept})
                      </div>
                      <div className="text-[11px] text-amber-800 font-medium mt-0.5">
                        Tenggat Kembali: {formatDate(asset.dueDate || '')}
                      </div>
                    </div>
                  </div>
                )}

              </div>

            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-3">
              {!asset.history || asset.history.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs font-medium">
                  Belum ada riwayat peminjaman untuk aset ini.
                </div>
              ) : (
                asset.history.map((item) => (
                  <div
                    key={item.id}
                    className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-start justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-800">{item.borrowerName} ({item.department})</div>
                      <div className="text-slate-600 mt-1 font-medium">
                        Periode: {formatDate(item.startDate)} - {formatDate(item.endDate)}
                      </div>
                      {item.actualReturnDate && (
                        <div className="text-[11px] text-emerald-700 font-bold mt-0.5">
                          Dikembalikan: {formatDate(item.actualReturnDate)}
                        </div>
                      )}
                      {item.notes && (
                        <p className="text-slate-500 mt-1 italic">"{item.notes}"</p>
                      )}
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                        item.status === 'Selesai'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : item.status === 'Terlambat'
                          ? 'bg-rose-100 text-rose-800 border border-rose-200'
                          : 'bg-blue-100 text-blue-800 border border-blue-200'
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'maintenance' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="text-xs text-slate-500 font-medium">
                  {currentUser.role === 'admin' 
                    ? 'Kelola riwayat servis dan perbaikan fisik aset kantor.' 
                    : 'Temukan kendala atau kerusakan pada barang ini? Kirim laporan ke tim IT/Inventaris.'}
                </div>

                <button
                  onClick={() => setShowAddMaintenance(!showAddMaintenance)}
                  className={`px-3 py-1.5 rounded-xl text-white text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs ${
                    currentUser.role === 'admin' ? 'bg-blue-600 hover:bg-blue-500' : 'bg-rose-600 hover:bg-rose-500'
                  }`}
                >
                  {currentUser.role === 'admin' ? <Plus className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                  <span>{currentUser.role === 'admin' ? 'Tambah Catatan Servis' : 'Laporkan Kerusakan'}</span>
                </button>
              </div>

              {showAddMaintenance && (
                <form onSubmit={handleSaveMaintenance} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                  <h4 className="text-xs font-bold text-slate-800">
                    {currentUser.role === 'admin' ? 'Form Catatan Servis Baru (Admin)' : 'Form Laporan Kerusakan Barang (Staf)'}
                  </h4>
                  <input
                    type="text"
                    required
                    value={maintDesc}
                    onChange={(e) => setMaintDesc(e.target.value)}
                    placeholder={
                      currentUser.role === 'admin'
                        ? 'Deskripsi perbaikan (misal: ganti RAM, servis motherboard)...'
                        : 'Jelaskan kendala/kerusakan (misal: layar bergaris, tombol power macet, baterai kembung)...'
                    }
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                  />
                  {currentUser.role === 'admin' && (
                    <input
                      type="number"
                      value={maintCost}
                      onChange={(e) => setMaintCost(e.target.value)}
                      placeholder="Biaya perbaikan (IDR)"
                      className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
                    />
                  )}
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddMaintenance(false)}
                      className="px-3 py-1 rounded text-xs font-bold text-slate-500 hover:text-slate-800"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-xs cursor-pointer"
                    >
                      {currentUser.role === 'admin' ? 'Simpan Catatan' : 'Kirim Laporan Kerusakan'}
                    </button>
                  </div>
                </form>
              )}

              {!asset.maintenance || asset.maintenance.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs font-medium">
                  Belum ada catatan pemeliharaan atau kerusakan.
                </div>
              ) : (
                asset.maintenance.map((m) => (
                  <div
                    key={m.id}
                    className="p-3.5 rounded-xl bg-white border border-slate-200 shadow-xs flex items-start justify-between gap-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-slate-800">{m.description}</div>
                      <div className="text-slate-500 font-medium mt-1">
                        Tanggal: {formatDate(m.date)} | Teknisi: {m.technician}
                      </div>
                      <div className="text-emerald-700 font-bold mt-0.5">
                        Biaya: {formatRupiah(m.cost)}
                      </div>
                    </div>

                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        m.status === 'Selesai' ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {m.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
