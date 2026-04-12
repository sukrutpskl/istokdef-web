import { Metadata } from 'next';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { MapPin, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'İlçeler',
  description: 'Tokat ili ilçeleri hakkında bilgiler ve ilçe temsilcilikleri.',
};

export default async function DistrictsPage() {
  const districts = await prisma.district.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' }
  });

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header__title">Tokat İlçeleri</h1>
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span><span>İlçeler</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">İlçelerimiz</h2>
            <p className="section-subtitle">Tokat ilinin ilçeleri ve temsilcilikleri</p>
          </div>

          {districts.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-12)' }}>
              İlçe bilgileri yakında eklenecektir.
            </div>
          ) : (
            <div className="grid grid--3">
              {districts.map((district, i) => (
                <Link key={district.id} href={`/ilceler/${district.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ textAlign: 'center' }}>
                    <div style={{
                      aspectRatio: '16/9',
                      background: district.image ? `url(${district.image}) center/cover` : `linear-gradient(${120 + i * 20}deg, var(--color-primary-50), var(--color-primary-100))`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {!district.image && <MapPin size={36} style={{ color: 'var(--color-primary-lighter)', opacity: 0.5 }} />}
                    </div>
                    <div className="card__body">
                      <h3 className="card__title" style={{ textAlign: 'center', fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-2)' }}>
                        {district.name}
                      </h3>
                      {district.representative && (
                        <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', marginBottom: 'var(--space-4)' }}>
                          Bşk: {district.representative}
                        </p>
                      )}
                      <span style={{
                        fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-primary)',
                        display: 'inline-flex', alignItems: 'center', gap: '4px',
                      }}>
                        İncele <ArrowRight size={14} />
                      </span>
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

