import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Enriching database with realistic content...');

  const admin = await prisma.user.findUnique({
    where: { email: 'admin@istokdef.org' },
  });

  if (!admin) {
    throw new Error('Admin user not found. Run prisma/seed.ts first.');
  }

  // --- Events ---
  console.log('Seeding Enriched Events...');
  const events = [
    {
      title: 'İSTOKDEF Geleneksel Tokat Kebabı Festivali',
      slug: 'tokat-kebabi-festivali-2026',
      description: 'İstanbul\'daki tüm hemşehrilerimizi bir araya getiren, meşhur Tokat kebabının eşsiz lezzetiyle buluştuğumuz geleneksel festivalimiz. Yöresel sanatçılarımız ve zengin ikramlarımızla unutulmaz bir gün geçireceğiz.',
      coverImage: '/uploads/etkinlikler/kebab-fest.png',
      eventDate: new Date('2026-06-15T12:00:00'),
      eventTime: '12:00 - 18:00',
      location: 'İstanbul, Kağıthane Mesire Alanı',
      status: 'upcoming',
      isFeatured: true,
      authorId: admin.id
    },
    {
      title: 'Tokat Yöresi Kültür ve Folklor Akşamı',
      slug: 'tokat-folklor-aksami',
      description: 'Tokat\'ın zengin folklor kültürünü, Ellik oyunundan geleneksel türkülerimize kadar geniş bir yelpazede sergileyeceğimiz akşamımıza tüm kültür dostları davetlidir.',
      coverImage: '/uploads/etkinlikler/folklore-night.png',
      eventDate: new Date('2026-05-30T19:30:00'),
      eventTime: '19:30',
      location: 'İstanbul, Beşiktaş Akatlar Kültür Merkezi',
      status: 'upcoming',
      isFeatured: true,
      authorId: admin.id
    },
    {
      title: 'Genç İSTOKDEF Kariyer ve Girişimcilik Zirvesi',
      slug: 'genclik-kariyer-zirvesi',
      description: 'Üniversite öğrencisi ve mezun hemşehrilerimizi sektörün lider isimleriyle buluşturduğumuz kariyer zirvemizde, girişimcilik ve kişisel gelişim üzerine oturumlar gerçekleştirilecektir.',
      coverImage: '/uploads/etkinlikler/career-summit.png',
      eventDate: new Date('2026-07-20T10:00:00'),
      eventTime: '10:00',
      location: 'İstanbul, Yıldız Teknik Üniversitesi Oditoryumu',
      status: 'upcoming',
      isFeatured: false,
      authorId: admin.id
    }
  ];

  for (const e of events) {
    await prisma.event.upsert({
      where: { slug: e.slug },
      update: e,
      create: e
    });
  }

  // --- Photo Albums ---
  console.log('Seeding Enriched Photo Albums...');
  const natureAlbum = await prisma.photoAlbum.upsert({
    where: { slug: 'tokat-doga-guzellikleri' },
    update: {
      title: 'Tokat\'ın Doğa Güzellikleri',
      description: 'Ballıca Mağarası, Kaz Gölü ve Tokat yaylalarından büyüleyici kareler.',
      coverImage: '/uploads/galeri/ballica.png',
      category: 'Doğa'
    },
    create: {
      title: 'Tokat\'ın Doğa Güzellikleri',
      slug: 'tokat-doga-guzellikleri',
      description: 'Ballıca Mağarası, Kaz Gölü ve Tokat yaylalarından büyüleyici kareler.',
      coverImage: '/uploads/galeri/ballica.png',
      category: 'Doğa',
      isPublished: true
    }
  });

  const historyAlbum = await prisma.photoAlbum.upsert({
    where: { slug: 'tarihi-tokat-manzaralari' },
    update: {
      title: 'Tarihi Tokat ve Şehir Manzaraları',
      description: 'Tokat Kalesi, Yeşilırmak ve tarihi konakların gece-gündüz görünümleri.',
      coverImage: '/uploads/galeri/yesilirmak.png',
      category: 'Şehir'
    },
    create: {
      title: 'Tarihi Tokat ve Şehir Manzaraları',
      slug: 'tarihi-tokat-manzaralari',
      description: 'Tokat Kalesi, Yeşilırmak ve tarihi konakların gece-gündüz görünümleri.',
      coverImage: '/uploads/galeri/yesilirmak.png',
      category: 'Şehir',
      isPublished: true
    }
  });

  // --- Photos ---
  console.log('Seeding Photos...');
  const photos = [
    { albumId: natureAlbum.id, filePath: '/uploads/galeri/ballica.png', caption: 'Ballıca Mağarası\'nın Büyüleyici Atmosferi', sortOrder: 1 },
    { albumId: historyAlbum.id, filePath: '/uploads/galeri/yesilirmak.png', caption: 'Gece vaktinde Yeşilırmak ve Tarihi Konaklar', sortOrder: 1 },
    { albumId: historyAlbum.id, filePath: '/uploads/galeri/castle.png', caption: 'Tokat Kalesi\'nden Panoramik Görünüm', sortOrder: 2 },
  ];

  for (const p of photos) {
    const existing = await prisma.photo.findFirst({
      where: { albumId: p.albumId, filePath: p.filePath }
    });
    if (!existing) {
      await prisma.photo.create({ data: p });
    } else {
      await prisma.photo.update({
        where: { id: existing.id },
        data: p
      });
    }
  }

  // --- Videos ---
  console.log('Seeding Enriched Videos...');
  const videos = [
    {
      title: 'İSTOKDEF Tanıtım Filmi 2026',
      slug: 'istokdef-tanitim-filmi',
      description: 'Federasyonumuzun faaliyetlerini ve vizyonunu anlatan 2026 tanıtım filmi.',
      coverImage: '/uploads/galeri/yesilirmak.png', // Temporary thumb
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
      category: 'Kurumsal',
      isPublished: true,
      sortOrder: 1
    },
    {
      title: 'Tokat Kebabı Nasıl Yapılır? - Lezzet Yolculuğu',
      slug: 'tokat-kebabi-belgeseli',
      description: 'Tokat kebabının tarladan sofraya uzanan hikayesi ve yapım aşamaları.',
      coverImage: '/uploads/etkinlikler/kebab-fest.png', // Temporary thumb
      videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', // Placeholder
      category: 'Kültür',
      isPublished: true,
      sortOrder: 2
    }
  ];

  for (const v of videos) {
    await prisma.video.upsert({
      where: { slug: v.slug },
      update: v,
      create: v
    });
  }

  console.log('✅ Enrichment Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
