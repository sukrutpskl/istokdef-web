import { prisma } from '@/lib/prisma';
import { updateBoardMember } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { notFound } from 'next/navigation';

export default async function EditBoardMemberPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const memberId = parseInt(params.id);
  if (isNaN(memberId)) notFound();

  const member = await prisma.boardMember.findUnique({ where: { id: memberId } });
  if (!member) notFound();

  const updateAction = updateBoardMember.bind(null, member.id);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/yonetim" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Üye Düzenle: {member.fullName}</h1>
      </div>

      <div className="card">
        <form action={updateAction} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="fullName">Ad Soyad *</label>
              <input type="text" id="fullName" name="fullName" className="form-input" required defaultValue={member.fullName} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="title">Görev / Unvan *</label>
              <input type="text" id="title" name="title" className="form-input" required defaultValue={member.title} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="sortOrder">Sıralama</label>
            <input type="number" id="sortOrder" name="sortOrder" className="form-input" defaultValue={member.sortOrder} style={{ maxWidth: '150px' }} />
            <small style={{ color: 'var(--color-text-muted)' }}>Küçük rakamlar daha üstte görünür.</small>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="photo">Fotoğraf</label>
            {member.photo && (
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <img src={member.photo} alt={member.fullName} style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }} />
              </div>
            )}
            <input type="file" id="photo" name="photo" className="form-input" accept="image/*" />
            <small style={{ color: 'var(--color-text-muted)' }}>Mevcut fotoğrafı değiştirmek için yeni bir dosya seçin.</small>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="bio">Biyografi</label>
            <textarea id="bio" name="bio" className="form-textarea" rows={4} defaultValue={member.bio || ''}></textarea>
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href="/admin/yonetim" className="btn btn--outline">İptal</Link>
            <button type="submit" className="btn btn--primary"><Save size={18} /> Güncelle</button>
          </div>
        </form>
      </div>
    </div>
  );
}
