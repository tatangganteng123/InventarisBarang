export type AssetCategory = 'Elektronik' | 'Furnitur' | 'Kendaraan' | 'Alat Kantor' | 'Multimedia' | 'Perangkat Jaringan';

export type AssetStatus = 'Tersedia' | 'Dipinjam' | 'Perbaikan' | 'Afkir';

export type LoanStatus = 'Perlu Persetujuan' | 'Disetujui' | 'Terlambat' | 'Selesai' | 'Ditolak';

export type ConditionStatus = 'Sangat Baik' | 'Baik' | 'Rusak Ringan' | 'Rusak Berat';

export interface AssetHistory {
  id: string;
  assetId: string;
  borrowerName: string;
  department: string;
  startDate: string;
  endDate: string;
  actualReturnDate?: string;
  notes?: string;
  status: LoanStatus;
}

export interface MaintenanceRecord {
  id: string;
  assetId: string;
  date: string;
  description: string;
  cost: number;
  technician: string;
  status: 'Selesai' | 'Proses';
}

export interface Asset {
  id: string; // e.g. "AST-2026-001"
  name: string;
  category: AssetCategory;
  serialNumber: string;
  location: string;
  purchaseDate: string;
  purchasePrice: number;
  status: AssetStatus;
  condition: ConditionStatus;
  description: string;
  qrCodeUrl?: string; // Cache data URL
  imageUrl?: string;
  assignedTo?: string; // Current borrower if any
  borrowerDept?: string;
  dueDate?: string;
  history?: AssetHistory[];
  maintenance?: MaintenanceRecord[];
}

export interface LoanRequest {
  id: string; // e.g. "LND-2026-101"
  assetId: string;
  assetName: string;
  assetCategory: AssetCategory;
  borrowerName: string;
  borrowerEmail: string;
  department: string;
  requestDate: string;
  startDate: string;
  expectedReturnDate: string;
  actualReturnDate?: string;
  purpose: string;
  status: LoanStatus;
  approvalNotes?: string;
  returnCondition?: ConditionStatus;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'loan_request' | 'loan_approved' | 'loan_rejected' | 'loan_overdue' | 'loan_returned' | 'maintenance' | 'system';
  timestamp: string;
  read: boolean;
  relatedAssetId?: string;
  relatedLoanId?: string;
}

export type UserRole = 'admin' | 'bos' | 'karyawan';

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  department: string;
  role: UserRole;
  avatar: string;
  title?: string;
  phone?: string;
  status?: 'Aktif' | 'Nonaktif';
  joinedDate?: string;
  notes?: string;
  password?: string;
  passwordChangedAt?: string;
  lastPasswordChangeBy?: string;
}
