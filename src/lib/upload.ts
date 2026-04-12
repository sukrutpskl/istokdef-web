import { writeFile, mkdir } from 'fs/promises';
import { join } from 'path';
import { randomUUID } from 'crypto';

/**
 * Dosyayı public/uploads klasörüne kaydeder ve erişilebilir URL yolunu döner.
 * @param file Yüklenecek dosya (File veya Blob)
 * @param subFolder Alt klasör adı (örn: 'duyurular', 'galeri')
 * @returns Kaydedilen dosyanın URL yolu (örn: '/uploads/duyurular/dosya.jpg')
 */
export async function uploadFile(file: File, subFolder: string = ''): Promise<string> {
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  // Dosya adını güvenli hale getir ve benzersiz yap
  const originalName = file.name;
  const extension = originalName.split('.').pop();
  const fileName = `${randomUUID()}.${extension}`;
  
  // Klasör yolunu oluştur
  const relativeDir = join('uploads', subFolder);
  const uploadDir = join(process.cwd(), 'public', relativeDir);
  
  // Klasör yoksa oluştur
  await mkdir(uploadDir, { recursive: true });

  // Dosyayı yaz
  const filePath = join(uploadDir, fileName);
  await writeFile(filePath, buffer);

  // Web üzerinden erişilebilir yolu dön (Slaslar düzeltilmeli)
  const webPath = join(relativeDir, fileName).split(/[\\/]+/).join('/');
  return `/${webPath}`;
}


