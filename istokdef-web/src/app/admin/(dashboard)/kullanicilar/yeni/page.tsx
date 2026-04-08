import { prisma } from '@/lib/prisma';
import { createUser } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import SubmitButton from '@/components/admin/SubmitButton';

export default async function NewUserPage() {
  const roles = await prisma.role.findMany();

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/kullanicilar" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Yeni Kullanıcı Ekle</h1>
      </div>

      <div className="card">
        <form action={createUser} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Ad Soyad *</label>
              <input type="text" id="name" name="name" className="form-input" required placeholder="Örn: Ahmet Yılmaz" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="email">E-posta Adresi *</label>
              <input type="email" id="email" name="email" className="form-input" required placeholder="admin@istokdef.com" />
            </div>
          </div>

          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="password">Şifre *</label>
              <input type="password" id="password" name="password" className="form-input" required minLength={6} placeholder="••••••" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="roleId">Rol Seçimi *</label>
              <select id="roleId" name="roleId" className="form-input" required>
                {roles.map(role => (
                  <option key={role.id} value={role.id}>{role.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <input type="checkbox" id="isActive" name="isActive" defaultChecked style={{ width: '18px', height: '18px' }} />
            <label htmlFor="isActive" style={{ fontWeight: 500, cursor: 'pointer' }}>Kullanıcı Hesabı Aktif</label>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href="/admin/kullanicilar" className="btn btn--outline">İptal</Link>
            <SubmitButton>
              <Save size={18} /> Kullanıcıyı Oluştur
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
}
