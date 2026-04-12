import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function update() {
  console.log('Updating BoardMember photos to .webp...');
  const members = await prisma.boardMember.findMany();
  
  for (const member of members) {
    if (member.photo.endsWith('.png')) {
      await prisma.boardMember.update({
        where: { id: member.id },
        data: { photo: member.photo.replace('.png', '.webp') }
      });
    }
  }
  console.log('Update complete!');
}

update().catch(console.error).finally(() => prisma.$disconnect());
