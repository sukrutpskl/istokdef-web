import { prisma } from '@/lib/prisma';
import { Shield, Lock, Users } from 'lucide-react';

export default async function RolesPage() {
  const roles = await prisma.role.findMany({
    include: { _count: { select: { users: true } } }
  });

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Roller ve Yetkiler</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Sistem rollerini ve bu rollere sahip kullanıcı sayılarını görebilirsiniz.</p>
      </div>

      <div className="grid grid--3">
        {roles.map(role => (
          <div key={role.id} className="card">
            <div className="card__body">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: 'var(--space-4)' }}>
                <div style={{ 
                  width: '40px', height: '40px', borderRadius: 'var(--radius-md)', 
                  background: 'var(--color-primary-50)', color: 'var(--color-primary)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Shield size={20} />
                </div>
                <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', fontWeight: 600 }}>ID: #{role.id}</div>
              </div>
              
              <h3 style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-2)' }}>{role.name}</h3>
              <p style={{ fontSize: 'var(--font-size-xs)', fontFamily: 'monospace', background: 'var(--color-bg-alt)', padding: 'var(--space-2)', borderRadius: '4px', marginBottom: 'var(--space-4)' }}>
                {role.slug}
              </p>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--color-border-light)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                  <Users size={14} /> {role._count.users} Kullanıcı
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                  <Lock size={14} /> Yetkili
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
