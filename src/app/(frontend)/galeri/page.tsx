import { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Image as ImageIcon, Camera } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Fotoğraf Galerisi',
  description: 'İSTOKDEF etkinliklerinden ve buluşmalarından fotoğraf albümleri.',
};

export default async function GalleryPage() {
  const albums = await prisma.photoAlbum.findMany({
    where: { isPublished: true },
    include: {
      photos: {
        take: 1,
        orderBy: { sortOrder: 'asc' }
      },
      _count: {
        select: { photos: true }
      }
    },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header__title">Fotoğraf Galerisi</h1>
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span><span>Galeri</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {albums.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-12)' }}>
              Henüz fotoğraf albümü eklenmedi.
            </div>
          ) : (
            <div className="grid grid--3">
              {albums.map((album, i) => {
                const coverImg = album.coverImage || (album.photos.length > 0 ? album.photos[0].filePath : null);
                
                return (
                  <Link key={album.id} href={`/galeri/${album.slug}`} style={{ textDecoration: 'none' }}>
                    <div className="card">
                      <div style={{
                        aspectRatio: '4/3',
                        background: coverImg ? `url(${coverImg}) center/cover` : `linear-gradient(${120 + i * 30}deg, var(--color-primary-50), var(--color-primary-100), var(--color-bg-alt))`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        position: 'relative',
                      }}>
                        {!coverImg && <ImageIcon size={44} style={{ color: 'var(--color-primary-lighter)', opacity: 0.35 }} />}

                      <span style={{
                        position: 'absolute', bottom: 12, right: 12,
                        background: 'rgba(0,0,0,0.6)', color: 'white',
                        padding: '4px 10px', borderRadius: 'var(--radius-full)',
                        fontSize: 'var(--font-size-xs)', fontWeight: 600,
                        display: 'flex', alignItems: 'center', gap: 4,
                        backdropFilter: 'blur(4px)'
                      }}>
                        <Camera size={12} /> {album._count.photos} Fotoğraf
                      </span>
                    </div>
                    <div className="card__body">
                      <h3 className="card__title">{album.title}</h3>
                      <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>
                        {new Date(album.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                    </div>
                  </div>
                </Link>
              );


              })}


            </div>
          )}
        </div>
      </section>
    </>
  );
}

