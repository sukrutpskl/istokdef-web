'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { uploadFile } from '@/lib/upload';

export async function deleteCommission(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');
  await prisma.commission.delete({ where: { id } });
  revalidatePath('/admin/komisyonlar');
  revalidatePath('/komisyonlar');
}

export async function createCommission(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const name = formData.get('name') as string;
  const slug = formData.get('slug') as string || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const description = formData.get('description') as string;
  const sortOrder = parseInt(formData.get('sortOrder') as string) || 0;

  const imageFile = formData.get('image') as File;
  let image = '';
  if (imageFile && imageFile.size > 0) {
    image = await uploadFile(imageFile, 'komisyonlar');
  }

  await prisma.commission.create({
    data: { name, slug, description, image, sortOrder, isActive: true },
  });

  revalidatePath('/admin/komisyonlar');
  revalidatePath('/komisyonlar');
  redirect('/admin/komisyonlar');
}

export async function updateCommission(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const name = formData.get('name') as string;
  const slug = formData.get('slug') as string;
  const description = formData.get('description') as string;
  const sortOrder = parseInt(formData.get('sortOrder') as string) || 0;

  const imageFile = formData.get('image') as File;
  const data: any = { name, slug, description, sortOrder };

  if (imageFile && imageFile.size > 0) {
    data.image = await uploadFile(imageFile, 'komisyonlar');
  }

  await prisma.commission.update({
    where: { id },
    data,
  });

  revalidatePath('/admin/komisyonlar');
  revalidatePath('/komisyonlar');
  redirect('/admin/komisyonlar');
}
