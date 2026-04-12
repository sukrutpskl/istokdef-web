import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { SITE_NAME, SITE_FULL_NAME } from '@/lib/constants';
import { Target, Eye, Heart, History } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hakkımızda',
  description: `${SITE_FULL_NAME} hakkında bilgi, amaç, vizyon, misyon ve kuruluş hikayemiz.`,
};

async function getSetting(key: string): Promise<string> {
  const s = await prisma.siteSetting.findUnique({ where: { key } });
  return s?.value || '';
}

export default async function AboutPage() {
  const mission = await getSetting('about_mission');
  const vision = await getSetting('about_vision');
  const purpose = await getSetting('about_purpose');
  const history = await getSetting('about_history');

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header__title">Hakkımızda</h1>
          <div className="page-header__breadcrumb">
            <a href="/">Ana Sayfa</a>
            <span>/</span>
            <span>Hakkımızda</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container container--narrow">
          <div className="rich-content">
            <h2>Dernek Tanıtımı</h2>
            <p>
              {SITE_FULL_NAME} ({SITE_NAME}), Tokat ili ve ilçelerinden İstanbul&apos;a göç etmiş 
              hemşehrilerimizin bir araya gelerek oluşturdukları güçlü bir sivil toplum kuruluşudur.
            </p>
            <p>
              Federasyonumuz, Tokat&apos;ın tüm ilçelerinden gelen dernekleri çatısı altında toplayarak 
              hemşehrilerimiz arasında birlik, beraberlik ve dayanışmayı güçlendirmeyi hedeflemektedir.
            </p>
            <p>
              Kültürel etkinliklerden sosyal yardımlaşma projelerine, eğitim desteklerinden gençlik 
              çalışmalarına kadar geniş bir yelpazede faaliyetler yürütmekteyiz.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="grid grid--3">
            {/* Amaç */}
            <div className="card" style={{ textAlign: 'center' }}>
              <div className="card__body" style={{ padding: '2.5rem 2rem' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 'var(--radius-lg)',
                  background: 'var(--color-primary-50)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-5)',
                  color: 'var(--color-primary)',
                }}>
                  <Target size={28} />
                </div>
                <h3 style={{ marginBottom: 'var(--space-4)' }}>Amacımız</h3>
                <p style={{ fontSize: 'var(--font-size-sm)', lineHeight: 1.8 }}>
                  {purpose || 'Tokat ili ve ilçelerinden gelen hemşehrilerimizi bir araya getirmek, kültürel bağları güçlendirmek ve toplumsal dayanışmayı artırmak.'}
                </p>
              </div>
            </div>

            {/* Vizyon */}
            <div className="card" style={{ textAlign: 'center' }}>
              <div className="card__body" style={{ padding: '2.5rem 2rem' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 'var(--radius-lg)',
                  background: 'var(--color-primary-50)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-5)',
                  color: 'var(--color-primary)',
                }}>
                  <Eye size={28} />
                </div>
                <h3 style={{ marginBottom: 'var(--space-4)' }}>Vizyonumuz</h3>
                <p style={{ fontSize: 'var(--font-size-sm)', lineHeight: 1.8 }}>
                  {vision || 'Türkiye\'nin en güçlü ve en aktif hemşehri federasyonlarından biri olmak, Tokat kültürünü gelecek nesillere taşımak.'}
                </p>
              </div>
            </div>

            {/* Misyon */}
            <div className="card" style={{ textAlign: 'center' }}>
              <div className="card__body" style={{ padding: '2.5rem 2rem' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: 'var(--radius-lg)',
                  background: 'var(--color-primary-50)', display: 'flex',
                  alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-5)',
                  color: 'var(--color-primary)',
                }}>
                  <Heart size={28} />
                </div>
                <h3 style={{ marginBottom: 'var(--space-4)' }}>Misyonumuz</h3>
                <p style={{ fontSize: 'var(--font-size-sm)', lineHeight: 1.8 }}>
                  {mission || 'Eğitim, kültür, sosyal yardımlaşma ve gençlik alanlarında projeler üreterek topluma değer katmak ve hemşehrilerimize destek olmak.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-10)' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 'var(--radius-lg)',
              background: 'var(--color-accent)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-5)',
              color: 'var(--color-primary-dark)',
            }}>
              <History size={28} />
            </div>
            <h2 className="section-title">Kuruluş Hikayemiz</h2>
          </div>
          <div className="rich-content" style={{ textAlign: 'center' }}>
            {history ? (
              <div style={{ whiteSpace: 'pre-wrap' }}>{history}</div>
            ) : (
              <p>
                {SITE_NAME}, İstanbul&apos;da yaşayan Tokatlı hemşehrilerimizin ortak ihtiyaçları ve 
                istekleri doğrultusunda kurulmuştur. Tokat&apos;ın her ilçesinden gelen dernekleri tek çatı 
                altında birleştirerek daha güçlü bir ses olmayı hedeflemiştir.
              </p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

