import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Edit } from 'lucide-react';
import DeleteButton from '@/components/admin/DeleteButton';
import { deleteCommission } from './actions';

export default async function CommissionsAdminPage() {
  const commissions = await prisma.commission.findMany({ orderBy: { sortOrder: 'asc' } });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Komisyonlar Yönetimi</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Dernek komisyonlarını buradan yönetebilirsiniz.</p>
        </div>
        <Link href="/admin/komisyonlar/yeni" className="btn btn--primary"><Plus size={18} /> Yeni Komisyon Ekle</Link>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Sıra</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Komisyon Adı</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Açıklama</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Durum</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600, textAlign: 'right' }}>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {commissions.length === 0 ? (
              <tr><td colSpan={5} style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--color-text-muted)' }}>Kayıtlı komisyon bulunmuyor.</td></tr>
            ) : (
              commissions.map((c) => (
                <tr key={c.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: 'var(--space-4) var(--space-6)' }}><span className="badge badge--info">{c.sortOrder}</span></td>
                  <td style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 500 }}>{c.name}</td>
                  <td style={{ padding: 'var(--space-4) var(--space-6)', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', maxWidth: '300px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.description || '—'}</td>
                  <td style={{ padding: 'var(--space-4) var(--space-6)' }}>
                    <span className={`badge ${c.isActive ? 'badge--success' : 'badge--warning'}`}>{c.isActive ? 'Aktif' : 'Pasif'}</span>
                  </td>
                  <td style={{ padding: 'var(--space-4) var(--space-6)', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'flex-end' }}>
                      <Link href={`/admin/komisyonlar/${c.id}`} className="btn btn--outline btn--sm" style={{ padding: '0.3rem 0.5rem' }}><Edit size={16} /></Link>
                      <form action={async () => { 'use server'; await deleteCommission(c.id); }}>
                        <DeleteButton message={`${c.name} komisyonunu silmek istediğinize emin misiniz?`} />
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
  );
}
