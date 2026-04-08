'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';

export async function toggleMessageRead(id: number, isRead: boolean) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.contactMessage.update({
    where: { id },
    data: { isRead }
  });

  revalidatePath('/admin/mesajlar');
}

export async function deleteMessage(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.contactMessage.delete({ where: { id } });

  revalidatePath('/admin/mesajlar');
}
