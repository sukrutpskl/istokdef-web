'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { uploadFile } from '@/lib/upload';

export async function deleteEvent(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.event.delete({
    where: { id },
  });

  revalidatePath('/admin/etkinlikler');
}

export async function createEvent(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const title = (formData.get('title') as string) || 'Yeni Etkinlik';
  const slug = (formData.get('slug') as string) || title.toLowerCase()
    .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
    
  const description = (formData.get('description') as string) || '';
  const eventDate = formData.get('eventDate') as string;
  const eventTime = (formData.get('eventTime') as string) || '';
  const location = (formData.get('location') as string) || '';
  const status = (formData.get('status') as string) || 'upcoming';
  const isFeatured = formData.get('isFeatured') === 'on';

  const coverImageFile = formData.get('coverImage') as File;
  let coverImage = '';
  if (coverImageFile && coverImageFile.size > 0) {
    coverImage = await uploadFile(coverImageFile, 'etkinlikler');
  }

  // Ensure authorId is a valid number
  let authorId = parseInt(session.user.id as string);
  if (isNaN(authorId)) authorId = 1;

  await prisma.event.create({
    data: {
      title,
      slug: slug || `etkinlik-${Date.now()}`,
      description,
      eventDate: eventDate ? new Date(eventDate) : new Date(),
      eventTime,
      location,
      status,
      isFeatured,
      authorId,
      coverImage,
    },
  });

  revalidatePath('/admin/etkinlikler');
  revalidatePath('/etkinlikler');
  redirect('/admin/etkinlikler');
}


export async function updateEvent(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const title = formData.get('title') as string;
  const slug = formData.get('slug') as string;
  const description = formData.get('description') as string;
  const eventDate = formData.get('eventDate') as string;
  const eventTime = formData.get('eventTime') as string;
  const location = formData.get('location') as string;
  const status = formData.get('status') as string;
  const isFeatured = formData.get('isFeatured') === 'on';

  const coverImageFile = formData.get('coverImage') as File;
  const data: any = {
    title,
    slug,
    description,
    eventDate: new Date(eventDate),
    eventTime,
    location,
    status,
    isFeatured,
  };

  if (coverImageFile && coverImageFile.size > 0) {
    data.coverImage = await uploadFile(coverImageFile, 'etkinlikler');
  }

  await prisma.event.update({
    where: { id },
    data,
  });

  revalidatePath('/admin/etkinlikler');
  revalidatePath('/etkinlikler');
  redirect('/admin/etkinlikler');
}
