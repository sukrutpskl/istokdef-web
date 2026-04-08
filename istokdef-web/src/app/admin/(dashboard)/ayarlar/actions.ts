'use server';

import { prisma } from '@/lib/prisma';
import { auth } from '@/auth';
import { revalidatePath } from 'next/cache';

export async function updateSiteSettings(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const keys = [
    'site_name', 'site_full_name', 'site_description',
    'hero_title', 'hero_subtitle', 'founding_year',
    'about_mission', 'about_vision', 'about_purpose', 'about_history'
  ];

  for (const key of keys) {
    const value = formData.get(key) as string;
    if (value !== null && value !== undefined) {
      await prisma.siteSetting.upsert({
        where: { key },
        update: { value },
        create: { key, value, type: 'text' },
      });
    }
  }

  revalidatePath('/admin/ayarlar');
  revalidatePath('/');
}

export async function updateContactInfo(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const address = formData.get('address') as string;
  const phone1 = formData.get('phone1') as string;
  const phone2 = formData.get('phone2') as string;
  const email = formData.get('email') as string;

  const contactData = [
    { type: 'address', label: 'Adres', value: address, sortOrder: 1 },
    { type: 'phone', label: 'Genel Başkan', value: phone1, sortOrder: 2 },
    { type: 'phone', label: 'Genel Sekreter', value: phone2, sortOrder: 3 },
    { type: 'email', label: 'E-posta', value: email, sortOrder: 4 },
  ];

  for (const c of contactData) {
    const existing = await prisma.contactInfo.findFirst({ where: { type: c.type, label: c.label } });
    if (existing) {
      await prisma.contactInfo.update({ where: { id: existing.id }, data: { value: c.value } });
    } else {
      await prisma.contactInfo.create({ data: c });
    }
  }

  revalidatePath('/admin/ayarlar');
  revalidatePath('/iletisim');
}

export async function updateSocialLinks(formData: FormData) {
  const session = await auth();
  if (!session?.user) throw new Error('Unauthorized');

  const platforms = ['instagram', 'facebook', 'twitter', 'youtube', 'whatsapp'];

  for (const platform of platforms) {
    const url = formData.get(platform) as string;
    const existing = await prisma.socialLink.findFirst({ where: { platform } });
    if (existing) {
      await prisma.socialLink.update({ where: { id: existing.id }, data: { url: url || '' } });
    } else if (url) {
      await prisma.socialLink.create({ data: { platform, url, icon: platform, sortOrder: platforms.indexOf(platform) + 1, isActive: true } });
    }
  }

  revalidatePath('/admin/ayarlar');
  revalidatePath('/');
}
