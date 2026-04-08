import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { MapPin, User, ArrowLeft, Info, Calendar, History } from 'lucide-react';
import Link from 'next/link';

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const district = await prisma.district.findUnique({
    where: { slug: params.slug },
  });

  if (!district) return { title: 'İlçe Bulunamadı' };

  return {
    title: district.name,
    description: district.description?.substring(0, 160) || `${district.name} hakkında detaylı bilgi.`,
  };
}

export default async function DistrictDetailPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const district = await prisma.district.findUnique({
    where: { slug: params.slug },
  });

  if (!district) notFound();

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span>
            <Link href="/ilceler">İlçeler</Link><span>/</span>
            <span>{district.name}</span>
          </div>
          <h1 className="page-header__title" style={{ marginTop: 'var(--space-4)' }}>{district.name}</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid--3" style={{ gap: 'var(--space-10)', alignItems: 'flex-start' }}>
            <div style={{ gridColumn: 'span 2' }}>
              <Link href="/ilceler" className="btn btn--outline btn--sm" style={{ marginBottom: 'var(--space-8)' }}>
                <ArrowLeft size={16} /> Tüm İlçelere Dön
              </Link>

              {district.image && (
                <div style={{ marginBottom: 'var(--space-8)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
                  <img src={district.image} alt={district.name} style={{ width: '100%', height: 'auto', display: 'block' }} />
                </div>
              )}

              <div className="content" style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--color-text-main)' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)', marginBottom: 'var(--space-4)' }}>
                   <History size={24} />
                   <h2 style={{ margin: 0 }}>İlçe Tarihçesi ve Bilgileri</h2>
                 </div>
                
                <div style={{ whiteSpace: 'pre-wrap' }}>
                  {district.description || 'Bu ilçe hakkında detaylı açıklama yakında eklenecektir.'}
                </div>
              </div>
            </div>

            <aside style={{ position: 'sticky', top: '100px' }}>
              <div className="card" style={{ padding: 'var(--space-6)', border: '2px solid var(--color-primary-50)' }}>
                <h3 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-6)', color: 'var(--color-primary)' }}>İlçe Temsilciliği</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-50)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <User size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>İlçe Temsilcisi</div>
                      <div style={{ fontWeight: 600 }}>{district.representative || 'Belirlenmedi'}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-50)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Bölge</div>
                      <div style={{ fontWeight: 600 }}>Tokat, Türkiye</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-50)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Info size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Durum</div>
                      <div style={{ fontWeight: 600 }}>{district.isActive ? 'Aktif Temsilcilik' : 'Pasif'}</div>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 'var(--space-8)', paddingTop: 'var(--space-6)', borderTop: '1px solid var(--color-border)' }}>
                  <Link href="/iletisim" className="btn btn--primary btn--full">
                    Temsilcilikle İletişim
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
