import { prisma } from '@/lib/prisma';
import { updateAnnouncement } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { notFound } from 'next/navigation';

export default async function EditAnnouncementPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const annId = parseInt(params.id);
  if (isNaN(annId)) notFound();

  const announcement = await prisma.announcement.findUnique({
    where: { id: annId },
  });

  if (!announcement) notFound();

  // Create derived action to pass ID
  const updateAction = updateAnnouncement.bind(null, announcement.id);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/duyurular" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Duyuru Düzenle</h1>
        </div>
      </div>

      <div className="card">
        <form action={updateAction} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">Başlık *</label>
            <input type="text" id="title" name="title" className="form-input" required defaultValue={announcement.title} />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="slug">Slug (URL) *</label>
            <input type="text" id="slug" name="slug" className="form-input" required defaultValue={announcement.slug} />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="coverImage">Kapak Görseli</label>
            {announcement.coverImage && (
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <img src={announcement.coverImage} alt={announcement.title} style={{ width: '200px', height: '120px', objectFit: 'cover', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }} />
              </div>
            )}
            <input type="file" id="coverImage" name="coverImage" className="form-input" accept="image/*" />
            <small style={{ color: 'var(--color-text-muted)' }}>Mevcut görseli değiştirmek için yeni bir dosya seçin.</small>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="summary">Özet</label>
            <textarea id="summary" name="summary" className="form-textarea" rows={3} defaultValue={announcement.summary || ''}></textarea>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="content">İçerik *</label>
            <textarea id="content" name="content" className="form-textarea" rows={10} required defaultValue={announcement.content}></textarea>
          </div>

          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="publishDate">Yayın Tarihi</label>
              <input type="date" id="publishDate" name="publishDate" className="form-input" defaultValue={announcement.publishDate.toISOString().split('T')[0]} />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="status">Durum</label>
              <select id="status" name="status" className="form-input" defaultValue={announcement.status}>
                <option value="published">Yayında</option>
                <option value="draft">Taslak</option>
              </select>
            </div>
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <input type="checkbox" id="isFeatured" name="isFeatured" style={{ width: '18px', height: '18px' }} defaultChecked={announcement.isFeatured} />
            <label htmlFor="isFeatured" style={{ fontWeight: 500, cursor: 'pointer' }}>Öne Çıkan Duyuru (Ana sayfada özel rozet ile gösterilir)</label>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href="/admin/duyurular" className="btn btn--outline">İptal</Link>
            <button type="submit" className="btn btn--primary">
              <Save size={18} /> Güncelle
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
