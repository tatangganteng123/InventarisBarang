import React, { useEffect, useState, useRef } from 'react';
import { Html5QrcodeScanner, Html5QrcodeSupportedFormats } from 'html5-qrcode';
import { 
  X, 
  ScanLine, 
  Camera, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles, 
  ArrowRight, 
  Package, 
  MapPin, 
  User, 
  Wrench,
  Clock
} from 'lucide-react';
import { Asset, UserProfile } from '../types';
import { formatDate } from '../utils/qrUtils';

interface QRScannerModalProps {
  assets: Asset[];
  currentUser?: UserProfile;
  onClose: () => void;
  onSelectAsset: (asset: Asset) => void;
  onOpenLoanForAsset: (asset: Asset) => void;
  onReturnAsset: (assetId: string) => void;
  onReportMaintenance: (assetId: string) => void;
}

export const QRScannerModal: React.FC<QRScannerModalProps> = ({
  assets,
  currentUser,
  onClose,
  onSelectAsset,
  onOpenLoanForAsset,
  onReturnAsset,
  onReportMaintenance,
}) => {
  const [scannedResult, setScannedResult] = useState<string>('');
  const [scannedAsset, setScannedAsset] = useState<Asset | null>(null);
  const [scanError, setScanError] = useState<string>('');
  const [scannerMode, setScannerMode] = useState<'camera' | 'simulation'>('camera');
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  // Parse QR content to find matching asset
  const handleScanSuccess = (decodedText: string) => {
    setScannedResult(decodedText);
    setScanError('');

    let matchedAsset: Asset | undefined;

    // Try parsing as JSON first
    try {
      const parsed = JSON.parse(decodedText);
      if (parsed.id) {
        matchedAsset = assets.find((a) => a.id === parsed.id);
      }
    } catch {
      // Fallback: check raw text matching ID or serial
      matchedAsset = assets.find(
        (a) =>
          a.id.toLowerCase() === decodedText.trim().toLowerCase() ||
          a.serialNumber.toLowerCase() === decodedText.trim().toLowerCase()
      );
    }

    if (matchedAsset) {
      setScannedAsset(matchedAsset);
    } else {
      setScannedAsset(null);
      setScanError(`Kode QR ("${decodedText}") tidak cocok dengan data aset terdaftar.`);
    }
  };

  useEffect(() => {
    if (scannerMode === 'camera') {
      try {
        const scanner = new Html5QrcodeScanner(
          'qr-reader-container',
          {
            fps: 10,
            qrbox: { width: 220, height: 220 },
            formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
          },
          false
        );

        scanner.render(
          (decodedText) => {
            handleScanSuccess(decodedText);
            scanner.clear().catch(() => {});
          },
          (errorMessage) => {
            // Ignore benign frame scanning errors
          }
        );

        scannerRef.current = scanner;
      } catch (err) {
        console.warn('Camera scanner initialization fallback to simulation mode:', err);
        setScannerMode('simulation');
      }

      return () => {
        if (scannerRef.current) {
          scannerRef.current.clear().catch(() => {});
        }
      };
    }
  }, [scannerMode]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
              <ScanLine className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-800">Pemindai & Pelacak Kode QR Aset</h3>
              <p className="text-xs text-slate-500 font-medium">Arahkan kamera ke stiker QR atau pilih simulasi</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-800 rounded-xl hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-50 p-2 gap-2">
          <button
            onClick={() => {
              setScannerMode('camera');
              setScannedAsset(null);
            }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              scannerMode === 'camera'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
            }`}
          >
            <Camera className="w-4 h-4" />
            <span>Kamera Live</span>
          </button>

          <button
            onClick={() => {
              setScannerMode('simulation');
              setScannedAsset(null);
            }}
            className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
              scannerMode === 'simulation'
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Simulasi Cepat</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6">
          
          {/* CAMERA SCANNER BOX */}
          {scannerMode === 'camera' && !scannedAsset && (
            <div className="space-y-4">
              <div
                id="qr-reader-container"
                className="w-full bg-slate-50 rounded-2xl overflow-hidden border border-slate-200 p-2 text-slate-700"
              />
              <p className="text-[11px] text-slate-500 font-medium text-center">
                Posisikan stiker QR aset kantor di tengah area pemindaian.
              </p>
            </div>
          )}

          {/* SIMULATION DROPDOWN BOX */}
          {scannerMode === 'simulation' && !scannedAsset && (
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-800">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Pilih Kode QR Aset untuk Simulasi Pindai Instan:</span>
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {assets.map((asset) => (
                  <button
                    key={asset.id}
                    onClick={() => {
                      const payload = JSON.stringify({
                        id: asset.id,
                        name: asset.name,
                        category: asset.category,
                      });
                      handleScanSuccess(payload);
                    }}
                    className="w-full p-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 hover:border-blue-400 flex items-center justify-between text-left transition-all cursor-pointer shadow-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-blue-700">{asset.id}</span>
                        <span className="text-xs font-bold text-slate-800">{asset.name}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 font-medium mt-0.5">
                        {asset.location} • Status: <span className="text-slate-800 font-semibold">{asset.status}</span>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* SCAN ERROR FEEDBACK */}
          {scanError && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-3 text-xs font-medium">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
              <span>{scanError}</span>
            </div>
          )}

          {/* SCANNED ASSET RESULT CARD */}
          {scannedAsset && (
            <div className="p-5 rounded-2xl bg-white border border-emerald-300 shadow-md space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>ASET BERHASIL TERDETEKSI VIA QR</span>
                </div>
                <button
                  onClick={() => {
                    setScannedAsset(null);
                    setScannedResult('');
                  }}
                  className="text-xs text-blue-600 hover:text-blue-700 font-bold cursor-pointer"
                >
                  Pindai Ulang
                </button>
              </div>

              {/* Asset Main Details */}
              <div className="flex items-start gap-4">
                <img
                  src={scannedAsset.imageUrl || 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=600&q=80'}
                  alt={scannedAsset.name}
                  className="w-20 h-20 rounded-xl object-cover bg-slate-100 border border-slate-200 shrink-0"
                />

                <div className="space-y-1">
                  <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    {scannedAsset.id}
                  </span>
                  <h4 className="text-sm font-bold text-slate-800">{scannedAsset.name}</h4>
                  <div className="text-xs text-slate-600 flex items-center gap-1 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    <span>{scannedAsset.location}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                        scannedAsset.status === 'Tersedia'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : scannedAsset.status === 'Dipinjam'
                          ? 'bg-amber-100 text-amber-800 border border-amber-200'
                          : 'bg-indigo-100 text-indigo-800 border border-indigo-200'
                      }`}
                    >
                      Status: {scannedAsset.status}
                    </span>
                    <span className="text-[11px] text-slate-500 font-medium">
                      Kondisi: {scannedAsset.condition}
                    </span>
                  </div>
                </div>
              </div>

              {/* Current Borrower Info if borrowed */}
              {scannedAsset.assignedTo && (
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center gap-2 font-medium">
                  <User className="w-4 h-4 text-amber-600 shrink-0" />
                  <div>
                    Peminjam Saat Ini: <span className="font-bold text-slate-900">{scannedAsset.assignedTo}</span> ({scannedAsset.borrowerDept})
                  </div>
                </div>
              )}

              {/* Quick Action Buttons */}
              <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2">
                
                {scannedAsset.status === 'Tersedia' && currentUser?.role === 'karyawan' && (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenLoanForAsset(scannedAsset);
                    }}
                    className="col-span-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-xs cursor-pointer"
                  >
                    Ajukan Peminjaman Aset Ini
                  </button>
                )}

                {scannedAsset.status === 'Dipinjam' && (
                  <button
                    onClick={() => {
                      onReturnAsset(scannedAsset.id);
                      onClose();
                    }}
                    className="py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-xs cursor-pointer"
                  >
                    Proses Pengembalian
                  </button>
                )}

                <button
                  onClick={() => {
                    onReportMaintenance(scannedAsset.id);
                    onClose();
                  }}
                  className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Wrench className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Laporkan Kerusakan</span>
                </button>

                <button
                  onClick={() => {
                    onClose();
                    onSelectAsset(scannedAsset);
                  }}
                  className="py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-xs transition-all cursor-pointer"
                >
                  Lihat Detail Lengkap
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
