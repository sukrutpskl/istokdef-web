import { prisma } from '@/lib/prisma';
import { updateAlbum, uploadPhotos } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save, Upload } from 'lucide-react';
import { notFound } from 'next/navigation';
import PhotoManager from '@/components/admin/PhotoManager';
import SubmitButton from '@/components/admin/SubmitButton';


export default async function AlbumDetailsPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const albumId = parseInt(params.id);
  if (isNaN(albumId)) notFound();

  const album = await prisma.photoAlbum.findUnique({
    where: { id: albumId },
    include: { photos: { orderBy: { sortOrder: 'asc' } } }
  });

  if (!album) notFound();

  const updateAction = updateAlbum.bind(null, album.id);
  const uploadAction = uploadPhotos.bind(null, album.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
        <Link href="/admin/galeri" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Albüm Yönetimi: {album.title}</h1>
      </div>

      <div className="grid grid--sidebar" style={{ gap: 'var(--space-8)' }}>
        {/* Sol Sütun: Albüm Bilgileri */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="card">
            <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', fontWeight: 600 }}>Albüm Bilgilerini Güncelle</div>
            <form action={updateAction} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className="form-group">
                <label className="form-label">Başlık</label>
                <input type="text" name="title" className="form-input" defaultValue={album.title} required />
                <input type="hidden" name="slug" defaultValue={album.slug} />
              </div>

              <div className="form-group">
                <label className="form-label">Kategori</label>
                <input type="text" name="category" className="form-input" defaultValue={album.category || ''} />
              </div>
              <div className="form-group">
                <label className="form-label">Görünürlük</label>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                  <input type="checkbox" name="isPublished" id="isPublished" defaultChecked={album.isPublished} />
                  <label htmlFor="isPublished">Sitede göster</label>
                </div>
              </div>
              <SubmitButton style={{ width: '100%' }}>
                <Save size={18} /> Güncelle
              </SubmitButton>
            </form>
          </div>

          <div className="card">
            <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', fontWeight: 600 }}>Fotoğraf Yükle</div>
            <form action={uploadAction} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div className="form-group">
                <label className="form-label">Fotoğraflar Seçin</label>
                <input type="file" name="photos" className="form-input" accept="image/*" multiple required />
                <small style={{ color: 'var(--color-text-muted)' }}>Birden fazla dosya seçebilirsiniz (Maksimum 50MB).</small>
              </div>
              <SubmitButton className="btn btn--secondary" loadingText="Yükleniyor..." style={{ width: '100%' }}>
                <Upload size={18} /> Yükle
              </SubmitButton>
            </form>
          </div>
        </div>

        {/* Sağ Sütun: Fotoğraflar Listesi */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 'var(--font-size-lg)', margin: 0 }}>Albümdeki Fotoğraflar ({album.photos.length})</h3>
          </div>
          
          <PhotoManager albumId={album.id} initialPhotos={album.photos} />
        </div>
      </div>
    </div>
  );
}

