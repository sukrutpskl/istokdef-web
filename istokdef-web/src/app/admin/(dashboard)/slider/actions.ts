'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { uploadFile } from '@/lib/upload';

export async function createSlide(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const title = formData.get('title') as string;
  const subtitle = formData.get('subtitle') as string;
  const buttonText = formData.get('buttonText') as string;
  const buttonUrl = formData.get('buttonUrl') as string;
  const sortOrder = parseInt(formData.get('sortOrder') as string) || 0;
  const imageFile = formData.get('image') as File;

  let imagePath = '';
  if (imageFile && imageFile.size > 0) {
    imagePath = await uploadFile(imageFile);
  }

  await prisma.heroSlide.create({
    data: {
      title,
      subtitle,
      buttonText,
      buttonUrl,
      sortOrder,
      image: imagePath,
      isActive: true
    }
  });

  revalidatePath('/admin/slider');
  revalidatePath('/');
  redirect('/admin/slider');
}

export async function updateSlide(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const title = formData.get('title') as string;
  const subtitle = formData.get('subtitle') as string;
  const buttonText = formData.get('buttonText') as string;
  const buttonUrl = formData.get('buttonUrl') as string;
  const sortOrder = parseInt(formData.get('sortOrder') as string) || 0;
  const isActive = formData.get('isActive') === 'on';
  const imageFile = formData.get('image') as File;

  const current = await prisma.heroSlide.findUnique({ where: { id } });
  let imagePath = current?.image || '';

  if (imageFile && imageFile.size > 0) {
    imagePath = await uploadFile(imageFile);
  }

  await prisma.heroSlide.update({
    where: { id },
    data: {
      title,
      subtitle,
      buttonText,
      buttonUrl,
      sortOrder,
      isActive,
      image: imagePath
    }
  });

  revalidatePath('/admin/slider');
  revalidatePath('/');
  redirect('/admin/slider');
}

export async function deleteSlide(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.heroSlide.delete({ where: { id } });

  revalidatePath('/admin/slider');
  revalidatePath('/');
}

export async function toggleSlideStatus(id: number, currentStatus: boolean) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.heroSlide.update({
    where: { id },
    data: { isActive: !currentStatus }
  });

  revalidatePath('/admin/slider');
  revalidatePath('/');
}
