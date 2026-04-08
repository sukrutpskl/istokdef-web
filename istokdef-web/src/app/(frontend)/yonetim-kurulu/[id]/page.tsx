import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import { User, Calendar, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

export async function generateMetadata(props: { params: Promise<{ id: string }> }) {

  const params = await props.params;
  const id = parseInt(params.id);
  const member = await prisma.boardMember.findUnique({ where: { id } });
  
  return {
    title: member ? `${member.fullName} | Yönetim Kurulu` : 'Üye Profil',
    description: member?.bio?.substring(0, 160) || 'Yönetim kurulu üyesi detayları.',
  };
}

export default async function BoardMemberDetailPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = parseInt(params.id);
  
  if (isNaN(id)) notFound();

  const member = await prisma.boardMember.findUnique({
    where: { id, isActive: true }
  });

  if (!member) notFound();

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header__title">{member.fullName}</h1>
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span>
            <Link href="/yonetim-kurulu">Yönetim Kurulu</Link><span>/</span>
            <span>{member.fullName}</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <Link href="/yonetim-kurulu" className="btn btn--outline btn--sm" style={{ marginBottom: 'var(--space-8)' }}>
            <ArrowLeft size={16} /> Geri Dön
          </Link>

          <div className="grid grid--2-1" style={{ gap: 'var(--space-12)', alignItems: 'start' }}>
            {/* Sol - Detaylı Bio */}
            <div className="animate-fade-in">
              <div style={{ marginBottom: 'var(--space-6)' }}>
                <span className="card__badge" style={{ background: 'var(--color-primary-50)', color: 'var(--color-primary)', fontWeight: 700 }}>
                  {member.title}
                </span>
              </div>
              
              <h2 style={{ fontSize: 'var(--font-size-3xl)', marginBottom: 'var(--space-8)', fontWeight: 800 }}>
                {member.fullName}
              </h2>

              <div className="rich-content">
                <p style={{ fontSize: 'var(--font-size-lg)', lineHeight: 1.8, color: 'var(--color-text)', whiteSpace: 'pre-line' }}>
                  {member.bio ? member.bio : 'Bu üye için henüz detaylı biyografi eklenmemiş.'}
                </p>


                
                {/* Uzatılmış içerik şablonu */}
                <h3 style={{ marginTop: 'var(--space-10)' }}>Görev ve Sorumluluklar</h3>
                <p>
                  Federasyonumuzun vizyonu doğrultusunda, {member.fullName} {member.title} olarak Tokatlı hemşehrilerimizin birliği ve dayanışması için aktif rol almaktadır. 
                  Yönetim kurulu toplantılarında stratejik kararların alınması ve uygulanmasında federasyonumuza değer katmaktadır.
                </p>
              </div>
            </div>

            {/* Sağ - Profil Kartı */}
            <div className="animate-fade-in delay-1">
              <div className="card" style={{ overflow: 'hidden', position: 'sticky', top: '100px' }}>
                <div style={{
                  aspectRatio: '1/1.2',
                  background: member.photo ? `url(${member.photo}) center/cover` : 'var(--color-bg-alt)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  {!member.photo && <User size={80} style={{ color: 'var(--color-text-muted)' }} />}
                </div>
                <div className="card__body" style={{ background: 'var(--color-primary)', color: 'white' }}>
                  <h4 style={{ margin: 0, color: 'white', fontSize: 'var(--font-size-lg)' }}>{member.fullName}</h4>
                  <p style={{ margin: 0, color: 'rgba(255,255,255,0.7)', fontSize: 'var(--font-size-sm)' }}>{member.title}</p>
                  
                  <div style={{ marginTop: 'var(--space-4)', display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-xs)' }}>
                    <Calendar size={14} /> Atanma: {new Date(member.createdAt).toLocaleDateString('tr-TR')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
