import { Asset, LoanRequest, NotificationItem, UserProfile } from '../types';

export const INITIAL_USER: UserProfile = {
  id: 'USR-001',
  name: 'Budi Kurniawan',
  email: 'admin@perusahaan.co.id',
  department: 'Gudang & IT Inventaris',
  role: 'admin',
  title: 'Kepala Administrasi Inventaris & IT',
  phone: '0812-3456-7890',
  status: 'Aktif',
  password: 'admin123',
  joinedDate: '2022-01-10',
  notes: 'Administrator utama dengan hak kelola seluruh aset dan akun pengguna/bos.',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
};

export const DEMO_USERS: UserProfile[] = [
  {
    id: 'USR-000',
    name: 'Ir. Hendra Kusuma, M.B.A.',
    email: 'bos@perusahaan.co.id',
    department: 'Direksi & Manajemen Eksekutif',
    role: 'bos',
    title: 'Direktur Utama & CEO (Pemilik Perusahaan)',
    phone: '0811-9988-7766',
    status: 'Aktif',
    password: 'bos123',
    joinedDate: '2018-05-01',
    notes: 'Akun Pimpinan Tertinggi untuk audit strategis, valuasi aset, dan pengawasan peminjaman.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 'USR-001',
    name: 'Budi Kurniawan',
    email: 'admin@perusahaan.co.id',
    department: 'Gudang & IT Inventaris',
    role: 'admin',
    title: 'Kepala Administrasi Inventaris & IT',
    phone: '0812-3456-7890',
    status: 'Aktif',
    password: 'admin123',
    joinedDate: '2022-01-10',
    notes: 'Pengelola utama seluruh sistem inventaris, persetujuan peminjaman, dan akun pengguna.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 'USR-002',
    name: 'Dr. Maya Wardhani, S.E., M.M.',
    email: 'maya.direksi@perusahaan.co.id',
    department: 'Direksi & Keuangan',
    role: 'bos',
    title: 'Direktur Keuangan & Aset (CFO)',
    phone: '0811-2233-4455',
    status: 'Aktif',
    password: 'bos123',
    joinedDate: '2020-03-15',
    notes: 'Dewan Direksi pengawas anggaran pengadaan dan valuasi aset kantor.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 'USR-003',
    name: 'Siti Rahmawati',
    email: 'siti.rahmawati@perusahaan.co.id',
    department: 'Pemasaran & Sales',
    role: 'karyawan',
    title: 'Senior Marketing Specialist',
    phone: '0813-1122-3344',
    status: 'Aktif',
    password: 'kantor123',
    joinedDate: '2023-02-01',
    notes: 'Staf divisi pemasaran.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 'USR-004',
    name: 'Dewi Lestari',
    email: 'dewi.lestari@perusahaan.co.id',
    department: 'Desain & Kreatif',
    role: 'karyawan',
    title: 'Lead Multimedia Designer',
    phone: '0813-5566-7788',
    status: 'Aktif',
    password: 'kantor123',
    joinedDate: '2023-06-15',
    notes: 'Staf divisi multimedia & kamera.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 'USR-005',
    name: 'Andi Pratama',
    email: 'andi.pratama@perusahaan.co.id',
    department: 'Teknologi Informasi (IT)',
    role: 'karyawan',
    title: 'Software & Infrastructure Engineer',
    phone: '0812-9988-1122',
    status: 'Aktif',
    password: 'kantor123',
    joinedDate: '2022-09-01',
    notes: 'Staf pengembang sistem dan jaringan.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=250&q=80',
  },
  {
    id: 'USR-006',
    name: 'Rian Hidayat',
    email: 'rian.hidayat@perusahaan.co.id',
    department: 'Sumber Daya Manusia (HR)',
    role: 'karyawan',
    title: 'HR Generalist & People Operations',
    phone: '0812-7788-9900',
    status: 'Aktif',
    password: 'kantor123',
    joinedDate: '2023-11-10',
    notes: 'Staf divisi personalia.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=250&q=80',
  },
];

export const INITIAL_ASSETS: Asset[] = [
  {
    id: 'AST-2026-001',
    name: 'Laptop Dell XPS 15 OLED Touch',
    category: 'Elektronik',
    serialNumber: 'SN-DELL-99812-X',
    location: 'Ruang IT - Lantai 2',
    purchaseDate: '2025-03-15',
    purchasePrice: 24500000,
    status: 'Dipinjam',
    condition: 'Sangat Baik',
    description: 'Laptop spesifikasi tinggi untuk tim pengembang dan multimedia.',
    imageUrl: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80',
    assignedTo: 'Andi Pratama',
    borrowerDept: 'Teknologi Informasi',
    dueDate: '2026-08-10',
    history: [
      {
        id: 'HIS-001',
        assetId: 'AST-2026-001',
        borrowerName: 'Andi Pratama',
        department: 'Teknologi Informasi',
        startDate: '2026-08-01',
        endDate: '2026-08-10',
        status: 'Disetujui',
        notes: 'Untuk pengembangan aplikasi mobile acara kantor.'
      }
    ],
    maintenance: [
      {
        id: 'MNT-001',
        assetId: 'AST-2026-001',
        date: '2026-01-10',
        description: 'Pembersihan fan dan upgrade RAM ke 32GB',
        cost: 1200000,
        technician: 'Pusat Servis Dell Official',
        status: 'Selesai'
      }
    ]
  },
  {
    id: 'AST-2026-002',
    name: 'Proyektor Epson EB-X500 3600 Lumens',
    category: 'Multimedia',
    serialNumber: 'EPS-PRJ-2025-442',
    location: 'Ruang Meeting Utama - Lantai 1',
    purchaseDate: '2024-11-20',
    purchasePrice: 6800000,
    status: 'Tersedia',
    condition: 'Baik',
    description: 'Proyektor kantor serbaguna dengan port HDMI, VGA, dan Wireless Display.',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
    history: [
      {
        id: 'HIS-002',
        assetId: 'AST-2026-002',
        borrowerName: 'Siti Rahmawati',
        department: 'Pemasaran & Sales',
        startDate: '2026-07-25',
        endDate: '2026-07-28',
        actualReturnDate: '2026-07-28',
        status: 'Selesai',
        notes: 'Presentasi klien tahunan di Hotel Grand.'
      }
    ]
  },
  {
    id: 'AST-2026-003',
    name: 'Kamera Mirrorless Canon EOS R6 Mark II',
    category: 'Multimedia',
    serialNumber: 'CAN-R6M2-77182',
    location: 'Studio Konten - Lantai 3',
    purchaseDate: '2025-06-10',
    purchasePrice: 38000000,
    status: 'Dipinjam',
    condition: 'Sangat Baik',
    description: 'Kamera dokumentasi acara perusahaan dan pembuatan konten promosi.',
    imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=600&q=80',
    assignedTo: 'Siti Rahmawati',
    borrowerDept: 'Pemasaran & Sales',
    dueDate: '2026-08-04', // Overdue relative to current date (2026-08-05)
    history: [
      {
        id: 'HIS-003',
        assetId: 'AST-2026-003',
        borrowerName: 'Siti Rahmawati',
        department: 'Pemasaran & Sales',
        startDate: '2026-07-29',
        endDate: '2026-08-04',
        status: 'Terlambat',
        notes: 'Dokumentasi gathering perusahaan di Bogor.'
      }
    ]
  },
  {
    id: 'AST-2026-004',
    name: 'Kursi Kerja Ergonomis Herman Miller Aeron',
    category: 'Furnitur',
    serialNumber: 'HM-AERON-88210',
    location: 'Ruang Executive - Lantai 3',
    purchaseDate: '2024-02-14',
    purchasePrice: 22000000,
    status: 'Tersedia',
    condition: 'Sangat Baik',
    description: 'Kursi kerja ergonomis dengan penopang lumbal adjustable.',
    imageUrl: 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'AST-2026-005',
    name: 'Printer HP LaserJet Enterprise Color M555dn',
    category: 'Alat Kantor',
    serialNumber: 'HP-LJET-00911',
    location: 'Area Cetak Bersama - Lantai 2',
    purchaseDate: '2023-09-05',
    purchasePrice: 14500000,
    status: 'Perbaikan',
    condition: 'Rusak Ringan',
    description: 'Printer jaringan cetak warna volume tinggi. Saat ini paper jam berulang.',
    imageUrl: 'https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=600&q=80',
    maintenance: [
      {
        id: 'MNT-002',
        assetId: 'AST-2026-005',
        date: '2026-08-02',
        description: 'Perbaikan roller penarik kertas dan penggantian toner hitam',
        cost: 850000,
        technician: 'Teknisi Vendor HP',
        status: 'Proses'
      }
    ]
  },
  {
    id: 'AST-2026-006',
    name: 'Speaker Portable JBL PartyBox 310',
    category: 'Multimedia',
    serialNumber: 'JBL-PB310-9901',
    location: 'Gudang Event - Basement',
    purchaseDate: '2025-01-20',
    purchasePrice: 8200000,
    status: 'Tersedia',
    condition: 'Sangat Baik',
    description: 'Sound system portable dengan mic wireless untuk acara outdoor dan townhall.',
    imageUrl: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'AST-2026-007',
    name: 'iPad Pro 12.9" M2 512GB + Apple Pencil',
    category: 'Elektronik',
    serialNumber: 'APP-IPD-99012',
    location: 'Studio Desain - Lantai 2',
    purchaseDate: '2025-04-12',
    purchasePrice: 21000000,
    status: 'Dipinjam',
    condition: 'Sangat Baik',
    description: 'Tablet sketsa digital untuk tim UI/UX dan Creative.',
    imageUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
    assignedTo: 'Dewi Lestari',
    borrowerDept: 'Desain & Kreatif',
    dueDate: '2026-08-03', // Overdue
    history: [
      {
        id: 'HIS-004',
        assetId: 'AST-2026-007',
        borrowerName: 'Dewi Lestari',
        department: 'Desain & Kreatif',
        startDate: '2026-07-20',
        endDate: '2026-08-03',
        status: 'Terlambat',
        notes: 'Pengerjaan mock up aplikasi klien Bank Mega.'
      }
    ]
  },
  {
    id: 'AST-2026-008',
    name: 'Switch Jaringan Cisco Catalyst 2960X 24-Port',
    category: 'Perangkat Jaringan',
    serialNumber: 'CSC-CAT-24P-881',
    location: 'Ruang Server Central',
    purchaseDate: '2024-05-18',
    purchasePrice: 18900000,
    status: 'Tersedia',
    condition: 'Baik',
    description: 'Managed network switch untuk rack server cadangan.',
    imageUrl: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=600&q=80'
  }
];

export const INITIAL_LOANS: LoanRequest[] = [
  {
    id: 'LND-2026-001',
    assetId: 'AST-2026-003',
    assetName: 'Kamera Mirrorless Canon EOS R6 Mark II',
    assetCategory: 'Multimedia',
    borrowerName: 'Siti Rahmawati',
    borrowerEmail: 'siti.rahmawati@perusahaan.co.id',
    department: 'Pemasaran & Sales',
    requestDate: '2026-07-28',
    startDate: '2026-07-29',
    expectedReturnDate: '2026-08-04',
    purpose: 'Dokumentasi gathering tahunan perusahaan di Bogor',
    status: 'Terlambat'
  },
  {
    id: 'LND-2026-002',
    assetId: 'AST-2026-007',
    assetName: 'iPad Pro 12.9" M2 512GB + Apple Pencil',
    assetCategory: 'Elektronik',
    borrowerName: 'Dewi Lestari',
    borrowerEmail: 'dewi.lestari@perusahaan.co.id',
    department: 'Desain & Kreatif',
    requestDate: '2026-07-19',
    startDate: '2026-07-20',
    expectedReturnDate: '2026-08-03',
    purpose: 'Membuat ilustrasi vektor dan UI prototype proyek prioritas',
    status: 'Terlambat'
  },
  {
    id: 'LND-2026-003',
    assetId: 'AST-2026-001',
    assetName: 'Laptop Dell XPS 15 OLED Touch',
    assetCategory: 'Elektronik',
    borrowerName: 'Andi Pratama',
    borrowerEmail: 'andi.pratama@perusahaan.co.id',
    department: 'Teknologi Informasi',
    requestDate: '2026-07-31',
    startDate: '2026-08-01',
    expectedReturnDate: '2026-08-10',
    purpose: 'Testing server lokal dan demo sistem untuk direksi',
    status: 'Disetujui'
  },
  {
    id: 'LND-2026-004',
    assetId: 'AST-2026-006',
    assetName: 'Speaker Portable JBL PartyBox 310',
    assetCategory: 'Multimedia',
    borrowerName: 'Rian Hidayat',
    borrowerEmail: 'rian.hidayat@perusahaan.co.id',
    department: 'Sumber Daya Manusia (HR)',
    requestDate: '2026-08-04',
    startDate: '2026-08-06',
    expectedReturnDate: '2026-08-07',
    purpose: 'Sesi onboarding karyawan baru & seminar motivasi tim',
    status: 'Perlu Persetujuan'
  },
  {
    id: 'LND-2026-005',
    assetId: 'AST-2026-002',
    assetName: 'Proyektor Epson EB-X500 3600 Lumens',
    assetCategory: 'Multimedia',
    borrowerName: 'Bambang Tri',
    borrowerEmail: 'bambang.tri@perusahaan.co.id',
    department: 'Keuangan & Akuntansi',
    requestDate: '2026-08-05',
    startDate: '2026-08-08',
    expectedReturnDate: '2026-08-09',
    purpose: 'Rapat audit keuangan semester 1 bersama auditor eksternal',
    status: 'Perlu Persetujuan'
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'NOTIF-001',
    title: '⚠️ Peringatan Keterlambatan Peminjaman',
    message: 'Pengembalian "Kamera Canon EOS R6" oleh Siti Rahmawati sudah melewati tenggat waktu (04 Agu 2026).',
    type: 'loan_overdue',
    timestamp: '2026-08-05T08:00:00.000Z',
    read: false,
    relatedAssetId: 'AST-2026-003',
    relatedLoanId: 'LND-2026-001'
  },
  {
    id: 'NOTIF-002',
    title: '⚠️ Peringatan Keterlambatan Peminjaman',
    message: 'Pengembalian "iPad Pro 12.9 M2" oleh Dewi Lestari sudah melewati tenggat waktu (03 Agu 2026).',
    type: 'loan_overdue',
    timestamp: '2026-08-05T08:05:00.000Z',
    read: false,
    relatedAssetId: 'AST-2026-007',
    relatedLoanId: 'LND-2026-002'
  },
  {
    id: 'NOTIF-003',
    title: '📩 Permintaan Peminjaman Baru',
    message: 'Rian Hidayat (HR) mengajukan peminjaman "Speaker Portable JBL PartyBox 310" untuk tgl 06 Agu 2026.',
    type: 'loan_request',
    timestamp: '2026-08-04T16:30:00.000Z',
    read: false,
    relatedAssetId: 'AST-2026-006',
    relatedLoanId: 'LND-2026-004'
  },
  {
    id: 'NOTIF-004',
    title: '📩 Permintaan Peminjaman Baru',
    message: 'Bambang Tri (Keuangan) mengajukan peminjaman "Proyektor Epson EB-X500".',
    type: 'loan_request',
    timestamp: '2026-08-05T09:15:00.000Z',
    read: false,
    relatedAssetId: 'AST-2026-002',
    relatedLoanId: 'LND-2026-005'
  },
  {
    id: 'NOTIF-005',
    title: '🔧 Status Pemeliharaan Aset',
    message: 'Printer HP LaserJet Color M555dn sedang dalam perbaikan oleh teknisi vendor.',
    type: 'maintenance',
    timestamp: '2026-08-02T10:00:00.000Z',
    read: true,
    relatedAssetId: 'AST-2026-005'
  }
];
