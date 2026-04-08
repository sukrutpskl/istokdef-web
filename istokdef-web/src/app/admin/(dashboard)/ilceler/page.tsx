import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Edit } from 'lucide-react';
import DeleteButton from '@/components/admin/DeleteButton';
import { deleteDistrict } from './actions';

export default async function DistrictsAdminPage() {
  const districts = await prisma.district.findMany({ orderBy: { sortOrder: 'asc' } });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>İlçeler Yönetimi</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Tokat ilçelerini buradan yönetebilirsiniz.</p>
        </div>
        <Link href="/admin/ilceler/yeni" className="btn btn--primary"><Plus size={18} /> Yeni İlçe Ekle</Link>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Sıra</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>İlçe Adı</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Temsilci</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Durum</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600, textAlign: 'right' }}>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {districts.length === 0 ? (
              <tr><td colSpan={5} style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--color-text-muted)' }}>Kayıtlı ilçe bulunmuyor.</td></tr>
            ) : (
              districts.map((d) => (
                <tr key={d.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: 'var(--space-4) var(--space-6)' }}><span className="badge badge--info">{d.sortOrder}</span></td>
                  <td style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 500 }}>{d.name}</td>
                  <td style={{ padding: 'var(--space-4) var(--space-6)', color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)' }}>{d.representative || '—'}</td>
                  <td style={{ padding: 'var(--space-4) var(--space-6)' }}>
                    <span className={`badge ${d.isActive ? 'badge--success' : 'badge--warning'}`}>{d.isActive ? 'Aktif' : 'Pasif'}</span>
                  </td>
                  <td style={{ padding: 'var(--space-4) var(--space-6)', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'flex-end' }}>
                      <Link href={`/admin/ilceler/${d.id}`} className="btn btn--outline btn--sm" style={{ padding: '0.3rem 0.5rem' }}><Edit size={16} /></Link>
                      <form action={async () => { 'use server'; await deleteDistrict(d.id); }}>
                        <DeleteButton message={`${d.name} ilçesini silmek istediğinize emin misiniz?`} />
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
