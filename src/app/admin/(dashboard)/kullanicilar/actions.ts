'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';

export async function createUser(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const roleId = parseInt(formData.get('roleId') as string);
  const isActive = formData.get('isActive') === 'on';

  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      roleId,
      isActive
    }
  });

  revalidatePath('/admin/kullanicilar');
  redirect('/admin/kullanicilar');
}

export async function updateUser(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const roleId = parseInt(formData.get('roleId') as string);
  const isActive = formData.get('isActive') === 'on';

  const data: any = {
    name,
    email,
    roleId,
    isActive
  };

  if (password) {
    data.passwordHash = await bcrypt.hash(password, 10);
  }

  await prisma.user.update({
    where: { id },
    data
  });

  revalidatePath('/admin/kullanicilar');
  redirect('/admin/kullanicilar');
}

export async function deleteUser(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  // Kendini silmeyi engelle
  if (parseInt(session.user.id!) === id) {
    throw new Error('Kendi kullanıcınızı silemezsiniz.');
  }

  await prisma.user.delete({ where: { id } });

  revalidatePath('/admin/kullanicilar');
}
