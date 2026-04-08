import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Edit } from 'lucide-react';
import { deleteEvent } from './actions';
import DeleteButton from '@/components/admin/DeleteButton';

export default async function EventsAdminPage() {
  const events = await prisma.event.findMany({
    orderBy: { eventDate: 'desc' },
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Etkinlik Yönetimi</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Dernek takvimindeki etkinlikleri buradan yönetebilirsiniz.</p>
        </div>
        <Link href="/admin/etkinlikler/yeni" className="btn btn--primary">
          <Plus size={18} /> Yeni Etkinlik Ekle
        </Link>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
                <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Etkinlik Adı</th>
                <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Tarih / Saat</th>
                <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Konum</th>
                <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Durum</th>
                <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600, textAlign: 'right' }}>İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {events.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    Henüz kayıtlı bir etkinlik bulunmuyor.
                  </td>
                </tr>
              ) : (
                events.map((ev) => (
                  <tr key={ev.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 500 }}>
                      <Link href={`/etkinlikler/${ev.slug}`} target="_blank" style={{ color: 'var(--color-text)', textDecoration: 'none' }}>
                        {ev.title}
                      </Link>
                    </td>
                    <td style={{ padding: 'var(--space-4) var(--space-6)' }}>
                      <div style={{ color: 'var(--color-text)', fontSize: 'var(--font-size-sm)' }}>{new Date(ev.eventDate).toLocaleDateString('tr-TR')}</div>
                      <div style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-xs)' }}>{ev.eventTime}</div>
                    </td>
                    <td style={{ padding: 'var(--space-4) var(--space-6)', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                      {ev.location}
                    </td>
                    <td style={{ padding: 'var(--space-4) var(--space-6)' }}>
                      <span className={`badge ${ev.status === 'upcoming' ? 'badge--success' : 'badge--info'}`}>
                        {ev.status === 'upcoming' ? 'Yaklaşan' : 'Geçmiş'}
                      </span>
                    </td>
                    <td style={{ padding: 'var(--space-4) var(--space-6)', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'flex-end' }}>
                        <Link href={`/admin/etkinlikler/${ev.id}`} className="btn btn--outline btn--sm" style={{ padding: '0.3rem 0.5rem' }}>
                          <Edit size={16} />
                        </Link>
                        <form action={async () => {
                          'use server';
                          await deleteEvent(ev.id);
                        }}>
                          <DeleteButton message="Bu etkinliği silmek istediğinize emin misiniz?" />
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
