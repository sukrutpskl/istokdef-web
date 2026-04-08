import { prisma } from '@/lib/prisma';
import { updateDistrict } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { notFound } from 'next/navigation';

export default async function EditDistrictPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const districtId = parseInt(params.id);
  if (isNaN(districtId)) notFound();

  const district = await prisma.district.findUnique({ where: { id: districtId } });
  if (!district) notFound();

  const updateAction = updateDistrict.bind(null, district.id);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/ilceler" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}><ArrowLeft size={18} /></Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>İlçe Düzenle: {district.name}</h1>
      </div>
      <div className="card">
        <form action={updateAction} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">İlçe Adı *</label>
              <input type="text" id="name" name="name" className="form-input" required defaultValue={district.name} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="slug">Slug (URL) *</label>
              <input type="text" id="slug" name="slug" className="form-input" required defaultValue={district.slug} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="representative">İlçe Temsilcisi</label>
            <input type="text" id="representative" name="representative" className="form-input" defaultValue={district.representative} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="image">İlçe Görseli</label>
            {district.image && (
              <div style={{ marginBottom: 'var(--space-4)' }}>
                <img src={district.image} alt={district.name} style={{ width: '160px', height: '100px', objectFit: 'cover', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }} />
              </div>
            )}
            <input type="file" id="image" name="image" className="form-input" accept="image/*" />
            <small style={{ color: 'var(--color-text-muted)' }}>Mevcut görseli değiştirmek için yeni bir dosya seçin.</small>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="sortOrder">Sıralama</label>
            <input type="number" id="sortOrder" name="sortOrder" className="form-input" defaultValue={district.sortOrder} style={{ maxWidth: '150px' }} />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="description">Açıklama</label>
            <textarea id="description" name="description" className="form-textarea" rows={4} defaultValue={district.description}></textarea>
          </div>
          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href="/admin/ilceler" className="btn btn--outline">İptal</Link>
            <button type="submit" className="btn btn--primary"><Save size={18} /> Güncelle</button>
          </div>
        </form>
      </div>
    </div>
  );
}
