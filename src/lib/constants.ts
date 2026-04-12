export const SITE_NAME = 'İSTOKDEF';
export const SITE_FULL_NAME = 'İstanbul Tokatlılar Dernekler Federasyonu';
export const SITE_DESCRIPTION = 'İstanbul Tokatlılar Dernekler Federasyonu resmi web sitesi. Hemşehrilerimizi bir araya getiren, Tokat kültürünü yaşatan kurumsal dernek platformu.';

export const NAV_LINKS = [
  { href: '/', label: 'Ana Sayfa' },
  { href: '/hakkimizda', label: 'Hakkımızda' },
  { href: '/yonetim-kurulu', label: 'Yönetim Kurulu' },
  { href: '/ilceler', label: 'İlçeler' },
  { href: '/komisyonlar', label: 'Komisyonlar' },
  { href: '/etkinlikler', label: 'Etkinlikler' },
  { href: '/duyurular', label: 'Duyurular' },
  { href: '/galeri', label: 'Galeri' },
  { href: '/videolar', label: 'Videolar' },
  { href: '/iletisim', label: 'İletişim' },
];

export const ADMIN_NAV_LINKS = [
  { href: '/admin', label: 'Dashboard', icon: 'LayoutDashboard', section: 'main' },
  { href: '/admin/duyurular', label: 'Duyurular', icon: 'Megaphone', section: 'icerik' },
  { href: '/admin/etkinlikler', label: 'Etkinlikler', icon: 'Calendar', section: 'icerik' },
  { href: '/admin/galeri', label: 'Fotoğraf Galerisi', icon: 'Image', section: 'icerik' },
  { href: '/admin/videolar', label: 'Video Galerisi', icon: 'Video', section: 'icerik' },
  { href: '/admin/yonetim-kurulu', label: 'Yönetim Kurulu', icon: 'Users', section: 'yonetim' },
  { href: '/admin/ilceler', label: 'İlçeler', icon: 'MapPin', section: 'yonetim' },
  { href: '/admin/komisyonlar', label: 'Komisyonlar', icon: 'Settings', section: 'yonetim' },
  { href: '/admin/sayfalar', label: 'Sayfalar', icon: 'FileText', section: 'yonetim' },
  { href: '/admin/iletisim', label: 'İletişim Mesajları', icon: 'Mail', section: 'ayarlar' },
  { href: '/admin/sosyal-medya', label: 'Sosyal Medya', icon: 'Share2', section: 'ayarlar' },
  { href: '/admin/ayarlar', label: 'Site Ayarları', icon: 'Cog', section: 'ayarlar' },
  { href: '/admin/kullanicilar', label: 'Kullanıcılar', icon: 'UserCog', section: 'ayarlar' },
];

export const ROLES = {
  SUPER_ADMIN: 'super_admin',
  ADMIN: 'admin',
  EDITOR: 'editor',
  CONTRIBUTOR: 'contributor',
} as const;

export const ROLE_LABELS: Record<string, string> = {
  super_admin: 'Süper Admin',
  admin: 'Admin',
  editor: 'Editör',
  contributor: 'İçerik Girişi',
};

export const STATUS_LABELS: Record<string, string> = {
  draft: 'Taslak',
  published: 'Yayında',
  archived: 'Arşivde',
  upcoming: 'Yaklaşan',
  past: 'Geçmiş',
  cancelled: 'İptal',
};

export const TOKAT_DISTRICTS = [
  'Merkez', 'Almus', 'Artova', 'Başçiftlik', 'Erbaa',
  'Niksar', 'Pazar', 'Reşadiye', 'Sulusaray', 'Turhal',
  'Yeşilyurt', 'Zile',
];
