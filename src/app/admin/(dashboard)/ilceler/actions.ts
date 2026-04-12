'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { uploadFile } from '@/lib/upload';

export async function deleteDistrict(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');
  await prisma.district.delete({ where: { id } });
  revalidatePath('/admin/ilceler');
  revalidatePath('/ilceler');
}

export async function createDistrict(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const name = formData.get('name') as string;
  const slug = formData.get('slug') as string || name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const description = formData.get('description') as string;
  const representative = formData.get('representative') as string;
  const sortOrder = parseInt(formData.get('sortOrder') as string) || 0;

  const imageFile = formData.get('image') as File;
  let image = '';
  if (imageFile && imageFile.size > 0) {
    image = await uploadFile(imageFile, 'ilceler');
  }

  await prisma.district.create({
    data: { name, slug, description, image, representative, sortOrder, isActive: true },
  });

  revalidatePath('/admin/ilceler');
  revalidatePath('/ilceler');
  redirect('/admin/ilceler');
}

export async function updateDistrict(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const name = formData.get('name') as string;
  const slug = formData.get('slug') as string;
  const description = formData.get('description') as string;
  const representative = formData.get('representative') as string;
  const sortOrder = parseInt(formData.get('sortOrder') as string) || 0;

  const imageFile = formData.get('image') as File;
  const data: any = { name, slug, description, representative, sortOrder };

  if (imageFile && imageFile.size > 0) {
    data.image = await uploadFile(imageFile, 'ilceler');
  }

  await prisma.district.update({
    where: { id },
    data,
  });

  revalidatePath('/admin/ilceler');
  revalidatePath('/ilceler');
  redirect('/admin/ilceler');
}
