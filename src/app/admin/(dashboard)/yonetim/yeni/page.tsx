import { createBoardMember } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';

export default function NewBoardMemberPage() {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/yonetim" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Yeni Üye Ekle</h1>
      </div>

      <div className="card">
        <form action={createBoardMember} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="fullName">Ad Soyad *</label>
              <input type="text" id="fullName" name="fullName" className="form-input" required placeholder="Üyenin tam adı" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="title">Görev / Unvan *</label>
              <input type="text" id="title" name="title" className="form-input" required placeholder="Örn: Başkan, Sayman, Üye" />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="sortOrder">Sıralama</label>
            <input type="number" id="sortOrder" name="sortOrder" className="form-input" defaultValue="99" style={{ maxWidth: '150px' }} />
            <small style={{ color: 'var(--color-text-muted)' }}>Küçük rakamlar daha üstte görünür. (Örn: Başkan = 1)</small>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="photo">Fotoğraf</label>
            <input type="file" id="photo" name="photo" className="form-input" accept="image/*" />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="bio">Biyografi (İsteğe bağlı)</label>
            <textarea id="bio" name="bio" className="form-textarea" rows={4} placeholder="Kısa özgeçmiş bilgisi"></textarea>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href="/admin/yonetim" className="btn btn--outline">İptal</Link>
            <button type="submit" className="btn btn--primary"><Save size={18} /> Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
}
