import React, { useState, useEffect } from 'react';
import { X, Package, QrCode, Sparkles } from 'lucide-react';
import { Asset, AssetCategory, ConditionStatus } from '../types';
import { generateQRCodeDataUrl } from '../utils/qrUtils';

interface AddEditAssetModalProps {
  assetToEdit?: Asset | null;
  onClose: () => void;
  onSave: (assetData: Partial<Asset>) => void;
  existingAssetCount: number;
}

export const AddEditAssetModal: React.FC<AddEditAssetModalProps> = ({
  assetToEdit,
  onClose,
  onSave,
  existingAssetCount,
}) => {
  const generatedId = assetToEdit
    ? assetToEdit.id
    : `AST-2026-${String(existingAssetCount + 1).padStart(3, '0')}`;

  const [name, setName] = useState(assetToEdit?.name || '');
  const [category, setCategory] = useState<AssetCategory>(assetToEdit?.category || 'Elektronik');
  const [serialNumber, setSerialNumber] = useState(assetToEdit?.serialNumber || '');
  const [location, setLocation] = useState(assetToEdit?.location || 'Ruang IT - Lantai 2');
  const [purchasePrice, setPurchasePrice] = useState(assetToEdit?.purchasePrice || 5000000);
  const [purchaseDate, setPurchaseDate] = useState(assetToEdit?.purchaseDate || '2026-01-15');
  const [condition, setCondition] = useState<ConditionStatus>(assetToEdit?.condition || 'Sangat Baik');
  const [description, setDescription] = useState(assetToEdit?.description || '');
  const [imageUrl, setImageUrl] = useState(
    assetToEdit?.imageUrl || 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=600&q=80'
  );

  const [previewQr, setPreviewQr] = useState<string>('');

  useEffect(() => {
    const payload = JSON.stringify({ id: generatedId, name, category, sn: serialNumber });
    generateQRCodeDataUrl(payload).then((url) => setPreviewQr(url));
  }, [generatedId, name, category, serialNumber]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      id: generatedId,
      name,
      category,
      serialNumber: serialNumber || `SN-${Math.floor(10000 + Math.random() * 90000)}`,
      location,
      purchasePrice: Number(purchasePrice),
      purchaseDate,
      condition,
      status: assetToEdit ? assetToEdit.status : 'Tersedia',
      description,
      imageUrl,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-3xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="p-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600 border border-blue-200">
              <Package className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-800">
                {assetToEdit ? 'Edit Data Aset Kantor' : 'Tambah Aset Kantor Baru'}
              </h3>
              <p className="text-xs text-slate-500 font-medium">Kode Aset Otomatis & QR Tag Generator</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-800 rounded-xl hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Top Banner ID & QR Preview */}
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4 shadow-xs">
            <div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                Kode QR Aset Tergenerasi
              </span>
              <div className="font-mono font-extrabold text-lg text-blue-700 mt-0.5">{generatedId}</div>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Stiker label siap dicetak setelah aset disimpan.
              </p>
            </div>

            {previewQr && (
              <img
                src={previewQr}
                alt="QR Preview"
                className="w-20 h-20 bg-white p-1 rounded-xl shadow-xs border border-slate-200 shrink-0"
              />
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">
                Nama Barang / Perangkat <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Laptop ThinkPad T14 Gen 3"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Kategori Aset</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as AssetCategory)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              >
                <option value="Elektronik">Elektronik</option>
                <option value="Furnitur">Furnitur</option>
                <option value="Multimedia">Multimedia</option>
                <option value="Alat Kantor">Alat Kantor</option>
                <option value="Kendaraan">Kendaraan</option>
                <option value="Perangkat Jaringan">Perangkat Jaringan</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Nomor Seri (S/N)</label>
              <input
                type="text"
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value)}
                placeholder="SN-99812-ABC"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Lokasi Penyimpanan</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ruang IT / Ruang Meeting / Gudang"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Harga Pembelian (IDR)</label>
              <input
                type="number"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(Number(e.target.value))}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">Tanggal Perolehan</label>
              <input
                type="date"
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">Kondisi Fisik Awal</label>
            <select
              value={condition}
              onChange={(e) => setCondition(e.target.value as ConditionStatus)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            >
              <option value="Sangat Baik">Sangat Baik</option>
              <option value="Baik">Baik</option>
              <option value="Rusak Ringan">Rusak Ringan</option>
              <option value="Rusak Berat">Rusak Berat</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">URL Foto Aset (Opsional)</label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700 block mb-1">Deskripsi / Catatan Perangkat</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Deskripsi spesifikasi, garansi, atau catatan penting..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
              rows={3}
            />
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-200 cursor-pointer transition-all"
            >
              Simpan Aset Baru
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
