import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Camera, Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const album = await prisma.photoAlbum.findUnique({
    where: { slug: params.slug },
  });

  if (!album) return { title: 'Albüm Bulunamadı' };

  return {
    title: `${album.title} - Fotoğraf Galerisi`,
    description: `${album.title} albümündeki tüm fotoğraflar ve etkinlik kareleri.`,
  };
}

export default async function AlbumDetailPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const album = await prisma.photoAlbum.findUnique({
    where: { slug: params.slug },
    include: {
      photos: {
        orderBy: { sortOrder: 'asc' }
      }

    }
  });

  if (!album) notFound();

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span>
            <Link href="/galeri">Galeri</Link><span>/</span>
            <span>{album.title}</span>
          </div>
          <h1 className="page-header__title" style={{ marginTop: 'var(--space-4)' }}>{album.title}</h1>
          
          <div style={{ display: 'flex', gap: 'var(--space-6)', marginTop: 'var(--space-6)', color: 'rgba(255,255,255,0.8)', fontSize: 'var(--font-size-sm)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Calendar size={16} />
              {new Date(album.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Camera size={16} />
              {album.photos.length} Fotoğraf
            </span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <Link href="/galeri" className="btn btn--outline btn--sm" style={{ marginBottom: 'var(--space-10)' }}>
            <ArrowLeft size={16} /> Galeriye Dön
          </Link>

          {album.photos.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-12)' }}>
              Bu albümde henüz fotoğraf bulunmuyor.
            </div>
          ) : (
            <div className="grid grid--3" style={{ gap: 'var(--space-4)' }}>
              {album.photos.map((photo) => (
                <div key={photo.id} style={{ 
                  borderRadius: 'var(--radius-lg)', 
                  overflow: 'hidden', 
                  boxShadow: 'var(--shadow-md)',
                  cursor: 'pointer',
                  transition: 'transform var(--transition-base)'
                }}
                className="hover-lift"
                >
                  <img 
                    src={photo.filePath} 
                    alt={photo.caption || album.title} 
                    style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', display: 'block' }} 
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
