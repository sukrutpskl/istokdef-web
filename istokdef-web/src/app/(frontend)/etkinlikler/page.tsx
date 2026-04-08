import { Metadata } from 'next';
import Link from 'next/link';
import { Calendar, Clock, MapPin, ChevronRight } from 'lucide-react';
import { prisma } from '@/lib/prisma';

export const metadata: Metadata = {
  title: 'Etkinlikler',
  description: 'İSTOKDEF etkinlikleri, yaklaşan buluşmalar ve geçmiş organizasyonlar.',
};

export default async function EventsPage() {
  const events = await prisma.event.findMany();

  const now = new Date();
  const upcoming = events
    .filter(e => new Date(e.eventDate) >= now)
    .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());
    
  const past = events
    .filter(e => new Date(e.eventDate) < now)
    .sort((a, b) => new Date(b.eventDate).getTime() - new Date(a.eventDate).getTime());


  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header__title">Etkinlikler</h1>
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span><span>Etkinlikler</span>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Yaklaşan Etkinlikler</h2>
          </div>
          
          {upcoming.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-8)' }}>
              Yayında olan yaklaşan etkinlik bulunmuyor.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
              {upcoming.map((event) => {
                const d = new Date(event.eventDate);
                return (
                  <Link key={event.id} href={`/etkinlikler/${event.slug}`} style={{ textDecoration: 'none' }}>
                    <div className="card" style={{ display: 'flex', overflow: 'hidden' }}>
                      <div style={{
                        width: 120, background: 'var(--color-primary)', display: 'flex', flexDirection: 'column',
                        alignItems: 'center', justifyContent: 'center', padding: 'var(--space-6)', flexShrink: 0,
                      }}>
                        <span style={{ fontSize: 'var(--font-size-4xl)', fontWeight: 800, color: 'white', lineHeight: 1 }}>{d.getDate()}</span>
                        <span style={{ fontSize: 'var(--font-size-base)', color: 'rgba(255,255,255,0.8)', fontWeight: 600, textTransform: 'uppercase' }}>
                          {d.toLocaleDateString('tr-TR', { month: 'short' })}
                        </span>
                        <span style={{ fontSize: 'var(--font-size-sm)', color: 'rgba(255,255,255,0.6)' }}>{d.getFullYear()}</span>
                      </div>

                      {event.coverImage && (
                        <div style={{ width: '200px', flexShrink: 0, display: { sm: 'block', xs: 'none' } as any }}>
                          <img src={event.coverImage} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                      )}

                      <div className="card__body" style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div>
                          <h3 className="card__title" style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-3)' }}>{event.title}</h3>
                          <div style={{ display: 'flex', gap: 'var(--space-6)', flexWrap: 'wrap' }}>
                            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                              <Clock size={14} /> {event.eventTime}
                            </span>
                            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                              <MapPin size={14} /> {event.location}
                            </span>
                          </div>
                        </div>
                        <ChevronRight size={20} style={{ color: 'var(--color-text-muted)', flexShrink: 0 }} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Past Events */}
      <section className="section section--alt">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Geçmiş Etkinlikler</h2>
          </div>
          
          {past.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-8)' }}>
              Geçmiş etkinlik kaydı bulunmuyor.
            </div>
          ) : (
            <div className="grid grid--3">
              {past.map((event) => (
                <Link key={event.id} href={`/etkinlikler/${event.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card">
                    <div style={{
                      aspectRatio: '16/9', 
                      background: event.coverImage ? `url(${event.coverImage}) center/cover` : 'linear-gradient(135deg, var(--color-bg-alt), var(--color-border-light))',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      {!event.coverImage && <Calendar size={36} style={{ color: 'var(--color-text-muted)', opacity: 0.4 }} />}
                    </div>
                    <div className="card__body">
                      <div className="card__meta" style={{ marginBottom: 'var(--space-2)' }}>
                        <span className="badge badge--info">{new Date(event.eventDate).toLocaleDateString('tr-TR')}</span>
                      </div>
                      <h3 className="card__title">{event.title}</h3>
                      <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                        <MapPin size={12} /> {event.location}
                      </p>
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

