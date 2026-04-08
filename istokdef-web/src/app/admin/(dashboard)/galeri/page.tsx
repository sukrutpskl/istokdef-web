import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Edit, Image as ImageIcon, Trash2 } from 'lucide-react';
import DeleteButton from '@/components/admin/DeleteButton';
import { deleteAlbum } from './actions';

export default async function GalleryAdminPage() {
  const albums = await prisma.photoAlbum.findMany({
    include: { _count: { select: { photos: true } } },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Fotoğraf Galerisi</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Fotoğraf albümlerini buradan yönetebilir ve yeni fotoğraflar yükleyebilirsiniz.</p>
        </div>
        <Link href="/admin/galeri/yeni" className="btn btn--primary"><Plus size={18} /> Yeni Albüm Oluştur</Link>
      </div>

      <div className="grid grid--3" style={{ gap: 'var(--space-6)' }}>
        {albums.length === 0 ? (
          <div className="card" style={{ gridColumn: '1 / -1', padding: 'var(--space-12)', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            <ImageIcon size={48} style={{ marginBottom: 'var(--space-4)', opacity: 0.2 }} />
            <p>Kayıtlı albüm bulunmuyor. Yeni bir albüm oluşturarak başlayın.</p>
          </div>
        ) : (
          albums.map((album) => (
            <div key={album.id} className="card album-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ 
                height: '180px', 
                background: album.coverImage ? `url(${album.coverImage}) center/cover` : 'var(--color-bg-alt)',
                borderBottom: '1px solid var(--color-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative'
              }}>
                {!album.coverImage && <ImageIcon size={32} style={{ opacity: 0.2 }} />}
                <div style={{ position: 'absolute', bottom: 'var(--space-3)', right: 'var(--space-3)' }}>
                  <span className="badge badge--dark">{album._count.photos} Fotoğraf</span>
                </div>
              </div>
              <div className="card__body" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)' }}>{album.title}</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', flex: 1, marginBottom: 'var(--space-4)' }}>
                  {album.category || 'Genel'} • {new Date(album.createdAt).toLocaleDateString('tr-TR')}
                </p>
                <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                  <Link href={`/admin/galeri/${album.id}`} className="btn btn--outline btn--sm" style={{ flex: 1 }}>
                    <Edit size={16} /> Düzenle / Fotoğraflar
                  </Link>
                  <form action={async () => { 'use server'; await deleteAlbum(album.id); }}>
                    <DeleteButton message={`${album.title} albümünü ve içindeki TÜM fotoğrafları silmek istediğinize emin misiniz?`} />
                  </form>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
