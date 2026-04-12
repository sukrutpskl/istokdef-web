'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { uploadFile } from '@/lib/upload';


function getEmbedUrl(url: string) {
  if (!url) return '';
  // Check if it's already an embed URL
  if (url.includes('embed')) return url;
  
  // YouTube watch?v= or youtu.be/ logic
  const ytMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&?/\s]+)/);
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}`;
  
  return url;
}

export async function createVideo(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const title = (formData.get('title') as string) || 'İsimsiz Video';
  const description = (formData.get('description') as string) || '';
  const category = (formData.get('category') as string) || '';
  
  let videoUrl = formData.get('videoUrl') as string;
  const videoFile = formData.get('videoFile') as File;

  // Bilgisayardan yükleme yapılmışsa onu kullan
  if (videoFile && videoFile.size > 0) {
    videoUrl = await uploadFile(videoFile, 'videolar');
  } else {
    // YouTube linkini embed formatına çevir
    videoUrl = getEmbedUrl(videoUrl);
  }

  const slug = (formData.get('slug') as string) || title.toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

  const eventId = formData.get('eventId') ? parseInt(formData.get('eventId') as string) : null;

  await prisma.video.create({
    data: { 
      title, 
      videoUrl, 
      slug, 
      description, 
      category, 
      isPublished: true,
      sortOrder: Math.floor(Date.now() / 1000),
      eventId: eventId
    },
  });

  revalidatePath('/admin/videolar');
  revalidatePath('/videolar');
  if (eventId) {
    revalidatePath(`/admin/etkinlikler/${eventId}`);
    redirect(`/admin/etkinlikler/${eventId}`);
  } else {
    redirect('/admin/videolar');
  }
}


export async function updateVideo(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const title = (formData.get('title') as string) || 'İsimsiz Video';
  const description = (formData.get('description') as string) || '';
  const category = (formData.get('category') as string) || '';
  const isPublished = formData.get('isPublished') === 'on';
  const sortOrder = parseInt(formData.get('sortOrder') as string) || 0;
  
  const existing = await prisma.video.findUnique({ where: { id } });
  if (!existing) throw new Error('Video not found');

  let videoUrl = (formData.get('videoUrl') as string) || existing.videoUrl;
  const videoFile = formData.get('videoFile') as File;

  if (videoFile && videoFile.size > 0) {
    videoUrl = await uploadFile(videoFile, 'videolar');
  } else if (videoUrl && videoUrl !== existing.videoUrl) {
    videoUrl = getEmbedUrl(videoUrl);
  }


  const slug = (formData.get('slug') as string) || title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  await prisma.video.update({
    where: { id },
    data: { title, videoUrl, slug, description, category, isPublished, sortOrder },
  });

  revalidatePath('/admin/videolar');
  revalidatePath('/videolar');
  redirect('/admin/videolar');
}

export async function deleteVideo(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.video.delete({ where: { id } });

  revalidatePath('/admin/videolar');
  revalidatePath('/videolar');
}

export async function bulkDeleteVideos(ids: number[]) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.video.deleteMany({
    where: { id: { in: ids } }
  });

  revalidatePath('/admin/videolar');
  revalidatePath('/videolar');
}

export async function updateVideosOrder(videoOrders: { id: number, sortOrder: number }[]) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.$transaction(
    videoOrders.map(v => prisma.video.update({
      where: { id: v.id },
      data: { sortOrder: v.sortOrder }
    }))
  );

  revalidatePath('/admin/videolar');
  revalidatePath('/videolar');
}

