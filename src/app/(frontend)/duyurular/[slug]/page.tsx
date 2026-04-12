import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Clock, User, ArrowLeft, Megaphone } from 'lucide-react';
import Link from 'next/link';

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const announcement = await prisma.announcement.findUnique({
    where: { slug: params.slug },
  });

  if (!announcement) return { title: 'Duyuru Bulunamadı' };

  return {
    title: announcement.title,
    description: announcement.summary,
  };
}

export default async function AnnouncementDetailPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const announcement = await prisma.announcement.findUnique({
    where: { slug: params.slug },
    include: { author: true }
  });

  if (!announcement || announcement.status !== 'published') notFound();

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span>
            <Link href="/duyurular">Duyurular</Link><span>/</span>
            <span>{announcement.title}</span>
          </div>
          <h1 className="page-header__title" style={{ marginTop: 'var(--space-4)' }}>{announcement.title}</h1>
          
          <div style={{ display: 'flex', gap: 'var(--space-6)', marginTop: 'var(--space-6)', color: 'rgba(255,255,255,0.8)', fontSize: 'var(--font-size-sm)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Clock size={16} />
              {new Date(announcement.publishDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={16} />
              {announcement.author?.name || 'İSTOKDEF'}
            </span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: '800px' }}>
          <Link href="/duyurular" className="btn btn--outline btn--sm" style={{ marginBottom: 'var(--space-8)' }}>
            <ArrowLeft size={16} /> Tüm Duyurulara Dön
          </Link>

          {announcement.coverImage && (
            <div style={{ marginBottom: 'var(--space-8)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
              <img src={announcement.coverImage} alt={announcement.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
            </div>
          )}

          <div className="content" style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--color-text-main)' }}>
            {announcement.summary && (
              <p style={{ fontWeight: 600, fontSize: '1.2rem', marginBottom: 'var(--space-8)', color: 'var(--color-primary-dark)' }}>
                {announcement.summary}
              </p>
            )}
            
            <div style={{ whiteSpace: 'pre-wrap' }}>
              {announcement.content}
            </div>
          </div>
          
          <div style={{ 
            marginTop: 'var(--space-12)', padding: 'var(--space-8)', 
            background: 'var(--color-bg-alt)', borderRadius: 'var(--radius-lg)',
            display: 'flex', alignItems: 'center', gap: 'var(--space-6)' 
          }}>
            <div style={{ 
              width: '60px', height: '60px', borderRadius: 'var(--radius-full)', 
              background: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white'
            }}>
              <Megaphone size={30} />
            </div>
            <div>
              <h4 style={{ margin: 0, fontSize: 'var(--font-size-lg)' }}>İSTOKDEF Medya Birimi</h4>
              <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                Bu duyuru federasyon yönetim kurulu kararınca yayınlanmıştır.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
