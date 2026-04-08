import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Board Members...');

  // Existing check - optional
  await prisma.boardMember.deleteMany({});

  const members = [
    {
      fullName: 'Mehmet Tokatlı',
      title: 'Yönetim Kurulu Başkanı',
      photo: '/uploads/yonetim/baskan.png',
      bio: '1975 yılında Tokat merkezde doğdu. İlköğrenimini Tokat’ta tamamladıktan sonra İstanbul Teknik Üniversitesi İşletme Fakültesi’nden mezun oldu. 20 yılı aşkın süredir tekstil sektöründe faaliyet gösteren aile şirketinin yöneticiliğini yapmaktadır. Evli ve üç çocuk babası olan Tokatlı, federasyonumuzun kuruluşundan bu yana Tokatlı hemşehrilerimizin birliği ve İstanbul’daki temsiliyetimiz için aktif görev almaktadır.',
      memberType: 'president',
      sortOrder: 1
    },
    {
      fullName: 'Ahmet Yılmaz',
      title: 'Başkan Yardımcısı',
      photo: '/uploads/yonetim/baskan_yrd.png',
      bio: '1982 yılında Tokat’ın Reşadiye ilçesinde dünyaya geldi. İstanbul Üniversitesi Hukuk Fakültesi’ni bitirdikten sonra kendi danışmanlık firmasını kurdu. Kamu yönetimi ve sivil toplum kuruluşları alanında uzmanlaşmış olan Yılmaz, özellikle gençlerimize yönelik eğitim bursları ve kariyer danışmanlığı projelerini federasyon bünyesinde koordine etmektedir.',
      memberType: 'vice_president',
      sortOrder: 2
    },
    {
      fullName: 'Ayşe Kaya',
      title: 'Genel Sekreter',
      photo: '/uploads/yonetim/uye1.png',
      bio: '1988 yılında Zile ilçesinde doğan Ayşe Kaya, Marmara Üniversitesi İletişim Fakültesi mezunudur. Kurumsal iletişim ve organizasyon yönetimi alanında 10 yıllık deneyime sahiptir. Federasyonumuzun dijital dönüşüm süreçlerini ve kültürel etkinlik takvimini yönetmekte, kadın kollarımızın projelerine stratejik destek vermektedir.',
      memberType: 'member',
      sortOrder: 3
    },
    {
      fullName: 'Mustafa Demir',
      title: 'Sayman',
      photo: '/uploads/yonetim/uye2.png',
      bio: '1970 Erbaa doğumlu olan Mustafa Demir, Yıldız Teknik Üniversitesi İktisat bölümünden mezun olduktan sonra uzun yıllar bankacılık sektöründe üst düzey yöneticilik yapmıştır. Finansal planlama ve bütçe yönetimi konusundaki tecrübesiyle federasyonumuzun mali yapısının şeffaf ve sürdürülebilir bir temele oturtulmasını sağlamaktadır.',
      memberType: 'member',
      sortOrder: 4
    }
  ];


  for (const member of members) {
    await prisma.boardMember.create({ data: member });
  }

  console.log('Seed completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
