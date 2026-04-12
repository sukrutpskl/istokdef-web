import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { Calendar, Clock, MapPin, ArrowLeft, Share2 } from 'lucide-react';
import Link from 'next/link';

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const event = await prisma.event.findUnique({
    where: { slug: params.slug },
  });

  if (!event) return { title: 'Etkinlik Bulunamadı' };

  return {
    title: event.title,
    description: event.description.substring(0, 160),
  };
}

export default async function EventDetailPage(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  const event = await prisma.event.findUnique({
    where: { slug: params.slug },
  });

  if (!event) notFound();

  const eventDate = new Date(event.eventDate);

  return (
    <>
      <div className="page-header">
        <div className="container">
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span>
            <Link href="/etkinlikler">Etkinlikler</Link><span>/</span>
            <span>{event.title}</span>
          </div>
          <h1 className="page-header__title" style={{ marginTop: 'var(--space-4)' }}>{event.title}</h1>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid--3" style={{ gap: 'var(--space-10)', alignItems: 'flex-start' }}>
            <div style={{ gridColumn: 'span 2' }}>
              <Link href="/etkinlikler" className="btn btn--outline btn--sm" style={{ marginBottom: 'var(--space-8)' }}>
                <ArrowLeft size={16} /> Tüm Etkinliklere Dön
              </Link>

              {event.coverImage && (
                <div style={{ marginBottom: 'var(--space-8)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', boxShadow: 'var(--shadow-lg)' }}>
                  <img src={event.coverImage} alt={event.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
                </div>
              )}

              <div className="content" style={{ fontSize: '1.1rem', lineHeight: 1.8, color: 'var(--color-text-main)' }}>
                <div style={{ whiteSpace: 'pre-wrap' }}>
                  {event.description}
                </div>
              </div>
            </div>

            <aside style={{ position: 'sticky', top: '100px' }}>
              <div className="card" style={{ padding: 'var(--space-6)', border: '2px solid var(--color-primary-50)' }}>
                <h3 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-6)', color: 'var(--color-primary)' }}>Etkinlik Bilgileri</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-50)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Calendar size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Tarih</div>
                      <div style={{ fontWeight: 600 }}>{eventDate.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' })}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-50)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Clock size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Saat</div>
                      <div style={{ fontWeight: 600 }}>{event.eventTime}</div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-50)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Konum</div>
                      <div style={{ fontWeight: 600 }}>{event.location}</div>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: 'var(--space-8)', paddingTop: 'var(--space-6)', borderTop: '1px solid var(--color-border)' }}>
                  <button className="btn btn--primary btn--full" style={{ marginBottom: 'var(--space-4)' }}>
                    Takvime Ekle
                  </button>
                  <button className="btn btn--outline btn--full">
                    <Share2 size={16} /> Paylaş
                  </button>
                </div>
              </div>
              
              <div className="card" style={{ marginTop: 'var(--space-6)', background: 'var(--color-primary-dark)', color: 'white' }}>
                <div className="card__body">
                  <h4 style={{ color: 'var(--color-accent)', marginBottom: 'var(--space-2)' }}>Sorunuz mu var?</h4>
                  <p style={{ fontSize: 'var(--font-size-sm)', opacity: 0.9, marginBottom: 'var(--space-4)' }}>
                    Etkinlik hakkında daha fazla bilgi almak için bizimle iletişime geçebilirsiniz.
                  </p>
                  <Link href="/iletisim" className="btn btn--accent btn--sm">İletişime Geç</Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
