import { createAnnouncement } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';

export default function NewAnnouncementPage() {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/duyurular" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Yeni Duyuru Ekle</h1>
        </div>
      </div>

      <div className="card">
        <form action={createAnnouncement} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">Başlık *</label>
            <input type="text" id="title" name="title" className="form-input" required placeholder="Duyuru başlığı" />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="slug">Slug (URL)</label>
            <input type="text" id="slug" name="slug" className="form-input" placeholder="bos-birakirsaniz-otomatik-olusur" />
            <small style={{ color: 'var(--color-text-muted)' }}>Boş bırakırsanız başlıktan otomatik oluşturulur.</small>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="coverImage">Kapak Görseli</label>
            <input type="file" id="coverImage" name="coverImage" className="form-input" accept="image/*" />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="summary">Özet</label>
            <textarea id="summary" name="summary" className="form-textarea" rows={3} placeholder="Liste ve kartlarda görünecek kısa açıklama"></textarea>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="content">İçerik *</label>
            <textarea id="content" name="content" className="form-textarea" rows={10} required placeholder="Duyurunun detaylı içeriği (HTML destekler)"></textarea>
          </div>

          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="publishDate">Yayın Tarihi</label>
              <input type="date" id="publishDate" name="publishDate" className="form-input" defaultValue={new Date().toISOString().split('T')[0]} />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="status">Durum</label>
              <select id="status" name="status" className="form-input">
                <option value="published">Yayında</option>
                <option value="draft">Taslak</option>
              </select>
            </div>
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <input type="checkbox" id="isFeatured" name="isFeatured" style={{ width: '18px', height: '18px' }} />
            <label htmlFor="isFeatured" style={{ fontWeight: 500, cursor: 'pointer' }}>Öne Çıkan Duyuru (Ana sayfada özel rozet ile gösterilir)</label>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href="/admin/duyurular" className="btn btn--outline">İptal</Link>
            <button type="submit" className="btn btn--primary">
              <Save size={18} /> Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
