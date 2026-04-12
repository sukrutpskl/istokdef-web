import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🧹 Cleaning up placeholder data...');

  // Delete events with "deneme" or "asdas" in title
  await prisma.event.deleteMany({
    where: {
      OR: [
        { title: { contains: 'deneme' } },
        { title: { contains: 'asdas' } },
        { title: { contains: 'dsgsgs' } }
      ]
    }
  });

  // Delete photo albums with placeholder titles
  await prisma.photoAlbum.deleteMany({
    where: {
      OR: [
        { title: { contains: 'sdada' } },
        { title: { contains: 'deneme' } },
        { title: { contains: 'asdas' } },
        { title: { contains: '2026 iftar' } } // Removing iftar if it has no images/bad title
      ]
    }
  });

  console.log('✅ Cleanup completed!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
