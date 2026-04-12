import { createDistrict } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';

export default function NewDistrictPage() {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/ilceler" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}><ArrowLeft size={18} /></Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Yeni İlçe Ekle</h1>
      </div>
      <div className="card">
        <form action={createDistrict} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">İlçe Adı *</label>
              <input type="text" id="name" name="name" className="form-input" required placeholder="Örn: Niksar" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="slug">Slug (URL)</label>
              <input type="text" id="slug" name="slug" className="form-input" placeholder="Boş bırakılabilir" />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="representative">İlçe Temsilcisi</label>
            <input type="text" id="representative" name="representative" className="form-input" placeholder="Ad Soyad" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="image">İlçe Görseli</label>
            <input type="file" id="image" name="image" className="form-input" accept="image/*" />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="sortOrder">Sıralama</label>
            <input type="number" id="sortOrder" name="sortOrder" className="form-input" defaultValue="0" style={{ maxWidth: '150px' }} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="description">Açıklama</label>
            <textarea id="description" name="description" className="form-textarea" rows={4} placeholder="İlçe hakkında kısa bilgi"></textarea>
          </div>
          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href="/admin/ilceler" className="btn btn--outline">İptal</Link>
            <button type="submit" className="btn btn--primary"><Save size={18} /> Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
}
