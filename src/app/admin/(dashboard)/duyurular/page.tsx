import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Edit } from 'lucide-react';
import { deleteAnnouncement } from './actions';
import DeleteButton from '@/components/admin/DeleteButton';

export default async function AnnouncementsAdminPage() {
  const announcements = await prisma.announcement.findMany({
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Duyurular Yönetimi</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Sistemdeki tüm duyuruları buradan yönetebilirsiniz.</p>
        </div>
        <Link href="/admin/duyurular/yeni" className="btn btn--primary">
          <Plus size={18} /> Yeni Duyuru Ekle
        </Link>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
                <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Başlık</th>
                <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Tarih</th>
                <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Durum</th>
                <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Öne Çıkan</th>
                <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600, textAlign: 'right' }}>İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {announcements.length === 0 ? (
                <tr>
                  <td colSpan={5} style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                    Henüz kayıtlı bir duyuru bulunmuyor.
                  </td>
                </tr>
              ) : (
                announcements.map((ann) => (
                  <tr key={ann.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 500 }}>
                      <Link href={`/duyurular/${ann.slug}`} target="_blank" style={{ color: 'var(--color-text)', textDecoration: 'none' }}>
                        {ann.title}
                      </Link>
                    </td>
                    <td style={{ padding: 'var(--space-4) var(--space-6)', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>
                      {new Date(ann.publishDate).toLocaleDateString('tr-TR')}
                    </td>
                    <td style={{ padding: 'var(--space-4) var(--space-6)' }}>
                      <span className={`badge ${ann.status === 'published' ? 'badge--success' : 'badge--warning'}`}>
                        {ann.status === 'published' ? 'Yayında' : 'Taslak'}
                      </span>
                    </td>
                    <td style={{ padding: 'var(--space-4) var(--space-6)' }}>
                      {ann.isFeatured ? (
                        <span className="badge badge--info">Evet</span>
                      ) : (
                        <span style={{ color: 'var(--color-text-muted)', fontSize: 'var(--font-size-sm)' }}>Hayır</span>
                      )}
                    </td>
                    <td style={{ padding: 'var(--space-4) var(--space-6)', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'flex-end' }}>
                        <Link href={`/admin/duyurular/${ann.id}`} className="btn btn--outline btn--sm" style={{ padding: '0.3rem 0.5rem' }}>
                          <Edit size={16} />
                        </Link>
                        <form action={async () => {
                          'use server';
                          await deleteAnnouncement(ann.id);
                        }}>
                          <DeleteButton message="Bu duyuruyu silmek istediğinize emin misiniz?" />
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
