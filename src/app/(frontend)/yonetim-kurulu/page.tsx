import { Metadata } from 'next';
import { User } from 'lucide-react';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {

  title: 'Yönetim Kurulu',
  description: 'İSTOKDEF Yönetim Kurulu üyeleri, başkan ve yönetim kadrosu.',
};

export default async function BoardPage() {
  const boardMembers = await prisma.boardMember.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' }
  });

  const president = boardMembers.find(m => m.title.toLowerCase().includes('başkan') && !m.title.toLowerCase().includes('yardımcısı'));
  const others = boardMembers.filter(m => m.id !== president?.id);

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header__title">Yönetim Kurulu</h1>
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span><span>Yönetim Kurulu</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {boardMembers.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-12)' }}>
              Yönetim kurulu üyeleri yakında eklenecektir.
            </div>
          ) : (
            <>
              {/* President Card - Large */}
              {president && (
                <div style={{ maxWidth: 500, margin: '0 auto var(--space-16)' }}>
                  <Link href={`/yonetim-kurulu/${president.id}`} style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ textAlign: 'center', transition: 'transform 0.3s ease', cursor: 'pointer' }}>
                      <div style={{
                        width: '100%', aspectRatio: '1/1',
                        background: president.photo ? `url(${president.photo}) center/cover` : 'linear-gradient(135deg, var(--color-primary), var(--color-primary-light))',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                      }}>
                        {!president.photo && (
                          <div style={{
                            width: 120, height: 120, borderRadius: 'var(--radius-full)',
                            background: 'rgba(255,255,255,0.2)', display: 'flex',
                            alignItems: 'center', justifyContent: 'center',
                          }}>
                            <User size={56} style={{ color: 'rgba(255,255,255,0.8)' }} />
                          </div>
                        )}
                      </div>
                      <div className="card__body" style={{ padding: '2rem' }}>
                        <div className="card__badge" style={{ 
                          marginBottom: 'var(--space-3)', background: 'var(--color-accent)',
                          color: 'var(--color-primary-dark)', display: 'inline-block'
                        }}>
                          {president.title}
                        </div>
                        <h2 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-3)' }}>
                          {president.fullName}
                        </h2>
                        {president.bio && (
                          <p style={{ fontSize: 'var(--font-size-sm)', lineHeight: 1.7, color: 'var(--color-text-secondary)', marginBottom: 0 }}>
                            {president.bio.substring(0, 150)}...
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </div>
              )}


              {/* Other Members */}
              {others.length > 0 && (
                <>
                  <div className="section-header">
                    <h2 className="section-title">Yönetim Kurulu Üyeleri</h2>
                  </div>
                  <div className="grid grid--3">
                    {others.map((member, i) => (
                      <Link key={member.id} href={`/yonetim-kurulu/${member.id}`} style={{ textDecoration: 'none' }}>
                        <div className="card h-100" style={{ textAlign: 'center', transition: 'transform 0.3s ease', cursor: 'pointer' }}>
                          <div style={{
                            width: '100%', aspectRatio: '1/1',
                            background: member.photo ? `url(${member.photo}) center/cover` : `linear-gradient(${135 + i * 15}deg, var(--color-primary-50), var(--color-primary-100))`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                          }}>
                            {!member.photo && (
                              <div style={{
                                width: 80, height: 80, borderRadius: 'var(--radius-full)',
                                background: 'rgba(27,67,50,0.1)', display: 'flex',
                                alignItems: 'center', justifyContent: 'center',
                              }}>
                                <User size={36} style={{ color: 'var(--color-primary-lighter)' }} />
                              </div>
                            )}
                          </div>
                          <div className="card__body">
                            <h3 className="card__title" style={{ textAlign: 'center' }}>{member.fullName}</h3>
                            <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)', fontWeight: 600, textAlign: 'center', marginBottom: 0 }}>
                              {member.title}
                            </p>
                          </div>
                        </div>
                      </Link>
                    ))}

                  </div>
                </>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}

