import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Settings, Users, ArrowLeft, Target, Lightbulb } from 'lucide-react';
import Link from 'next/link';

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const commission = await prisma.commission.findUnique({
    where: { slug: params.slug },
  });

  if (!commission) return { title: 'Komisyon Bulunamadı' };

  return {
    title: commission.name,
    description: commission.description?.substring(0, 160) || `${commission.name} çalışmaları.`,
  };
}

export default async function CommissionDetailPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const commission = await prisma.commission.findUnique({
    where: { slug: params.slug },
  });

  if (!commission) notFound();

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span>
            <Link href="/komisyonlar">Komisyonlar</Link><span>/</span>
            <span>{commission.name}</span>
          </div>
          <h1 className="page-header__title" style={{ marginTop: 'var(--space-4)' }}>{commission.name}</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid--3" style={{ gap: 'var(--space-10)', alignItems: 'flex-start' }}>
            <div style={{ gridColumn: 'span 2' }}>
              <Link href="/komisyonlar" className="btn btn--outline btn--sm" style={{ marginBottom: 'var(--space-8)' }}>
                <ArrowLeft size={16} /> Tüm Komisyonlara Dön
              </Link>

              {commission.image && (
                <div style={{ marginBottom: 'var(--space-8)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
                  <img src={commission.image} alt={commission.name} style={{ width: '100%', height: 'auto', display: 'block' }} />
                </div>
              )}

              <div className="content" style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--color-text-main)' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)', marginBottom: 'var(--space-4)' }}>
                   <Target size={24} />
                   <h2 style={{ margin: 0 }}>Komisyonun Amacı ve Faaliyetleri</h2>
                 </div>
                
                <div style={{ whiteSpace: 'pre-wrap' }}>
                  {commission.description || 'Bu komisyon hakkında detaylı çalışma programı yakında eklenecektir.'}
                </div>
              </div>
              
              <div style={{ marginTop: 'var(--space-10)', padding: 'var(--space-8)', background: 'var(--color-bg-alt)', borderRadius: 'var(--radius-lg)' }}>
                 <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-primary)', marginBottom: 'var(--space-4)' }}>
                   <Lightbulb size={24} />
                   <h3 style={{ margin: 0 }}>Projelerimiz</h3>
                 </div>
                 <p>Bu komisyon tarafından yürütülen güncel projeler ve gelecek dönem hedefleri federasyonumuzun vizyonu doğrultusunda şekillenmektedir.</p>
              </div>
            </div>

            <aside style={{ position: 'sticky', top: '100px' }}>
              <div className="card" style={{ padding: 'var(--space-6)', border: '2px solid var(--color-primary-50)' }}>
                <h3 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-6)', color: 'var(--color-primary)' }}>Komisyon Bilgileri</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-50)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Settings size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Tür</div>
                      <div style={{ fontWeight: 600 }}>Çalışma Komisyonu</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-50)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Users size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Katılım</div>
                      <div style={{ fontWeight: 600 }}>Üyelere Açık</div>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 'var(--space-8)', paddingTop: 'var(--space-6)', borderTop: '1px solid var(--color-border)' }}>
                  <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
                    Komisyonda görev almak veya fikirlerinizi sunmak için:
                  </p>
                  <Link href="/iletisim" className="btn btn--primary btn--full">
                    Bizimle İletişime Geçin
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
