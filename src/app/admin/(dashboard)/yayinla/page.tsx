import { auth } from '@/auth';
import { ROLES } from '@/lib/constants';
import { redirect } from 'next/navigation';
import { ShieldCheck, Rocket, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { deployToLiveAction } from './actions';
import PublishButton from './PublishButton';

export default async function YayinlaPage() {
  const session = await auth();

  // Only Super Admin can see this page
  if (session?.user?.role !== ROLES.SUPER_ADMIN) {
    redirect('/admin');
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div className="section-header" style={{ textAlign: 'left', marginBottom: 'var(--space-8)' }}>
        <h2 className="section-title">Canlıya Aktar (Publish to Live)</h2>
        <p className="section-subtitle">Test ortamındaki değişiklikleri asıl (canlı) siteye kopyalayın.</p>
      </div>

      <div className="card" style={{ padding: 'var(--space-8)', border: '1px solid var(--color-border)' }}>
        <div style={{ display: 'flex', gap: 'var(--space-6)', marginBottom: 'var(--space-8)' }}>
          <div style={{ 
            width: '64px', height: '64px', borderRadius: 'var(--radius-lg)', 
            background: 'var(--color-primary-50)', color: 'var(--color-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
          }}>
            <Rocket size={32} />
          </div>
          <div>
            <h3 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-2)' }}>Yayına Hazır Mısınız?</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: 'var(--font-size-sm)', lineHeight: 1.6 }}>
              Bu işlem, test ortamındaki tüm kodları, tasarımları ve veritabanı şemasını 
              asıl (canlı) siteye aktarır. Aktarım tamamlandığında canlı site otomatik olarak 
              yeni değişikliklerle güncellenecektir.
            </p>
          </div>
        </div>

        <div style={{ 
          background: '#FFFBEB', border: '1px solid #FDE68A', borderRadius: 'var(--radius-md)',
          padding: 'var(--space-4)', display: 'flex', gap: 'var(--space-3)', marginBottom: 'var(--space-8)'
        }}>
          <AlertTriangle size={20} style={{ color: '#D97706', flexShrink: 0 }} />
          <div style={{ fontSize: 'var(--font-size-sm)', color: '#92400E' }}>
            <strong>Dikkat:</strong> Bu işlem canlıdaki dosyaları üzerine yazar. 
            Lütfen önce test ortamında tüm kontrollerinizi yaptığınızdan emin olun.
            Görsel içerikler ve kod yapısı senkronize edilecek, ancak canlıdaki mevcut verileriniz (duyurular vb.) korunacaktır.
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
           <div style={{ fontSize: 'var(--font-size-sm)', borderBottom: '1px solid var(--color-border)', pb: 'var(--space-4)', mb: 'var(--space-4)' }}>
              <h4 style={{ marginBottom: 'var(--space-2)' }}>Neler Aktarılacak?</h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--color-success)" /> Tüm kaynak kodlar (src/...)</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--color-success)" /> Tüm görseller ve medyalar (public/...)</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--color-success)" /> Veritabanı yapısal değişiklikleri (Prisma Migrations)</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><CheckCircle2 size={16} color="var(--color-success)" /> Tema ve Stil dosyaları</li>
              </ul>
           </div>

           <PublishButton />
        </div>
      </div>
    </div>
  );
}
