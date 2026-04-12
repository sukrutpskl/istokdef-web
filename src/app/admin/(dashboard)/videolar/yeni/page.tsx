import { createVideo } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import SubmitButton from '@/components/admin/SubmitButton';


export default async function NewVideoPage(props: { searchParams: Promise<{ eventId?: string }> }) {
  const searchParams = await props.searchParams;
  const eventId = searchParams.eventId;

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href={eventId ? `/admin/etkinlikler/${eventId}` : "/admin/videolar"} className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Yeni Video Ekle</h1>
      </div>

      <div className="card">
        <form action={createVideo} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {eventId && <input type="hidden" name="eventId" value={eventId} />}
          
          <div className="form-group">
            <label className="form-label" htmlFor="title">Video Başlığı *</label>
            <input type="text" id="title" name="title" className="form-input" required placeholder="Örn: 2024 Gala Gecesi" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)', padding: 'var(--space-4)', background: 'var(--color-bg-alt)', borderRadius: 'var(--radius-md)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="videoUrl">YouTube URL</label>
              <input type="url" id="videoUrl" name="videoUrl" className="form-input" placeholder="https://www.youtube.com/watch?v=..." />
              <small style={{ color: 'var(--color-text-muted)' }}>Ya da bir YouTube linki yapıştırın.</small>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="videoFile">Bilgisayardan Yükle</label>
              <input type="file" id="videoFile" name="videoFile" className="form-input" accept="video/*" />
              <small style={{ color: 'var(--color-text-muted)' }}>Maksimum 50MB video dosyası seçin.</small>
            </div>
          </div>

          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="category">Kategori</label>
              <input type="text" id="category" name="category" className="form-input" placeholder="Örn: Etkinlikler" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="slug">Slug (URL)</label>
              <input type="text" id="slug" name="slug" className="form-input" placeholder="Boş bırakılabilir" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="description">Açıklama</label>
            <textarea id="description" name="description" className="form-textarea" rows={3} placeholder="Video hakkında kısa bilgi"></textarea>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href={eventId ? `/admin/etkinlikler/${eventId}` : "/admin/videolar"} className="btn btn--outline">İptal</Link>
            <SubmitButton>
              <Save size={18} /> Kaydet
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
}


