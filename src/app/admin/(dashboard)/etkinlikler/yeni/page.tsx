import { createEvent } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import LocationPicker from '@/components/admin/LocationPicker';

export default function NewEventPage() {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/etkinlikler" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Yeni Etkinlik Ekle</h1>
        </div>
      </div>

      <div className="card">
        <form action={createEvent} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="title">Etkinlik Adı *</label>
            <input type="text" id="title" name="title" className="form-input" required placeholder="Etkinlik adını girin" />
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
            <label className="form-label" htmlFor="description">Açıklama *</label>
            <textarea id="description" name="description" className="form-textarea" rows={6} required placeholder="Etkinliğin detayları, program akışı, katılım şartları vs."></textarea>
          </div>

          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="eventDate">Etkinlik Tarihi *</label>
              <input type="date" id="eventDate" name="eventDate" className="form-input" required defaultValue={new Date().toISOString().split('T')[0]} />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="eventTime">Etkinlik Saati *</label>
              <input type="time" id="eventTime" name="eventTime" className="form-input" required defaultValue="10:00" />
            </div>
          </div>

          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label">Konum/Adres *</label>
              <LocationPicker name="location" />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="status">Durum</label>
              <select id="status" name="status" className="form-input">
                <option value="upcoming">Yaklaşan Etkinlik</option>
                <option value="past">Geçmiş Etkinlik</option>
              </select>
            </div>
          </div>


          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <input type="checkbox" id="isFeatured" name="isFeatured" style={{ width: '18px', height: '18px' }} />
            <label htmlFor="isFeatured" style={{ fontWeight: 500, cursor: 'pointer' }}>Öne Çıkan Etkinlik (Ana sayfada daha belirgin vurgulanır)</label>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href="/admin/etkinlikler" className="btn btn--outline">İptal</Link>
            <button type="submit" className="btn btn--primary">
              <Save size={18} /> Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
