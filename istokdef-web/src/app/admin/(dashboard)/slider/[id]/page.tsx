import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save, Layout, Image as ImageIcon } from 'lucide-react';
import { updateSlide } from '../actions';

export default async function EditSlidePage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const slide = await prisma.heroSlide.findUnique({
    where: { id: parseInt(params.id) }
  });

  if (!slide) notFound();

  const updateSlideWithId = updateSlide.bind(null, slide.id);

  return (
    <div style={{ maxWidth: '800px' }}>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/slider" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--color-primary)', textDecoration: 'none', marginBottom: 'var(--space-4)', fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>
          <ArrowLeft size={16} /> Listeye Dön
        </Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)' }}>Slaytı Düzenle</h1>
      </div>

      <div className="card">
        <form action={updateSlideWithId} style={{ padding: 'var(--space-6)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
            
            <div className="form-group">
              <label className="form-label" htmlFor="title">Slayt Başlığı</label>
              <input type="text" id="title" name="title" className="form-input" defaultValue={slide.title} required />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="subtitle">Alt Başlık / Slogan</label>
              <input type="text" id="subtitle" name="subtitle" className="form-input" defaultValue={slide.subtitle || ''} />
            </div>

            <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="buttonText">Buton Metni</label>
                <input type="text" id="buttonText" name="buttonText" className="form-input" defaultValue={slide.buttonText || ''} />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="buttonUrl">Buton Linki</label>
                <input type="text" id="buttonUrl" name="buttonUrl" className="form-input" defaultValue={slide.buttonUrl || ''} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Mevcut Görsel</label>
              <div style={{ position: 'relative', width: '200px', height: '120px', borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--color-border)', marginTop: 'var(--space-2)' }}>
                {slide.image ? (
                  <img src={slide.image} alt={slide.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-bg-alt)' }}>
                    <ImageIcon size={32} style={{ color: 'var(--color-text-muted)' }} />
                  </div>
                )}
              </div>
              <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)' }}>Görseli değiştirmek için aşağıdan yeni bir dosya seçin.</p>
            </div>

            <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="image">Yeni Görsel Değiştir</label>
                <input type="file" id="image" name="image" className="form-input" accept="image/*" />
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="sortOrder">Görünüm Sırası</label>
                <input type="number" id="sortOrder" name="sortOrder" className="form-input" defaultValue={slide.sortOrder} />
              </div>
            </div>

            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', cursor: 'pointer' }}>
                <input type="checkbox" name="isActive" defaultChecked={slide.isActive} style={{ width: '18px', height: '18px' }} />
                <span className="form-label" style={{ margin: 0 }}>Yayında mı?</span>
              </label>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)', marginTop: 'var(--space-4)' }}>
              <Link href="/admin/slider" className="btn btn--outline">Vazgeç</Link>
              <button type="submit" className="btn btn--primary">
                <Save size={18} /> Değişiklikleri Kaydet
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
