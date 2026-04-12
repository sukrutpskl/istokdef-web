import Link from 'next/link';
import { ArrowLeft, Save, Layout } from 'lucide-react';
import { createSlide } from '../actions';

export default function NewSlidePage() {
  return (
    <div style={{ maxWidth: '800px' }}>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/slider" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--color-primary)', textDecoration: 'none', marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>
          <ArrowLeft size={16} /> Listeye Dön
        </Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)' }}>Yeni Slayt Ekle</h1>
      </div>

      <div className="card">
        <form action={createSlide} style={{ padding: 'var(--space-6)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            
            <div className="form-group">
              <label className="form-label" htmlFor="title">Slayt Başlığı</label>
              <input type="text" id="title" name="title" className="form-input" placeholder="Örn: Büyük Tokat Buluşması 2026" required />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="subtitle">Alt Başlık / Slogan</label>
              <input type="text" id="subtitle" name="subtitle" className="form-input" placeholder="Örn: Tüm hemşehrilerimizi bekliyoruz..." />
            </div>

            <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="buttonText">Buton Metni</label>
                <input type="text" id="buttonText" name="buttonText" className="form-input" defaultValue="Detaylı Bilgi" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="buttonUrl">Buton Linki</label>
                <input type="text" id="buttonUrl" name="buttonUrl" className="form-input" defaultValue="/" />
              </div>
            </div>

            <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="image">Slayt Görseli (1920x800 önerilir)</label>
                <input type="file" id="image" name="image" className="form-input" accept="image/*" required />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="sortOrder">Görünüm Sırası</label>
                <input type="number" id="sortOrder" name="sortOrder" className="form-input" defaultValue="0" />
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
              <Link href="/admin/slider" className="btn btn--outline">İptal</Link>
              <button type="submit" className="btn btn--primary">
                <Save size={18} /> Slaytı Yayınla
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
