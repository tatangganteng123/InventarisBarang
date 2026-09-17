import React, { useState, useEffect } from 'react';
import { Printer, Check, QrCode, Filter, Package } from 'lucide-react';
import { Asset, AssetCategory } from '../types';
import { generateQRCodeDataUrl } from '../utils/qrUtils';

interface PrintQRSheetProps {
  assets: Asset[];
}

interface AssetQRMap {
  [assetId: string]: string; // Data URL
}

export const PrintQRSheet: React.FC<PrintQRSheetProps> = ({ assets }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [selectedIds, setSelectedIds] = useState<string[]>(assets.map((a) => a.id));
  const [qrMap, setQrMap] = useState<AssetQRMap>({});
  const [loading, setLoading] = useState(true);

  // Generate QR Codes for all selected assets
  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    const generateAll = async () => {
      const map: AssetQRMap = {};
      for (const asset of assets) {
        const payload = JSON.stringify({
          id: asset.id,
          name: asset.name,
          category: asset.category,
          sn: asset.serialNumber,
        });
        const url = await generateQRCodeDataUrl(payload);
        map[asset.id] = url;
      }
      if (isMounted) {
        setQrMap(map);
        setLoading(false);
      }
    };

    generateAll();

    return () => {
      isMounted = false;
    };
  }, [assets]);

  const filteredAssets = assets.filter((a) => {
    const matchesCat = selectedCategory === 'Semua' || a.category === selectedCategory;
    const isChecked = selectedIds.includes(a.id);
    return matchesCat && isChecked;
  });

  const toggleSelect = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleSelectAll = () => {
    setSelectedIds(assets.map((a) => a.id));
  };

  const handleDeselectAll = () => {
    setSelectedIds([]);
  };

  const handleTriggerPrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner & Print Trigger Controls (Hidden during browser print) */}
      <div className="print:hidden p-5 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <Printer className="w-5 h-5 text-indigo-600" />
            Generator Lembar Cetak Label QR Aset
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Pilih aset yang ingin dicetak stikernya, lalu klik tombol Cetak untuk membuka tata letak fisik printer.
          </p>
        </div>

        <button
          onClick={handleTriggerPrint}
          disabled={filteredAssets.length === 0}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-bold text-xs shadow-md shadow-blue-200 transition-all cursor-pointer shrink-0"
        >
          <Printer className="w-4 h-4" />
          <span>Cetak Lembar Stiker ({filteredAssets.length})</span>
        </button>
      </div>

      {/* Filter Controls (Hidden in print) */}
      <div className="print:hidden p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-700">Filter Kategori:</span>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="bg-slate-100 border-none rounded-xl px-3 py-1.5 text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Semua">Semua Kategori</option>
              <option value="Elektronik">Elektronik</option>
              <option value="Furnitur">Furnitur</option>
              <option value="Multimedia">Multimedia</option>
              <option value="Alat Kantor">Alat Kantor</option>
              <option value="Kendaraan">Kendaraan</option>
              <option value="Perangkat Jaringan">Perangkat Jaringan</option>
            </select>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={handleSelectAll}
              className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
            >
              Pilih Semua ({assets.length})
            </button>
            <button
              onClick={handleDeselectAll}
              className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold cursor-pointer"
            >
              Kosongkan
            </button>
          </div>
        </div>

        {/* Individual asset toggles */}
        <div className="pt-2 border-t border-slate-100 flex flex-wrap gap-2 max-h-32 overflow-y-auto">
          {assets.map((a) => {
            const checked = selectedIds.includes(a.id);
            return (
              <button
                key={a.id}
                onClick={() => toggleSelect(a.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 border transition-all cursor-pointer ${
                  checked
                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                    : 'bg-slate-50 text-slate-500 border-slate-200'
                }`}
              >
                <div
                  className={`w-3 h-3 rounded flex items-center justify-center text-[9px] ${
                    checked ? 'bg-blue-600 text-white' : 'border border-slate-300'
                  }`}
                >
                  {checked && '✓'}
                </div>
                <span>{a.id}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* PRINTABLE SHEET AREA */}
      {loading ? (
        <div className="p-12 text-center text-slate-400 text-xs">
          Mengenerate QR Code untuk lembar cetak...
        </div>
      ) : filteredAssets.length === 0 ? (
        <div className="p-12 text-center text-slate-500 text-xs bg-white rounded-2xl border border-slate-200 shadow-sm font-medium">
          Tidak ada aset yang dipilih untuk dicetak.
        </div>
      ) : (
        <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 shadow-sm print:bg-white print:p-0 print:border-0">
          
          <div className="mb-4 text-center border-b border-slate-200 pb-3">
            <h3 className="font-extrabold text-sm text-slate-800 print:text-black uppercase tracking-wider">
              PT NUSANTARA JAYA • LEMBAR STIKER INVENTARIS ASET
            </h3>
            <p className="text-[10px] text-slate-500 print:text-slate-600 font-medium">
              Total {filteredAssets.length} Stiker QR Aset Siap Tempel
            </p>
          </div>

          {/* Sticker Grid - Print Optimized */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 print:grid-cols-3 gap-4">
            {filteredAssets.map((asset) => (
              <div
                key={asset.id}
                className="p-3 bg-white text-slate-950 rounded-xl border-2 border-slate-900 shadow-xs flex flex-col items-center justify-between text-center print:break-inside-avoid"
              >
                <div className="text-[9px] font-bold text-slate-600 uppercase tracking-widest border-b border-slate-200 pb-1 w-full">
                  PROPERTY OF NUSANTARA JAYA
                </div>

                <div className="my-2 font-mono font-black text-xs text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {asset.id}
                </div>

                {qrMap[asset.id] ? (
                  <img
                    src={qrMap[asset.id]}
                    alt={`QR ${asset.id}`}
                    className="w-28 h-28 my-1 bg-white p-1 rounded"
                  />
                ) : (
                  <div className="w-28 h-28 my-1 bg-slate-100 flex items-center justify-center text-[10px] text-slate-400">
                    QR Error
                  </div>
                )}

                <div className="text-xs font-bold text-slate-900 line-clamp-1 mt-1 w-full">
                  {asset.name}
                </div>

                <div className="text-[9px] text-slate-500 border-t border-slate-200 pt-1 mt-1 w-full flex justify-between">
                  <span className="truncate max-w-[100px]">{asset.location}</span>
                  <span className="font-mono">{asset.serialNumber}</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

    </div>
  );
};
