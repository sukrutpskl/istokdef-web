import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🚀 Starting District Enrichment...');

  // 1. Remove non-Tokat districts (İstanbul)
  const deleted = await prisma.district.deleteMany({
    where: {
      OR: [
        { name: 'İstanbul' },
        { slug: 'istanbul' }
      ]
    }
  });
  console.log(`🗑️ Removed ${deleted.count} non-Tokat districts.`);

  // 2. District Data
  const districts = [
    {
      name: 'Merkez',
      slug: 'merkez',
      description: 'Tokat ilinin kalbi olan Merkez ilçesi, 900 yıllık tarihi eserleri, Mevlevihanesi, Taşhanı ve meşhur saat kulesi ile bir açık hava müzesi niteliğindedir.',
      image: '/uploads/ilceler/merkez.png',
      sortOrder: 1
    },
    {
      name: 'Almus',
      slug: 'almus',
      description: 'Zümrüt yeşili ormanları ve devasa baraj gölüyle Tokat\'ın saklı cenneti olan Almus, doğa sporları ve balıkçılık için eşsiz bir bölgedir.',
      image: '/uploads/ilceler/almus.png',
      sortOrder: 2
    },
    {
      name: 'Artova',
      slug: 'artova',
      description: 'Verimli düzlükleri ve tarım potansiyeliyle bilinen Artova, Tokat\'ın tahıl ambarı olarak nitelendirilen önemli ilçelerinden biridir.',
      image: '/uploads/ilceler/artova.png',
      sortOrder: 3
    },
    {
      name: 'Başçiftlik',
      slug: 'basciftlik',
      description: 'Yüksek yaylaları, kayak merkezi potansiyeli ve tertemiz havasıyla bilinen Başçiftlik, geleneksel yayla kültürünün hala canlı olduğu bir yerdir.',
      image: '/uploads/ilceler/basciftlik.png',
      sortOrder: 4
    },
    {
      name: 'Erbaa',
      slug: 'erbaa',
      description: 'Meşhur asma yaprağı (bağ yaprağı), sanayisi ve modern şehirleşmesiyle Tokat\'ın en dinamik ve nüfus olarak en büyük ilçelerinden biridir.',
      image: '/uploads/ilceler/erbaa.png',
      sortOrder: 5
    },
    {
      name: 'Niksar',
      slug: 'niksar',
      description: 'Danişmendliler Devleti\'ne başkentlik yapmış olan Niksar, kalesi, Çamiçi yaylası ve meşhur cevizleriyle tarih ve doğanın iç içe olduğu bir merkezdir.',
      image: '/uploads/ilceler/niksar.png',
      sortOrder: 6
    },
    {
      name: 'Pazar',
      slug: 'pazar',
      description: 'Dünya harikası Ballıca Mağarası ve Selçuklu mirası Mahperi Hatun Kervansarayı ile turizmin önemli duraklarından biridir.',
      image: '/uploads/ilceler/pazar.png',
      sortOrder: 7
    },
    {
      name: 'Reşadiye',
      slug: 'resadiye',
      description: 'Zinav Gölü Tabiat Parkı ve şifalı termal sularıyla öne çıkan Reşadiye, huzur arayanların ve doğa tutkunlarının vazgeçilmezidir.',
      image: '/uploads/ilceler/resadiye.png',
      sortOrder: 8
    },
    {
      name: 'Sulusaray',
      slug: 'sulusaray',
      description: 'Antik Sebastapolis kenti kalıntıları üzerine kurulu olan ilçe, Roma ve Bizans dönemine ait tarihi izleri ve termal kaynaklarıyla ünlüdür.',
      image: '/uploads/ilceler/sulusaray.png',
      sortOrder: 9
    },
    {
      name: 'Turhal',
      slug: 'turhal',
      description: 'Kalesi, Yeşilırmak kıyısındaki yerleşimi ve köklü sanayi kültürüyle bilinen Turhal, bölgenin önemli ekonomi ve ticaret merkezlerinden biridir.',
      image: '/uploads/ilceler/turhal.png',
      sortOrder: 10
    },
    {
      name: 'Yeşilyurt',
      slug: 'yesilyurt',
      description: 'Adından da anlaşılacağı gibi bereketli ovaları ve yeşil doğasıyla dikkat çeken Yeşilyurt, sakin ve huzurlu bir Karadeniz-Anadolu geçiş kasabasıdır.',
      image: '/uploads/ilceler/yesilyurt.png',
      sortOrder: 11
    },
    {
      name: 'Zile',
      slug: 'zile',
      description: 'Jül Sezar\'ın "Veni, Vidi, Vici" dediği kalesi, tarihi evleri ve asırlık panayırı ile meşhur olan Zile, derin bir tarihi mirasa sahiptir.',
      image: '/uploads/galeri/castle.png', // Using the generic castle view as Zile image was not generated due to quota
      sortOrder: 12
    }
  ];

  for (const d of districts) {
    await prisma.district.upsert({
      where: { slug: d.slug },
      update: d,
      create: d
    });
  }

  console.log('✅ District Enrichment completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
