'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { uploadFile } from '@/lib/upload';

// ALBÜM İŞLEMLERİ

export async function createAlbum(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const title = formData.get('title') as string;
  const slug = formData.get('slug') as string || title.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const description = formData.get('description') as string;
  const category = formData.get('category') as string;
  const sortOrder = parseInt(formData.get('sortOrder') as string) || 0;
  
  const coverFile = formData.get('coverImage') as File;
  let coverImageUrl = '';
  
  if (coverFile && coverFile.size > 0) {
    coverImageUrl = await uploadFile(coverFile, 'galeri/kapaklar');
  }

  const eventId = formData.get('eventId') ? parseInt(formData.get('eventId') as string) : null;

  const album = await prisma.photoAlbum.create({
    data: { 
      title, 
      slug, 
      description, 
      category, 
      sortOrder, 
      coverImage: coverImageUrl,
      isPublished: true,
      eventId: eventId
    },
  });

  revalidatePath('/admin/galeri');
  revalidatePath('/galeri');
  if (eventId) {
    revalidatePath(`/admin/etkinlikler/${eventId}`);
    redirect(`/admin/galeri/${album.id}?eventId=${eventId}`);
  } else {
    redirect(`/admin/galeri/${album.id}`);
  }
}


export async function updateAlbum(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const title = (formData.get('title') as string) || 'İsimsiz Albüm';
  const slug = (formData.get('slug') as string) || title.toLowerCase()
    .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
    
  const description = (formData.get('description') as string) || '';
  const category = (formData.get('category') as string) || '';
  const sortOrder = parseInt(formData.get('sortOrder') as string) || 0;
  const isPublished = formData.get('isPublished') === 'on';

  const coverFile = formData.get('coverImage') as File;
  const data: any = { title, slug, description, category, sortOrder, isPublished };

  if (coverFile && coverFile.size > 0) {
    data.coverImage = await uploadFile(coverFile, 'galeri/kapaklar');
  }

  await prisma.photoAlbum.update({
    where: { id },
    data,
  });


  revalidatePath('/admin/galeri');
  revalidatePath(`/admin/galeri/${id}`);
  revalidatePath('/galeri');
}

export async function deleteAlbum(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  // Not: Cascade delete schema'da tanımlı olduğu için fotoğraflar otomatik silinecek
  // Ancak fiziksel dosyaları (public/uploads) silmek için ek mantık gerekebilir.
  // Şimdilik sadece DB'den siliyoruz.
  await prisma.photoAlbum.delete({ where: { id } });

  revalidatePath('/admin/galeri');
  revalidatePath('/galeri');
}

// FOTOĞRAF İŞLEMLERİ

export async function uploadPhotos(albumId: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const files = formData.getAll('photos') as File[];
  
  for (const file of files) {
    if (file.size > 0) {
      const filePath = await uploadFile(file, `galeri/album-${albumId}`);
      await prisma.photo.create({
        data: {
          albumId,
          filePath,
          caption: file.name,
          sortOrder: Math.floor(Date.now() / 1000)
        }

      });
    }
  }

  revalidatePath(`/admin/galeri/${albumId}`);
  revalidatePath('/galeri');
}

export async function deletePhoto(photoId: number, albumId: number) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.photo.delete({ where: { id: photoId } });

  revalidatePath(`/admin/galeri/${albumId}`);
  revalidatePath('/galeri');
}

export async function bulkDeletePhotos(albumId: number, photoIds: number[]) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.photo.deleteMany({
    where: {
      id: { in: photoIds },
      albumId: albumId
    }
  });

  revalidatePath(`/admin/galeri/${albumId}`);
  revalidatePath('/galeri');
}

export async function updatePhotosOrder(albumId: number, photoOrders: { id: number, sortOrder: number }[]) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  // Transaction for batch update
  await prisma.$transaction(
    photoOrders.map(p => prisma.photo.update({
      where: { id: p.id },
      data: { sortOrder: p.sortOrder }
    }))
  );

  revalidatePath(`/admin/galeri/${albumId}`);
  revalidatePath('/galeri');
}

