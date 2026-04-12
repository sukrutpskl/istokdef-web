import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { SITE_NAME, SITE_FULL_NAME } from '@/lib/constants';
import { 
  Calendar, Users, MapPin, Award, ArrowRight, 
  Clock, ChevronRight, Image as ImageIcon, Megaphone 
} from 'lucide-react';

/* ─── Hero Section ─── */
async function HeroSection() {
  const slides = await prisma.heroSlide.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: 'asc' }
  });

  if (slides.length > 0) {
    return (
      <section className="hero-slider">
        {slides.map((slide, i) => (
          <div key={slide.id} className="hero-slide" style={{ 
            display: i === 0 ? 'flex' : 'none', // Simple implementation, first slide visible
            background: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${slide.image}) center/cover`
          }}>
            <div className="hero__content">
              <h1 className="hero__title">{slide.title}</h1>
              {slide.subtitle && <p className="hero__subtitle">{slide.subtitle}</p>}
              <div className="hero__actions">
                <Link href={slide.buttonUrl || '/'} className="btn btn--accent btn--lg">
                  {slide.buttonText || 'Detaylı Bilgi'}
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        ))}
        {/* Note: In a real app, you'd add JS for auto-sliding */}
      </section>
    );
  }

  return (
    <section className="hero">
      <div className="hero__overlay" />
      <div className="hero__content">
        <div className="hero__badge">
          <Award size={16} />
          <span>Kuruluş: 2024</span>
        </div>
        <h1 className="hero__title">
          <span>{SITE_NAME}</span>
          <br />
          Hemşehrilerimizin Buluşma Noktası
        </h1>
        <p className="hero__subtitle">
          {SITE_FULL_NAME} olarak Tokat kültürünü yaşatıyor, 
          hemşehrilerimizi bir araya getiriyor, birlik ve dayanışma ruhuyla çalışıyoruz.
        </p>
        <div className="hero__actions">
          <Link href="/hakkimizda" className="btn btn--accent btn--lg">
            Hakkımızda
            <ArrowRight size={18} />
          </Link>
          <Link href="/iletisim" className="btn btn--outline btn--lg" style={{ borderColor: 'rgba(255,255,255,0.4)', color: 'white' }}>
            İletişim
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Stats Section ─── */
async function StatsSection() {
  const memberCount = await prisma.boardMember.count({ where: { isActive: true } });
  const announcementCount = await prisma.announcement.count({ where: { status: 'published' } });
  const eventCount = await prisma.event.count();
  const districtCount = await prisma.district.count({ where: { isActive: true } });

  const stats = [
    { icon: <Users size={24} />, number: String(memberCount), label: 'Yönetim Kurulu', href: '/yonetim-kurulu' },
    { icon: <Megaphone size={24} />, number: String(announcementCount), label: 'Duyuru', href: '/duyurular' },
    { icon: <Calendar size={24} />, number: String(eventCount), label: 'Etkinlik', href: '/etkinlikler' },
    { icon: <MapPin size={24} />, number: String(districtCount), label: 'Tokat İlçesi', href: '/ilceler' },
  ];

  return (
    <section className="section">
      <div className="container">
        <div className="stats">
          {stats.map((stat, i) => (
            <Link key={i} href={stat.href} className="stat-card" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="stat-card__icon">{stat.icon}</div>
              <div className="stat-card__number">{stat.number}</div>
              <div className="stat-card__label">{stat.label}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── About Preview ─── */
function AboutPreview() {
  return (
    <section className="section section--alt">
      <div className="container">
        <div className="grid grid--2" style={{ gap: '4rem', alignItems: 'center' }}>
          <div>
            <div className="section-header" style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
              <h2 className="section-title" style={{ fontSize: 'var(--font-size-3xl)' }}>
                {SITE_NAME} Hakkında
              </h2>
            </div>
            <p style={{ fontSize: 'var(--font-size-base)', lineHeight: 1.8, color: 'var(--color-text-secondary)', marginBottom: '1rem' }}>
              {SITE_FULL_NAME}, Tokat ili ve ilçelerinden İstanbul&apos;a göç etmiş hemşehrilerimizin 
              bir araya gelerek oluşturdukları güçlü bir sivil toplum kuruluşudur.
            </p>
            <p style={{ fontSize: 'var(--font-size-base)', lineHeight: 1.8, color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
              Amacımız; hemşehrilerimiz arasında birlik, beraberlik ve dayanışmayı güçlendirmek, 
              Tokat kültürünü ve değerlerini yaşatmak, sosyal ve kültürel etkinlikler düzenleyerek 
              topluma katkıda bulunmaktır.
            </p>
            <Link href="/hakkimizda" className="btn btn--primary">
              Daha Fazla Bilgi
              <ArrowRight size={16} />
            </Link>
          </div>
          <div style={{ 
            background: 'linear-gradient(135deg, var(--color-primary-50), var(--color-primary-100))', 
            borderRadius: 'var(--radius-xl)', 
            padding: '3rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '350px',
          }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ 
                fontSize: '4rem', fontWeight: 800, color: 'var(--color-primary)',
                lineHeight: 1, marginBottom: '0.5rem'
              }}>
                İSTOKDEF
              </div>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-primary-light)', fontWeight: 500 }}>
                Birlik ve Beraberlik
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Announcements Section ─── */
async function AnnouncementsSection() {
  const announcements = await prisma.announcement.findMany({
    where: { status: 'published' },
    orderBy: { publishDate: 'desc' },
    take: 3
  });

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Son Duyurular</h2>
          <p className="section-subtitle">Federasyonumuzdan en güncel haberler ve duyurular</p>
        </div>

        <div className="grid grid--3">
          {announcements.length === 0 ? (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-8)' }}>Henüz duyuru yayınlanmadı.</div>
          ) : (
            announcements.map((item) => (
              <Link key={item.id} href={`/duyurular/${item.slug}`} style={{ textDecoration: 'none' }}>
                <article className="card">
                  <div style={{ 
                    aspectRatio: '16/9', 
                    background: item.coverImage ? `url(${item.coverImage}) center/cover` : 'linear-gradient(135deg, var(--color-primary-50), var(--color-primary-100))',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {!item.coverImage && <Megaphone size={40} style={{ color: 'var(--color-primary-lighter)', opacity: 0.5 }} />}
                  </div>
                  <div className="card__body">
                    <div className="card__meta" style={{ marginBottom: '0.5rem' }}>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Clock size={12} />
                        {new Date(item.publishDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                      </span>
                    </div>
                    <h3 className="card__title">{item.title}</h3>
                    <p className="card__text">{item.summary}</p>
                    <span style={{ 
                      fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'var(--color-primary)',
                      display: 'inline-flex', alignItems: 'center', gap: '4px',
                    }}>
                      Devamını Oku <ChevronRight size={14} />
                    </span>
                  </div>
                </article>
              </Link>
            ))
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: 'var(--space-10)' }}>
          <Link href="/duyurular" className="btn btn--outline">
            Tüm Duyurular
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Events Section ─── */
async function EventsSection() {
  const now = new Date();
  const events = await prisma.event.findMany({
    where: {
      eventDate: {
        gte: now
      }
    },
    orderBy: { eventDate: 'asc' },
    take: 2
  });


  return (
    <section className="section section--alt">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Yaklaşan Etkinlikler</h2>
          <p className="section-subtitle">Takvimimizdeki yaklaşan buluşmalar ve organizasyonlar</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: 'var(--space-6)' }}>
          {events.length === 0 ? (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-8)' }}>Yaklaşan etkinlik bulunmuyor.</div>
          ) : (
            events.map((event) => {
              const eventDate = new Date(event.eventDate);
              return (
                <Link key={event.id} href={`/etkinlikler/${event.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card" style={{ display: 'flex', overflow: 'hidden' }}>
                    <div style={{
                      width: '100px', background: 'var(--color-primary)', display: 'flex', flexDirection: 'column',
                      alignItems: 'center', justifyContent: 'center', padding: 'var(--space-4)', flexShrink: 0,
                    }}>
                      <span style={{ fontSize: 'var(--font-size-3xl)', fontWeight: 800, color: 'white', lineHeight: 1 }}>
                        {eventDate.getDate()}
                      </span>
                      <span style={{ fontSize: 'var(--font-size-sm)', color: 'rgba(255,255,255,0.8)', fontWeight: 600, textTransform: 'uppercase' }}>
                        {eventDate.toLocaleDateString('tr-TR', { month: 'short' })}
                      </span>
                      <span style={{ fontSize: 'var(--font-size-xs)', color: 'rgba(255,255,255,0.6)', marginTop: '2px' }}>
                        {eventDate.getFullYear()}
                      </span>
                    </div>
                    <div className="card__body" style={{ flex: 1 }}>
                      <h3 className="card__title" style={{ marginBottom: 'var(--space-3)' }}>{event.title}</h3>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Clock size={14} /> {event.eventTime}
                        </span>
                        <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <MapPin size={14} /> {event.location}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: 'var(--space-10)' }}>
          <Link href="/etkinlikler" className="btn btn--outline">
            Tüm Etkinlikler
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Gallery Preview ─── */
async function GalleryPreview() {
  const albums = await prisma.photoAlbum.findMany({
    where: { isPublished: true },
    orderBy: { createdAt: 'desc' },
    take: 6
  });

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Fotoğraf Galerisi</h2>
          <p className="section-subtitle">Etkinliklerimizden ve buluşmalarımızdan kareler</p>
        </div>

        <div className="grid grid--3" style={{ gap: 'var(--space-4)' }}>
          {albums.length === 0 ? (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-8)' }}>Henüz fotoğraf eklenmedi.</div>
          ) : (
            albums.map((album) => (
              <Link key={album.id} href={`/galeri/${album.slug}`} style={{
                aspectRatio: '4/3',
                background: album.coverImage ? `url(${album.coverImage}) center/cover` : `linear-gradient(135deg, var(--color-primary-50), var(--color-primary-100))`,
                borderRadius: 'var(--radius-lg)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all var(--transition-base)',
                overflow: 'hidden',
                position: 'relative'
              }}>
                {!album.coverImage && <ImageIcon size={32} style={{ color: 'var(--color-primary-lighter)', opacity: 0.4 }} />}
                <div style={{ 
                  position: 'absolute', bottom: 0, left: 0, right: 0, padding: 'var(--space-3)', 
                  background: 'linear-gradient(transparent, rgba(0,0,0,0.7))', color: 'white',
                  fontSize: 'var(--font-size-sm)', fontWeight: 500
                }}>
                  {album.title}
                </div>
              </Link>
            ))
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: 'var(--space-10)' }}>
          <Link href="/galeri" className="btn btn--outline">
            Tüm Galeri
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ─── Main Page ─── */
export default async function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutPreview />
      <AnnouncementsSection />
      <EventsSection />
      <GalleryPreview />
    </>
  );
}
