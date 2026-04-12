import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Edit } from 'lucide-react';
import DeleteButton from '@/components/admin/DeleteButton';
import { deleteBoardMember } from './actions';

export default async function BoardAdminPage() {
  const members = await prisma.boardMember.findMany({
    orderBy: { sortOrder: 'asc' },
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Yönetim Kurulu Yönetimi</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Dernek yönetim kurulunu buradan düzenleyebilirsiniz.</p>
        </div>
        <Link href="/admin/yonetim/yeni" className="btn btn--primary">
          <Plus size={18} /> Yeni Üye Ekle
        </Link>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Sıra</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Ad Soyad</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Görev / Unvan</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600, textAlign: 'right' }}>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {members.length === 0 ? (
              <tr>
                <td colSpan={4} style={{ padding: 'var(--space-8)', textAlign: 'center', color: 'var(--color-text-muted)' }}>
                  Kayıtlı yönetim kurulu üyesi bulunmuyor.
                </td>
              </tr>
            ) : (
              members.map((member) => (
                <tr key={member.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: 'var(--space-4) var(--space-6)', width: '60px' }}>
                    <span className="badge badge--info">{member.sortOrder}</span>
                  </td>
                  <td style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 500 }}>
                    {member.fullName}
                  </td>
                  <td style={{ padding: 'var(--space-4) var(--space-6)', color: 'var(--color-text-secondary)' }}>
                    {member.title}
                  </td>
                  <td style={{ padding: 'var(--space-4) var(--space-6)', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'flex-end' }}>
                      <Link href={`/admin/yonetim/${member.id}`} className="btn btn--outline btn--sm" style={{ padding: '0.3rem 0.5rem' }}>
                        <Edit size={16} />
                      </Link>
                      <form action={async () => {
                        'use server';
                        await deleteBoardMember(member.id);
                      }}>
                        <DeleteButton message={`${member.fullName} adlı üyeyi silmek istediğinize emin misiniz?`} />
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
