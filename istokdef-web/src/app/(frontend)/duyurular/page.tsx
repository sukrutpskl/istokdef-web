import { Metadata } from 'next';
import Link from 'next/link';
import { Clock, ChevronRight, Megaphone } from 'lucide-react';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = {
  title: 'Duyurular',
  description: 'İSTOKDEF duyuruları, haberler ve güncel gelişmeler.',
};

export default async function AnnouncementsPage() {
  const announcements = await prisma.announcement.findMany({
    where: { status: 'published' },
    orderBy: { publishDate: 'desc' }
  });

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header__title">Duyurular</h1>
          <div className="page-header__breadcrumb">
            <a href="/">Ana Sayfa</a><span>/</span><span>Duyurular</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {announcements.length === 0 ? (
              <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-12)' }}>
                Yayınlanmış duyuru bulunmuyor.
              </div>
            ) : (
              announcements.map((item) => (
                <Link key={item.id} href={`/duyurular/${item.slug}`} style={{ textDecoration: 'none' }}>
                  <article className="card">
                    <div style={{
                      aspectRatio: '16/9',
                      background: item.coverImage 
                        ? `url(${item.coverImage}) center/cover` 
                        : (item.isFeatured ? 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))' : 'linear-gradient(135deg, var(--color-primary-50), var(--color-primary-100))'),
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      position: 'relative',
                    }}>
                      {!item.coverImage && <Megaphone size={36} style={{ color: item.isFeatured ? 'rgba(255,255,255,0.4)' : 'var(--color-primary-lighter)', opacity: item.isFeatured ? 1 : 0.4 }} />}
                      {item.isFeatured && (
                        <span style={{
                          position: 'absolute', top: 12, right: 12,
                          background: 'var(--color-accent)', color: 'var(--color-primary-dark)',
                          padding: '2px 10px', borderRadius: 'var(--radius-full)',
                          fontSize: 'var(--font-size-xs)', fontWeight: 700,
                        }}>
                          Öne Çıkan
                        </span>
                      )}
                    </div>
                    <div className="card__body">
                      <div className="card__meta" style={{ marginBottom: 'var(--space-2)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Clock size={12} />
                          {new Date(item.publishDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </span>
                      </div>
                      <h3 className="card__title">{item.title}</h3>
                      <p className="card__text">{item.summary}</p>
                      <span style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        Devamını Oku <ChevronRight size={14} />
                      </span>
                    </div>
                  </article>
                </Link>
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}

