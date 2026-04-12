import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { SITE_NAME, SITE_FULL_NAME, NAV_LINKS } from '@/lib/constants';
import { Phone, Mail, MapPin, Globe, Tv, Video, Hash, MessageCircle } from 'lucide-react';

export default async function Footer() {
  const socials = await prisma.socialLink.findMany({ where: { isActive: true }, orderBy: { sortOrder: 'asc' } });
  const contacts = await prisma.contactInfo.findMany({ orderBy: { sortOrder: 'asc' } });
  const siteDesc = (await prisma.siteSetting.findUnique({ where: { key: 'site_description' } }))?.value;

  const getIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case 'instagram': return <Globe size={18} />;
      case 'facebook': return <Hash size={18} />;
      case 'twitter': return <Tv size={18} />;
      case 'youtube': return <Video size={18} />;
      case 'whatsapp': return <MessageCircle size={18} />;
      default: return <Globe size={18} />;
    }
  };

  const address = contacts.find(c => c.type === 'address')?.value;
  const phone = contacts.find(c => c.type === 'phone')?.value;
  const email = contacts.find(c => c.type === 'email')?.value;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div>
            <div className="footer__brand-name">{SITE_NAME}</div>
            <p className="footer__brand-text">
              {siteDesc || `${SITE_FULL_NAME} olarak hemşehrilerimizi bir araya getiriyor, Tokat kültürünü ve değerlerini yaşatıyoruz.`}
            </p>
            <div className="footer__social">
              {socials.map((social) => (
                <a key={social.id} href={social.url} className="footer__social-link" aria-label={social.platform} target="_blank" rel="noopener">
                  {getIcon(social.platform)}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="footer__heading">Kurumsal</h4>
            {NAV_LINKS.slice(0, 6).map((link) => (
              <Link key={link.href} href={link.href} className="footer__link">
                {link.label}
              </Link>
            ))}
          </div>

          {/* More Links */}
          <div>
            <h4 className="footer__heading">Hızlı Linkler</h4>
            {NAV_LINKS.slice(6).map((link) => (
              <Link key={link.href} href={link.href} className="footer__link">
                {link.label}
              </Link>
            ))}
            <Link href="/admin/login" className="footer__link" style={{ marginTop: 'var(--space-2)', display: 'inline-block', opacity: 0.5 }}>
              Yönetim Paneli
            </Link>
          </div>

          {/* Contact */}
          <div>
            <h4 className="footer__heading">İletişim</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                <MapPin size={16} style={{ flexShrink: 0, marginTop: 3, opacity: 0.6 }} />
                <span className="footer__link" style={{ display: 'inline' }}>
                  {address || 'İstanbul, Türkiye'}
                </span>
              </div>
              {phone && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Phone size={16} style={{ flexShrink: 0, opacity: 0.6 }} />
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} className="footer__link" style={{ display: 'inline' }}>
                    {phone}
                  </a>
                </div>
              )}
              {email && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Mail size={16} style={{ flexShrink: 0, opacity: 0.6 }} />
                  <a href={`mailto:${email}`} className="footer__link" style={{ display: 'inline' }}>
                    {email}
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} {SITE_NAME}. Tüm hakları saklıdır.</span>
          <span>{SITE_FULL_NAME}</span>
        </div>
      </div>
    </footer>
  );
}

