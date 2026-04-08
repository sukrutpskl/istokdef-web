import { prisma } from '@/lib/prisma';
import { updateEvent } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save, Image as ImageIcon, Video, Plus, ExternalLink } from 'lucide-react';
import { notFound } from 'next/navigation';
import LocationPicker from '@/components/admin/LocationPicker';
import SubmitButton from '@/components/admin/SubmitButton';

export default async function EditEventPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const evId = parseInt(params.id);
  if (isNaN(evId)) notFound();

  const event = await prisma.event.findUnique({
    where: { id: evId },
    include: {
      albums: true,
      videos: true
    }
  });

  if (!event) notFound();

  // Create derived action to pass ID
  const updateAction = updateEvent.bind(null, event.id);

  return (
    <div style={{ paddingBottom: 'var(--space-12)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/etkinlikler" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Etkinlik Düzenle</h1>
        </div>
      </div>

      <div className="grid grid--2-1" style={{ gap: 'var(--space-8)', alignItems: 'start' }}>
        <div className="card">
          <form action={updateAction} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="title">Etkinlik Adı *</label>
              <input type="text" id="title" name="title" className="form-input" required defaultValue={event.title} />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="slug">Slug (URL) *</label>
              <input type="text" id="slug" name="slug" className="form-input" required defaultValue={event.slug} />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="coverImage">Kapak Görseli</label>
              {event.coverImage && (
                <div style={{ marginBottom: 'var(--space-4)' }}>
                  <img src={event.coverImage} alt={event.title} style={{ width: '200px', height: '120px', objectFit: 'cover', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }} />
                </div>
              )}
              <input type="file" id="coverImage" name="coverImage" className="form-input" accept="image/*" />
              <small style={{ color: 'var(--color-text-muted)' }}>Mevcut görseli değiştirmek için yeni bir dosya seçin.</small>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="description">Açıklama *</label>
              <textarea id="description" name="description" className="form-textarea" rows={6} required defaultValue={event.description}></textarea>
            </div>

            <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="eventDate">Etkinlik Tarihi *</label>
                <input type="date" id="eventDate" name="eventDate" className="form-input" required defaultValue={event.eventDate.toISOString().split('T')[0]} />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="eventTime">Etkinlik Saati *</label>
                <input type="time" id="eventTime" name="eventTime" className="form-input" required defaultValue={event.eventTime} />
              </div>
            </div>

            <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
              <div className="form-group">
                <label className="form-label">Konum/Adres *</label>
                <LocationPicker name="location" defaultValue={event.location} />
              </div>


              <div className="form-group">
                <label className="form-label" htmlFor="status">Durum</label>
                <select id="status" name="status" className="form-input" defaultValue={event.status}>
                  <option value="upcoming">Yaklaşan Etkinlik</option>
                  <option value="past">Geçmiş Etkinlik</option>
                </select>
              </div>
            </div>

            <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <input type="checkbox" id="isFeatured" name="isFeatured" style={{ width: '18px', height: '18px' }} defaultChecked={event.isFeatured} />
              <label htmlFor="isFeatured" style={{ fontWeight: 500, cursor: 'pointer' }}>Öne Çıkan Etkinlik (Ana sayfada daha belirgin vurgulanır)</label>
            </div>

            <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
              <Link href="/admin/etkinlikler" className="btn btn--outline">İptal</Link>
              <SubmitButton>
                <Save size={18} /> Güncelle
              </SubmitButton>
            </div>
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          {/* Albümler */}
          <div className="card">
            <div className="card__header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: 'var(--font-size-lg)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ImageIcon size={20} /> Albümler
              </h3>
              <Link href={`/admin/galeri/yeni?eventId=${event.id}`} className="btn btn--ghost btn--sm">
                <Plus size={16} /> Ekle
              </Link>
            </div>
            <div className="card__body" style={{ padding: 0 }}>
              {event.albums.length === 0 ? (
                <div style={{ padding: 'var(--space-4)', color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
                  Bu etkinliğe bağlı albüm bulunmuyor.
                </div>
              ) : (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {event.albums.map(album => (
                    <li key={album.id} style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 'var(--font-size-sm)' }}>{album.title}</span>
                      <Link href={`/admin/galeri/${album.id}`} className="btn btn--ghost btn--sm" style={{ padding: '4px' }}>
                        <ExternalLink size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          {/* Videolar */}
          <div className="card">
            <div className="card__header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: 'var(--font-size-lg)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Video size={20} /> Videolar
              </h3>
              <Link href={`/admin/videolar/yeni?eventId=${event.id}`} className="btn btn--ghost btn--sm">
                <Plus size={16} /> Ekle
              </Link>
            </div>
            <div className="card__body" style={{ padding: 0 }}>
              {event.videos.length === 0 ? (
                <div style={{ padding: 'var(--space-4)', color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>
                  Bu etkinliğe bağlı video bulunmuyor.
                </div>
              ) : (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {event.videos.map(video => (
                    <li key={video.id} style={{ padding: 'var(--space-3) var(--space-4)', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 'var(--font-size-sm)' }}>{video.title}</span>
                      <Link href={`/admin/videolar/${video.id}`} className="btn btn--ghost btn--sm" style={{ padding: '4px' }}>
                        <ExternalLink size={14} />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

