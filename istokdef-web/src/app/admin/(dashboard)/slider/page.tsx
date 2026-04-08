import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Edit, Trash2, Eye, EyeOff, Layout } from 'lucide-react';
import { deleteSlide, toggleSlideStatus } from './actions';

export default async function SliderPage() {
  const slides = await prisma.heroSlide.findMany({
    orderBy: { sortOrder: 'asc' }
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Ana Sayfa Slider</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Ana sayfa tepesindeki kayan görselleri ve duyuruları yönetin.</p>
        </div>
        <Link href="/admin/slider/yeni" className="btn btn--primary">
          <Plus size={18} /> Yeni Slayt Ekle
        </Link>
      </div>

      <div className="card">
        <div className="table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Sıra</th>
                <th style={{ width: '120px' }}>Görsel</th>
                <th>Başlık / Alt Başlık</th>
                <th>Buton</th>
                <th style={{ width: '100px' }}>Durum</th>
                <th style={{ width: '150px' }}>İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {slides.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 'var(--space-10)', color: 'var(--color-text-muted)' }}>
                    Henüz slayt eklenmedi.
                  </td>
                </tr>
              ) : (
                slides.map((slide) => (
                  <tr key={slide.id}>
                    <td style={{ fontWeight: 600 }}>#{slide.sortOrder}</td>
                    <td>
                      <div style={{ width: '100px', height: '60px', borderRadius: 'var(--radius-md)', overflow: 'hidden', background: 'var(--color-bg-alt)' }}>
                        {slide.image ? (
                          <img src={slide.image} alt={slide.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Layout size={20} style={{ color: 'var(--color-text-muted)' }} />
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{slide.title}</div>
                      <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>{slide.subtitle}</div>
                    </td>
                    <td>
                      <div style={{ fontSize: 'var(--font-size-sm)' }}>
                        <span style={{ color: 'var(--color-text-muted)' }}>{slide.buttonText}</span>
                        <br />
                        <span style={{ fontSize: '10px', color: 'var(--color-primary)' }}>{slide.buttonUrl}</span>
                      </div>
                    </td>
                    <td>
                      <form action={toggleSlideStatus.bind(null, slide.id, slide.isActive)}>
                        <button type="submit" className={`badge ${slide.isActive ? 'badge--success' : 'badge--secondary'}`} style={{ border: 'none', cursor: 'pointer' }}>
                          {slide.isActive ? <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Eye size={12} /> Aktif</div> : <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><EyeOff size={12} /> Pasif</div>}
                        </button>
                      </form>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                        <Link href={`/admin/slider/${slide.id}`} className="btn btn--icon btn--ghost" title="Düzenle">
                          <Edit size={16} />
                        </Link>
                        <form action={deleteSlide.bind(null, slide.id)}>
                          <button type="submit" className="btn btn--icon btn--ghost" style={{ color: 'var(--color-danger)' }} title="Sil">
                            <Trash2 size={16} />
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
