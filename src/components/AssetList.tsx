import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Filter, 
  QrCode, 
  PlusCircle, 
  Grid, 
  List, 
  CheckCircle2, 
  Clock, 
  Wrench, 
  MapPin, 
  Tag, 
  Trash2, 
  Edit,
  ExternalLink,
  Plus
} from 'lucide-react';
import { Asset, AssetCategory, AssetStatus, UserProfile } from '../types';
import { formatRupiah } from '../utils/qrUtils';

interface AssetListProps {
  assets: Asset[];
  currentUser: UserProfile;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectAsset: (asset: Asset) => void;
  onOpenAddAsset: () => void;
  onOpenLoanForAsset: (asset: Asset) => void;
  onDeleteAsset: (id: string) => void;
  onEditAsset: (asset: Asset) => void;
}

export const AssetList: React.FC<AssetListProps> = ({
  assets,
  currentUser,
  searchQuery,
  onSearchChange,
  onSelectAsset,
  onOpenAddAsset,
  onOpenLoanForAsset,
  onDeleteAsset,
  onEditAsset,
}) => {
  const [selectedStatus, setSelectedStatus] = useState<string>('Semua');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const categories: AssetCategory[] = [
    'Elektronik',
    'Furnitur',
    'Multimedia',
    'Alat Kantor',
    'Kendaraan',
    'Perangkat Jaringan',
  ];

  // Filtering
  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.serialNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      asset.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      selectedStatus === 'Semua' || asset.status === selectedStatus;

    const matchesCategory =
      selectedCategory === 'Semua' || asset.category === selectedCategory;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div className="space-y-5">
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 flex items-center gap-2">
            <Package className="w-5 h-5 text-blue-600" />
            Daftar Inventaris Aset Kantor
          </h2>
          <p className="text-xs text-slate-500 mt-1 font-medium">
            Total {filteredAssets.length} barang ditampilkan dari total {assets.length} aset terdaftar.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {currentUser.role === 'admin' && (
            <button
              onClick={onOpenAddAsset}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md shadow-blue-200 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Aset Baru</span>
            </button>
          )}

          {/* View mode toggle */}
          <div className="flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                viewMode === 'grid' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                viewMode === 'table' ? 'bg-blue-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-800'
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
        
        {/* Search input & category dropdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari aset berdasarkan nama, Kode AST-..., lokasi, atau nomor seri..."
              className="w-full bg-slate-100 border-none rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-100 border-none rounded-xl pl-10 pr-4 py-2 text-xs text-slate-800 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer"
            >
              <option value="Semua">Semua Kategori</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status Pill Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          <span className="text-[11px] font-bold text-slate-400 mr-2">Status:</span>
          {['Semua', 'Tersedia', 'Dipinjam', 'Perbaikan', 'Afkir'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedStatus === status
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* ASSET DISPLAY GRID OR TABLE */}
      {filteredAssets.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-white border border-slate-200 text-slate-400 shadow-sm">
          <Package className="w-12 h-12 mx-auto mb-3 opacity-30 text-slate-400" />
          <p className="text-sm font-bold text-slate-800">Tidak ada aset ditemukan</p>
          <p className="text-xs text-slate-500 mt-1">
            Coba ubah kata kunci pencarian atau reset filter kategori/status.
          </p>
        </div>
      ) : viewMode === 'grid' ? (
        
        /* GRID VIEW CARDS */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              className="p-4 rounded-2xl bg-white border border-slate-200 hover:border-slate-300 transition-all shadow-sm flex flex-col justify-between group text-slate-800"
            >
              <div>
                {/* Image or Placeholder */}
                <div className="relative h-40 rounded-xl bg-slate-100 overflow-hidden mb-3 border border-slate-100">
                  <img
                    src={asset.imageUrl || 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=600&q=80'}
                    alt={asset.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Status Badge */}
                  <div className="absolute top-2.5 left-2.5">
                    <span
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold shadow-xs ${
                        asset.status === 'Tersedia'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : asset.status === 'Dipinjam'
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {asset.status}
                    </span>
                  </div>

                  {/* Asset ID Tag */}
                  <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-white/90 text-slate-800 text-[10px] font-mono font-bold border border-slate-200 shadow-xs">
                    {asset.id}
                  </div>
                </div>

                {/* Title & Info */}
                <h3 className="font-bold text-sm text-slate-800 line-clamp-1 group-hover:text-blue-600 transition-colors">
                  {asset.name}
                </h3>
                
                <div className="mt-2 space-y-1 text-xs text-slate-600">
                  <div className="flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{asset.category}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{asset.location}</span>
                  </div>
                  {asset.assignedTo && (
                    <div className="text-[11px] text-amber-700 font-semibold bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60 inline-block mt-1">
                      Dipinjam: {asset.assignedTo} ({asset.borrowerDept})
                    </div>
                  )}
                </div>
              </div>

              {/* Action Footer */}
              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => onSelectAsset(asset)}
                  className="flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer"
                >
                  <QrCode className="w-3.5 h-3.5 text-blue-600" />
                  <span>Detail & QR</span>
                </button>

                {asset.status === 'Tersedia' && currentUser.role === 'karyawan' && (
                  <button
                    onClick={() => onOpenLoanForAsset(asset)}
                    className="px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
                  >
                    Pinjam
                  </button>
                )}

                {currentUser.role === 'admin' && (
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => onEditAsset(asset)}
                      className="p-1.5 text-slate-400 hover:text-slate-800 rounded-lg hover:bg-slate-100"
                      title="Edit Aset"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteAsset(asset.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-slate-100"
                      title="Hapus Aset"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>
      ) : (

        /* TABLE VIEW */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-[10px] uppercase text-slate-400 font-bold">
              <tr>
                <th className="px-6 py-3">Kode Aset</th>
                <th className="px-6 py-3">Nama Barang</th>
                <th className="px-6 py-3">Kategori</th>
                <th className="px-6 py-3">Lokasi</th>
                <th className="px-6 py-3">Kondisi</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
              {filteredAssets.map((asset) => (
                <tr key={asset.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-6 py-4 font-mono text-xs font-bold text-slate-900">{asset.id}</td>
                  <td className="px-6 py-4 font-semibold text-slate-800">{asset.name}</td>
                  <td className="px-6 py-4">{asset.category}</td>
                  <td className="px-6 py-4">{asset.location}</td>
                  <td className="px-6 py-4">{asset.condition}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 text-[10px] font-bold rounded-full uppercase ${
                        asset.status === 'Tersedia'
                          ? 'bg-emerald-100 text-emerald-700'
                          : asset.status === 'Dipinjam'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {asset.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => onSelectAsset(asset)}
                        className="px-3 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-all cursor-pointer"
                      >
                        Detail & QR
                      </button>
                      {asset.status === 'Tersedia' && currentUser.role === 'karyawan' && (
                        <button
                          onClick={() => onOpenLoanForAsset(asset)}
                          className="px-3 py-1 rounded bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all cursor-pointer"
                        >
                          Pinjam
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};
