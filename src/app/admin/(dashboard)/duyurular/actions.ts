'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { uploadFile } from '@/lib/upload';

export async function deleteAnnouncement(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.announcement.delete({
    where: { id },
  });

  revalidatePath('/admin/duyurular');
}

export async function createAnnouncement(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const title = (formData.get('title') as string) || 'Yeni Duyuru';
  const slug = (formData.get('slug') as string) || title.toLowerCase()
    .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
    
  const summary = (formData.get('summary') as string) || '';
  const content = (formData.get('content') as string) || '';
  const status = (formData.get('status') as string) || 'published';
  const isFeatured = formData.get('isFeatured') === 'on';
  const publishDate = formData.get('publishDate') as string;

  const coverImageFile = formData.get('coverImage') as File;
  let coverImage = '';
  if (coverImageFile && coverImageFile.size > 0) {
    coverImage = await uploadFile(coverImageFile, 'duyurular');
  }

  // Ensure authorId is a valid number
  let authorId = parseInt(session.user.id as string);
  if (isNaN(authorId)) authorId = 1;

  await prisma.announcement.create({
    data: {
      title,
      slug: slug || `duyuru-${Date.now()}`,
      summary,
      content,
      status,
      isFeatured,
      publishDate: publishDate ? new Date(publishDate) : new Date(),
      authorId,
      coverImage,
    },
  });

  revalidatePath('/admin/duyurular');
  revalidatePath('/duyurular');
  redirect('/admin/duyurular');
}


export async function updateAnnouncement(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const title = formData.get('title') as string;
  const slug = formData.get('slug') as string;
  const summary = formData.get('summary') as string;
  const content = formData.get('content') as string;
  const status = formData.get('status') as string;
  const isFeatured = formData.get('isFeatured') === 'on';
  const publishDate = formData.get('publishDate') as string;

  const coverImageFile = formData.get('coverImage') as File;
  const data: any = {
    title,
    slug,
    summary,
    content,
    status,
    isFeatured,
    publishDate: publishDate ? new Date(publishDate) : new Date(),
  };

  if (coverImageFile && coverImageFile.size > 0) {
    data.coverImage = await uploadFile(coverImageFile, 'duyurular');
  }

  await prisma.announcement.update({
    where: { id },
    data,
  });

  revalidatePath('/admin/duyurular');
  revalidatePath('/duyurular');
  redirect('/admin/duyurular');
}
