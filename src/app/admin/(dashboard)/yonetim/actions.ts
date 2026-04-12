'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { uploadFile } from '@/lib/upload';

export async function deleteBoardMember(id: number) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  await prisma.boardMember.delete({
    where: { id },
  });

  revalidatePath('/admin/yonetim');
  revalidatePath('/yonetim-kurulu');
}

export async function createBoardMember(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const fullName = formData.get('fullName') as string;
  const title = formData.get('title') as string;
  const bio = formData.get('bio') as string;
  const sortOrder = parseInt(formData.get('sortOrder') as string) || 99;
  
  const photoFile = formData.get('photo') as File;
  let photo = '';
  if (photoFile && photoFile.size > 0) {
    photo = await uploadFile(photoFile, 'yonetim');
  }
  
  await prisma.boardMember.create({
    data: {
      fullName,
      title,
      bio,
      sortOrder,
      photo,
    },
  });

  revalidatePath('/admin/yonetim');
  revalidatePath('/yonetim-kurulu');
  redirect('/admin/yonetim');
}

export async function updateBoardMember(id: number, formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const fullName = formData.get('fullName') as string;
  const title = formData.get('title') as string;
  const bio = formData.get('bio') as string;
  const sortOrder = parseInt(formData.get('sortOrder') as string) || 99;

  const photoFile = formData.get('photo') as File;
  const data: any = {
    fullName,
    title,
    bio,
    sortOrder,
  };

  if (photoFile && photoFile.size > 0) {
    data.photo = await uploadFile(photoFile, 'yonetim');
  }

  await prisma.boardMember.update({
    where: { id },
    data,
  });

  revalidatePath('/admin/yonetim');
  revalidatePath('/yonetim-kurulu');
  redirect('/admin/yonetim');
}
