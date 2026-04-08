import { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { Settings, ArrowRight, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Komisyonlar',
  description: 'İSTOKDEF komisyonları, çalışma grupları ve komisyon üyeleri.',
};

export default async function CommissionsPage() {
  const commissions = await prisma.commission.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' }
  });

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header__title">Komisyonlar</h1>
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span><span>Komisyonlar</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {commissions.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-12)' }}>
              Komisyon bilgileri yakında eklenecektir.
            </div>
          ) : (
            <div className="grid grid--3">
              {commissions.map((item, i) => (
                <Link key={item.id} href={`/komisyonlar/${item.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card">
                    <div style={{
                      aspectRatio: '16/9',
                      background: item.image ? `url(${item.image}) center/cover` : `linear-gradient(${135 + i * 25}deg, var(--color-primary-50), var(--color-primary-100))`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {!item.image && <Settings size={40} style={{ color: 'var(--color-primary-lighter)', opacity: 0.4 }} />}
                    </div>
                    <div className="card__body">
                      <h3 className="card__title">{item.name}</h3>
                      <p className="card__text">{item.description}</p>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
                        <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          İncele <ArrowRight size={14} />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

