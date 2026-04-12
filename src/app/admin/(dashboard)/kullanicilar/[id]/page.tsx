import { prisma } from '@/lib/prisma';
import { updateUser } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { notFound } from 'next/navigation';
import SubmitButton from '@/components/admin/SubmitButton';

export default async function EditUserPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const userId = parseInt(params.id);
  if (isNaN(userId)) notFound();

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { role: true }
  });

  if (!user) notFound();

  const roles = await prisma.role.findMany();
  const updateAction = updateUser.bind(null, user.id);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/kullanicilar" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Kullanıcıyı Düzenle: {user.name}</h1>
      </div>

      <div className="card">
        <form action={updateAction} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Ad Soyad *</label>
              <input type="text" id="name" name="name" className="form-input" required defaultValue={user.name} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="email">E-posta Adresi *</label>
              <input type="email" id="email" name="email" className="form-input" required defaultValue={user.email} />
            </div>
          </div>

          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="password">Şifre</label>
              <input type="password" id="password" name="password" className="form-input" placeholder="Değiştirmek istemiyorsanız boş bırakın" />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="roleId">Rol Seçimi *</label>
              <select id="roleId" name="roleId" className="form-input" required defaultValue={user.roleId}>
                {roles.map(role => (
                  <option key={role.id} value={role.id}>{role.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <input type="checkbox" id="isActive" name="isActive" defaultChecked={user.isActive} style={{ width: '18px', height: '18px' }} />
            <label htmlFor="isActive" style={{ fontWeight: 500, cursor: 'pointer' }}>Kullanıcı Hesabı Aktif</label>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href="/admin/kullanicilar" className="btn btn--outline">İptal</Link>
            <SubmitButton>
              <Save size={18} /> Güncelle
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
}
