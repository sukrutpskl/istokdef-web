import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Edit, Trash2, User, Shield, CheckCircle, XCircle } from 'lucide-react';
import DeleteButton from '@/components/admin/DeleteButton';
import { deleteUser } from './actions';

export default async function UsersPage() {
  const users = await prisma.user.findMany({
    include: { role: true },
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Kullanıcı Yönetimi</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>Sistem yöneticilerini ve rollerini buradan yönetebilirsiniz.</p>
        </div>
        <Link href="/admin/kullanicilar/yeni" className="btn btn--primary">
          <Plus size={18} /> Yeni Kullanıcı Ekle
        </Link>
      </div>

      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--color-bg-alt)', borderBottom: '1px solid var(--color-border)' }}>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Kullanıcı</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Rol</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Durum</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600 }}>Kayıt Tarihi</th>
              <th style={{ padding: 'var(--space-4) var(--space-6)', fontWeight: 600, textAlign: 'right' }}>İşlemler</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                <td style={{ padding: 'var(--space-4) var(--space-6)' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
                    <div style={{ 
                      width: '36px', height: '36px', borderRadius: 'var(--radius-full)', 
                      background: 'var(--color-primary-50)', color: 'var(--color-primary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontWeight: 700, fontSize: 'var(--font-size-sm)'
                    }}>
                      {user.name.charAt(0)}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600 }}>{user.name}</div>
                      <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)' }}>{user.email}</div>
                    </div>
                  </div>
                </td>
                <td style={{ padding: 'var(--space-4) var(--space-6)' }}>
                  <span style={{ 
                    display: 'inline-flex', alignItems: 'center', gap: '4px',
                    padding: '2px 8px', borderRadius: '4px', background: 'var(--color-bg-alt)',
                    fontSize: 'var(--font-size-xs)', fontWeight: 500
                  }}>
                    <Shield size={12} /> {user.role.name}
                  </span>
                </td>
                <td style={{ padding: 'var(--space-4) var(--space-6)' }}>
                  {user.isActive ? (
                    <span style={{ color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-sm)' }}>
                      <CheckCircle size={14} /> Aktif
                    </span>
                  ) : (
                    <span style={{ color: 'var(--color-error)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-sm)' }}>
                      <XCircle size={14} /> Pasif
                    </span>
                  )}
                </td>
                <td style={{ padding: 'var(--space-4) var(--space-6)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                  {new Date(user.createdAt).toLocaleDateString('tr-TR')}
                </td>
                <td style={{ padding: 'var(--space-4) var(--space-6)', textAlign: 'right' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'flex-end' }}>
                    <Link href={`/admin/kullanicilar/${user.id}`} className="btn btn--outline btn--sm" style={{ padding: '0.3rem 0.5rem' }}>
                      <Edit size={16} />
                    </Link>
                    <form action={async () => { 'use server'; await deleteUser(user.id); }}>
                      <DeleteButton message={`${user.name} kullanıcısını silmek istediğinize emin misiniz?`} />
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
