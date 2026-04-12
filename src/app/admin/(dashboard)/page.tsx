import { prisma } from '@/lib/prisma';
import { Users, FileText, Megaphone, Calendar } from 'lucide-react';
import Link from 'next/link';

export default async function AdminDashboardPage() {
  // Fetch some stats for the dashboard
  const userCount = await prisma.user.count();
  const announcementCount = await prisma.announcement.count();
  const eventCount = await prisma.event.count();
  const districtCount = await prisma.district.count();

  // Fetch recent content
  const recentAnnouncements = await prisma.announcement.findMany({
    orderBy: { createdAt: 'desc' },
    take: 5,
  });

  const upcomingEvents = await prisma.event.findMany({
    where: { eventDate: { gte: new Date() } },
    orderBy: { eventDate: 'asc' },
    take: 5,
  });

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Dashboard</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Sistem özetine ve son aktivitelere buradan ulaşabilirsiniz.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid--4" style={{ marginBottom: 'var(--space-10)' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: 'var(--color-primary-50)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Users size={24} />
          </div>
          <div>
            <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800 }}>{userCount}</div>
            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Sistem Kullanıcısı</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: '#e0f2fe', color: '#0284c7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Megaphone size={24} />
          </div>
          <div>
            <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800 }}>{announcementCount}</div>
            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Toplam Duyuru</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: '#fef08a', color: '#ca8a04', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Calendar size={24} />
          </div>
          <div>
            <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800 }}>{eventCount}</div>
            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Toplam Etkinlik</div>
          </div>
        </div>

        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-md)', background: '#fce7f3', color: '#db2777', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <FileText size={24} />
          </div>
          <div>
            <div style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 800 }}>{districtCount}</div>
            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)' }}>Kayıtlı İlçe</div>
          </div>
        </div>
      </div>

      <div className="grid grid--2">
        {/* Recent Announcements */}
        <div className="card" style={{ padding: 0 }}>
          <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 'var(--font-size-lg)', margin: 0 }}>Son Duyurular</h3>
            <Link href="/admin/duyurular" style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 500 }}>
              Tümünü Gör
            </Link>
          </div>
          <div style={{ padding: 'var(--space-4) var(--space-6)' }}>
            {recentAnnouncements.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>Henüz duyuru bulunmuyor.</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {recentAnnouncements.map(ann => (
                  <li key={ann.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                      <div style={{ fontWeight: 500, marginBottom: '2px' }}>{ann.title}</div>
                      <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{new Date(ann.createdAt).toLocaleDateString('tr-TR')}</div>
                    </div>
                    <span className={`badge ${ann.status === 'published' ? 'badge--success' : 'badge--warning'}`}>
                      {ann.status === 'published' ? 'Yayında' : 'Taslak'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="card" style={{ padding: 0 }}>
          <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 'var(--font-size-lg)', margin: 0 }}>Yaklaşan Etkinlikler</h3>
            <Link href="/admin/etkinlikler" style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)', textDecoration: 'none', fontWeight: 500 }}>
              Tümünü Gör
            </Link>
          </div>
          <div style={{ padding: 'var(--space-4) var(--space-6)' }}>
            {upcomingEvents.length === 0 ? (
              <p style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>Yaklaşan etkinlik bulunmuyor.</p>
            ) : (
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                {upcomingEvents.map(ev => (
                  <li key={ev.id} style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center' }}>
                    <div style={{ background: 'var(--color-bg-alt)', padding: 'var(--space-2)', borderRadius: 'var(--radius-md)', textAlign: 'center', minWidth: '60px' }}>
                      <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800, color: 'var(--color-primary)', lineHeight: 1 }}>{new Date(ev.eventDate).getDate()}</div>
                      <div style={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 600 }}>{new Date(ev.eventDate).toLocaleDateString('tr-TR', { month: 'short' })}</div>
                    </div>
                    <div>
                      <div style={{ fontWeight: 500, marginBottom: '2px' }}>{ev.title}</div>
                      <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>{ev.location} - {ev.eventTime}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
