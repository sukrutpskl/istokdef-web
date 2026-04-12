import { createAlbum } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import SubmitButton from '@/components/admin/SubmitButton';


export default async function NewAlbumPage(props: { searchParams: Promise<{ eventId?: string }> }) {
  const searchParams = await props.searchParams;
  const eventId = searchParams.eventId;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href={eventId ? `/admin/etkinlikler/${eventId}` : "/admin/galeri"} className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Yeni Albüm Oluştur</h1>
      </div>

      <div className="card">
        <form action={createAlbum} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {eventId && <input type="hidden" name="eventId" value={eventId} />}
          
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="title">Albüm Başlığı *</label>
              <input type="text" id="title" name="title" className="form-input" required placeholder="Örn: 2024 İftar Yemeği" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="category">Kategori</label>
              <input type="text" id="category" name="category" className="form-input" placeholder="Örn: Etkinlikler, Kültür" />
            </div>
          </div>

          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="slug">Slug (URL)</label>
              <input type="text" id="slug" name="slug" className="form-input" placeholder="bos-birakirsaniz-otomatik-olusur" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="sortOrder">Sıralama</label>
              <input type="number" id="sortOrder" name="sortOrder" className="form-input" defaultValue="0" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="coverImage">Kapak Fotoğrafı</label>
            <input type="file" id="coverImage" name="coverImage" className="form-input" accept="image/*" />
            <small style={{ color: 'var(--color-text-muted)' }}>Albüm listesinde görünecek kapak görseli.</small>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Açıklama</label>
            <textarea id="description" name="description" className="form-textarea" rows={3} placeholder="Albüm hakkında kısa bilgi"></textarea>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href={eventId ? `/admin/etkinlikler/${eventId}` : "/admin/galeri"} className="btn btn--outline">İptal</Link>
            <SubmitButton>
              <Save size={18} /> Oluştur ve Fotoğraflara Geç
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
}

