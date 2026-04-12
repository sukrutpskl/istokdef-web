import { PrismaClient } from '@prisma/client';
import { hashSync } from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Roles
  const superAdmin = await prisma.role.upsert({
    where: { slug: 'super_admin' },
    update: {},
    create: { name: 'Süper Admin', slug: 'super_admin', permissions: JSON.stringify({ all: true }) },
  });

  const admin = await prisma.role.upsert({
    where: { slug: 'admin' },
    update: {},
    create: { name: 'Admin', slug: 'admin', permissions: JSON.stringify({ content: true, settings: true }) },
  });

  await prisma.role.upsert({
    where: { slug: 'editor' },
    update: {},
    create: { name: 'Editör', slug: 'editor', permissions: JSON.stringify({ content: true }) },
  });

  await prisma.role.upsert({
    where: { slug: 'contributor' },
    update: {},
    create: { name: 'İçerik Girişi', slug: 'contributor', permissions: JSON.stringify({ content_add: true }) },
  });

  // Super Admin User
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@istokdef.org' },
    update: {},
    create: {
      name: 'Süper Admin',
      email: 'admin@istokdef.org',
      passwordHash: hashSync('admin123', 12),
      roleId: superAdmin.id,
      isActive: true,
    },
  });

  // Editor User
  await prisma.user.upsert({
    where: { email: 'editor@istokdef.org' },
    update: {},
    create: {
      name: 'Editör Kullanıcı',
      email: 'editor@istokdef.org',
      passwordHash: hashSync('editor123', 12),
      roleId: admin.id,
      isActive: true,
    },
  });

  // Site Settings
  const settings = [
    { key: 'site_name', value: 'İSTOKDEF', type: 'text' },
    { key: 'site_full_name', value: 'İstanbul Tokatlılar Dernekler Federasyonu', type: 'text' },
    { key: 'site_description', value: 'İstanbul Tokatlılar Dernekler Federasyonu resmi web sitesi.', type: 'text' },
    { key: 'site_logo', value: '', type: 'image' },
    { key: 'site_favicon', value: '', type: 'image' },
    { key: 'hero_title', value: 'Hemşehrilerimizin Buluşma Noktası', type: 'text' },
    { key: 'hero_subtitle', value: 'Tokat kültürünü yaşatıyor, hemşehrilerimizi bir araya getiriyoruz.', type: 'text' },
    { key: 'hero_image', value: '', type: 'image' },
    { key: 'founding_year', value: '2024', type: 'text' },
  ];

  for (const s of settings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: {},
      create: s,
    });
  }

  // Social Links
  const socials = [
    { platform: 'instagram', url: 'https://instagram.com/istokdef', icon: 'instagram', sortOrder: 1, isActive: true },
    { platform: 'facebook', url: 'https://facebook.com/istokdef', icon: 'facebook', sortOrder: 2, isActive: true },
    { platform: 'twitter', url: 'https://twitter.com/istokdef', icon: 'twitter', sortOrder: 3, isActive: true },
    { platform: 'youtube', url: 'https://youtube.com/istokdef', icon: 'youtube', sortOrder: 4, isActive: true },
    { platform: 'whatsapp', url: 'https://wa.me/905001234567', icon: 'whatsapp', sortOrder: 5, isActive: true },
  ];

  for (const s of socials) {
    const existing = await prisma.socialLink.findFirst({ where: { platform: s.platform } });
    if (!existing) await prisma.socialLink.create({ data: s });
  }

  // Contact Info
  const contacts = [
    { type: 'address', label: 'Adres', value: 'İstanbul, Türkiye', sortOrder: 1 },
    { type: 'phone', label: 'Genel Başkan', value: '+90 (500) 123 45 67', sortOrder: 2 },
    { type: 'phone', label: 'Genel Sekreter', value: '+90 (500) 765 43 21', sortOrder: 3 },
    { type: 'email', label: 'E-posta', value: 'info@istokdef.org', sortOrder: 4 },
  ];

  for (const c of contacts) {
    const existing = await prisma.contactInfo.findFirst({ where: { type: c.type, label: c.label } });
    if (!existing) await prisma.contactInfo.create({ data: c });
  }

  // Announcements
  const announcements = [
    { title: 'İSTOKDEF 2026 Genel Kurul Toplantısı Duyurusu', slug: 'genel-kurul-2026', content: '<p>Federasyonumuzun olağan genel kurul toplantısı 15 Mayıs 2026 tarihinde gerçekleştirilecektir. Tüm delegelerimizin katılımı beklenmektedir.</p><p>Toplantı yeri ve saati ayrıca duyurulacaktır.</p>', summary: 'Federasyonumuzun olağan genel kurul toplantısı 15 Mayıs 2026 tarihinde gerçekleştirilecektir.', status: 'published', isFeatured: true, publishDate: new Date('2026-04-01'), authorId: adminUser.id },
    { title: 'Tokat Kültür ve Dayanışma Gecesi', slug: 'kultur-dayanisma-gecesi', content: '<p>Hemşehrilerimizle bir araya geleceğimiz kültür ve dayanışma gecemize tüm üyelerimiz davetlidir.</p>', summary: 'Hemşehrilerimizle bir araya geleceğimiz kültür ve dayanışma gecemize tüm üyelerimiz davetlidir.', status: 'published', isFeatured: true, publishDate: new Date('2026-03-20'), authorId: adminUser.id },
    { title: 'Ramazan Bayramı Kutlama Mesajı', slug: 'ramazan-bayrami', content: '<p>Tüm hemşehrilerimizin ve milletimizin Ramazan Bayramını en içten dileklerimizle kutlarız.</p>', summary: 'Tüm hemşehrilerimizin ve milletimizin Ramazan Bayramını en içten dileklerimizle kutlarız.', status: 'published', isFeatured: false, publishDate: new Date('2026-03-15'), authorId: adminUser.id },
    { title: 'Burs Başvuruları Başladı', slug: 'burs-basvurulari', content: '<p>Federasyonumuzun 2026 eğitim yılı burs başvuruları başlamıştır. Başvuru koşulları ve detaylar için web sitemizi takip ediniz.</p>', summary: 'Federasyonumuzun 2026 eğitim yılı burs başvuruları başlamıştır.', status: 'published', isFeatured: false, publishDate: new Date('2026-03-01'), authorId: adminUser.id },
    { title: 'Yeni Komisyon Üyeleri Belirlendi', slug: 'yeni-komisyon-uyeleri', content: '<p>Federasyonumuzun 2026 yılı komisyon üyeleri belirlenmiş olup görevlerine başlamışlardır.</p>', summary: 'Federasyonumuzun 2026 yılı komisyon üyeleri belirlenmiş olup görevlerine başlamışlardır.', status: 'published', isFeatured: false, publishDate: new Date('2026-02-20'), authorId: adminUser.id },
  ];

  for (const a of announcements) {
    const existing = await prisma.announcement.findFirst({ where: { slug: a.slug } });
    if (!existing) await prisma.announcement.create({ data: a });
  }

  // Events
  const events = [
    { title: 'Tokat Buluşması 2026', slug: 'tokat-bulusmasi-2026', description: '<p>Yıllık geleneksel Tokat buluşmamıza tüm hemşehrilerimiz davetlidir.</p>', eventDate: new Date('2026-05-20T18:00:00'), eventTime: '18:00', location: 'İstanbul, Bağcılar Kültür Merkezi', status: 'upcoming', isFeatured: true, authorId: adminUser.id },
    { title: 'Geleneksel Kahvaltı Etkinliği', slug: 'geleneksel-kahvalti', description: '<p>Ailece katılabileceğiniz kahvaltı etkinliğimize hepinizi bekliyoruz.</p>', eventDate: new Date('2026-06-10T10:00:00'), eventTime: '10:00', location: 'İstanbul, Florya Sosyal Tesisleri', status: 'upcoming', isFeatured: true, authorId: adminUser.id },
    { title: 'Gençlik Buluşması', slug: 'genclik-bulusmasi', description: '<p>Gençlerimize özel tanışma ve kaynaşma etkinliği.</p>', eventDate: new Date('2026-07-15T14:00:00'), eventTime: '14:00', location: 'İstanbul, Beylikdüzü Yaşam Vadisi', status: 'upcoming', isFeatured: false, authorId: adminUser.id },
  ];

  for (const e of events) {
    const existing = await prisma.event.findFirst({ where: { slug: e.slug } });
    if (!existing) await prisma.event.create({ data: e });
  }

  // Board Members
  const boardMembers = [
    { fullName: 'Ahmet Yılmaz', title: 'Genel Başkan', memberType: 'president', sortOrder: 1, isActive: true },
    { fullName: 'Mehmet Kaya', title: 'Genel Başkan Yardımcısı', memberType: 'vice_president', sortOrder: 2, isActive: true },
    { fullName: 'Ali Demir', title: 'Genel Sekreter', memberType: 'member', sortOrder: 3, isActive: true },
    { fullName: 'Hasan Çelik', title: 'Sayman', memberType: 'member', sortOrder: 4, isActive: true },
    { fullName: 'Mustafa Yıldız', title: 'Yönetim Kurulu Üyesi', memberType: 'member', sortOrder: 5, isActive: true },
    { fullName: 'Ayşe Korkmaz', title: 'Yönetim Kurulu Üyesi', memberType: 'member', sortOrder: 6, isActive: true },
    { fullName: 'Fatma Öztürk', title: 'Yönetim Kurulu Üyesi', memberType: 'member', sortOrder: 7, isActive: true },
  ];

  for (const b of boardMembers) {
    const existing = await prisma.boardMember.findFirst({ where: { fullName: b.fullName } });
    if (!existing) await prisma.boardMember.create({ data: b });
  }

  // Districts
  const districts = [
    'Merkez', 'Almus', 'Artova', 'Başçiftlik', 'Erbaa',
    'Niksar', 'Pazar', 'Reşadiye', 'Sulusaray', 'Turhal',
    'Yeşilyurt', 'Zile',
  ];

  for (let i = 0; i < districts.length; i++) {
    const name = districts[i];
    const slug = name.toLowerCase().replace(/ç/g,'c').replace(/ş/g,'s').replace(/ğ/g,'g').replace(/ü/g,'u').replace(/ö/g,'o').replace(/ı/g,'i');
    const existing = await prisma.district.findFirst({ where: { slug } });
    if (!existing) {
      await prisma.district.create({
        data: { name, slug, description: `Tokat ${name} ilçesi hakkında bilgiler.`, sortOrder: i + 1, isActive: true },
      });
    }
  }

  // Commissions
  const commissions = [
    { name: 'Eğitim Komisyonu', slug: 'egitim', description: 'Eğitim alanında projeler geliştiren, burslar düzenleyen komisyonumuz.' },
    { name: 'Kültür ve Sanat Komisyonu', slug: 'kultur-sanat', description: 'Tokat kültürünü yaşatan, sanat etkinlikleri düzenleyen komisyon.' },
    { name: 'Gençlik Komisyonu', slug: 'genclik', description: 'Gençlerimize yönelik sosyal ve kültürel faaliyetler düzenleyen komisyon.' },
    { name: 'Sosyal Yardımlaşma Komisyonu', slug: 'sosyal-yardim', description: 'İhtiyaç sahiplerine destek olan, yardım kampanyaları düzenleyen komisyon.' },
    { name: 'Halkla İlişkiler Komisyonu', slug: 'halkla-iliskiler', description: 'Federasyonun tanıtımı ve iletişim faaliyetlerini yürüten komisyon.' },
    { name: 'Organizasyon Komisyonu', slug: 'organizasyon', description: 'Etkinlik ve buluşmaların planlanması ve yürütülmesinden sorumlu komisyon.' },
  ];

  for (let i = 0; i < commissions.length; i++) {
    const c = commissions[i];
    const existing = await prisma.commission.findFirst({ where: { slug: c.slug } });
    if (!existing) {
      await prisma.commission.create({
        data: { ...c, sortOrder: i + 1, isActive: true },
      });
    }
  }

  // Pages
  const pages = [
    { title: 'Hakkımızda', slug: 'hakkimizda', content: '<h2>Dernek Tanıtımı</h2><p>İstanbul Tokatlılar Dernekler Federasyonu (İSTOKDEF), Tokat ili ve ilçelerinden İstanbul\'a göç etmiş hemşehrilerimizin bir araya gelerek oluşturdukları güçlü bir sivil toplum kuruluşudur.</p>', metaTitle: 'Hakkımızda | İSTOKDEF', metaDescription: 'İSTOKDEF hakkında bilgi, amaç, vizyon, misyon.', status: 'published' },
  ];

  for (const p of pages) {
    const existing = await prisma.page.findFirst({ where: { slug: p.slug } });
    if (!existing) await prisma.page.create({ data: p });
  }

  // Photo Albums
  const albums = [
    { title: 'Tokat Buluşması 2025', slug: 'tokat-bulusmasi-2025', description: '2025 yılı Tokat buluşmasından kareler.' },
    { title: 'Geleneksel Kahvaltı 2025', slug: 'kahvalti-2025', description: '2025 geleneksel kahvaltı etkinliğinden fotoğraflar.' },
    { title: 'Gençlik Kampı 2025', slug: 'genclik-kampi-2025', description: '2025 gençlik kampından anlar.' },
  ];

  for (let i = 0; i < albums.length; i++) {
    const a = albums[i];
    const existing = await prisma.photoAlbum.findFirst({ where: { slug: a.slug } });
    if (!existing) {
      await prisma.photoAlbum.create({
        data: { ...a, sortOrder: i + 1, isPublished: true },
      });
    }
  }

  console.log('✅ Database seeded successfully!');
  console.log('📧 Admin: admin@istokdef.org / admin123');
  console.log('📧 Editor: editor@istokdef.org / editor123');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
