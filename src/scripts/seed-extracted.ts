import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';

const prisma = new PrismaClient();

async function main() {
  const dataPath = path.join(process.cwd(), 'extracted_data.json');
  if (!fs.existsSync(dataPath)) {
    console.error('extracted_data.json not found. Run extraction script first.');
    return;
  }

  const data = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

  console.log('Fetching Admin user...');
  const admin = await prisma.user.findUnique({
    where: { email: 'admin@istokdef.org' },
  });

  if (!admin) {
    throw new Error('Admin user not found. Run prisma/seed.ts first.');
  }

  console.log('Seeding Board Members...');
  for (const member of data.boardMembers) {
    const existing = await prisma.boardMember.findFirst({
      where: { fullName: member.fullName },
    });

    if (existing) {
      await prisma.boardMember.update({
        where: { id: existing.id },
        data: { ...member, isActive: true },
      });
    } else {
      await prisma.boardMember.create({
        data: { ...member, isActive: true, sortOrder: 99 },
      });
    }
  }

  console.log('Seeding Districts...');
  for (const district of data.districts) {
    await prisma.district.upsert({
      where: { slug: district.slug },
      update: { name: district.name },
      create: { ...district, isActive: true },
    });
  }

  console.log('Seeding Announcements...');
  for (const news of data.announcements) {
    const slug = news.url.split('/').filter(Boolean).pop() || `news-${Math.random()}`;
    await prisma.announcement.upsert({
      where: { slug },
      update: {
        title: news.title,
        content: news.content,
        status: 'published',
      },
      create: {
        title: news.title,
        content: news.content,
        slug,
        status: 'published',
        publishDate: new Date(),
        authorId: admin.id,
      }
    });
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
