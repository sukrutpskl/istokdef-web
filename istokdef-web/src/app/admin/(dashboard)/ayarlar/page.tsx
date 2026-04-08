import { prisma } from '@/lib/prisma';
import { updateSiteSettings, updateContactInfo, updateSocialLinks } from './actions';
import { Save, Globe, Phone, Share2 } from 'lucide-react';

async function getSetting(key: string): Promise<string> {
  const s = await prisma.siteSetting.findUnique({ where: { key } });
  return s?.value || '';
}

async function getContact(type: string, label: string): Promise<string> {
  const c = await prisma.contactInfo.findFirst({ where: { type, label } });
  return c?.value || '';
}

async function getSocial(platform: string): Promise<string> {
  const s = await prisma.socialLink.findFirst({ where: { platform } });
  return s?.url || '';
}

export default async function SettingsPage() {
  // Fetch current values
  const siteName = await getSetting('site_name');
  const siteFullName = await getSetting('site_full_name');
  const siteDescription = await getSetting('site_description');
  const heroTitle = await getSetting('hero_title');
  const heroSubtitle = await getSetting('hero_subtitle');
  const foundingYear = await getSetting('founding_year');

  const address = await getContact('address', 'Adres');
  const phone1 = await getContact('phone', 'Genel Başkan');
  const phone2 = await getContact('phone', 'Genel Sekreter');
  const email = await getContact('email', 'E-posta');

  const instagram = await getSocial('instagram');
  const facebook = await getSocial('facebook');
  const twitter = await getSocial('twitter');
  const youtube = await getSocial('youtube');
  const whatsapp = await getSocial('whatsapp');

  const mission = await getSetting('about_mission');
  const vision = await getSetting('about_vision');
  const purpose = await getSetting('about_purpose');
  const history = await getSetting('about_history');

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Site Ayarları</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Web sitenizin genel ayarlarını buradan yönetebilirsiniz.</p>
      </div>

      {/* Genel Bilgiler */}
      <div className="card" style={{ marginBottom: 'var(--space-8)' }}>
        <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <Globe size={20} style={{ color: 'var(--color-primary)' }} />
          <h3 style={{ fontSize: 'var(--font-size-lg)', margin: 0 }}>Genel Site Bilgileri</h3>
        </div>
        <form action={updateSiteSettings} style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="site_name">Site Kısa Adı</label>
              <input type="text" id="site_name" name="site_name" className="form-input" defaultValue={siteName} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="site_full_name">Site Tam Adı</label>
              <input type="text" id="site_full_name" name="site_full_name" className="form-input" defaultValue={siteFullName} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="site_description">Site Açıklaması (SEO)</label>
            <textarea id="site_description" name="site_description" className="form-textarea" rows={2} defaultValue={siteDescription}></textarea>
          </div>
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="hero_title">Varsayılan Hero Başlık</label>
              <input type="text" id="hero_title" name="hero_title" className="form-input" defaultValue={heroTitle} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="founding_year">Kuruluş Yılı</label>
              <input type="text" id="founding_year" name="founding_year" className="form-input" defaultValue={foundingYear} style={{ maxWidth: '120px' }} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="hero_subtitle">Varsayılan Hero Alt Yazı</label>
            <input type="text" id="hero_subtitle" name="hero_subtitle" className="form-input" defaultValue={heroSubtitle} />
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', margin: 'var(--space-4) 0', paddingTop: 'var(--space-6)' }}>
            <h4 style={{ marginBottom: 'var(--space-4)', color: 'var(--color-primary)' }}>Kurumsal Bilgiler (Hakkımızda)</h4>
            <div className="form-group" style={{ marginBottom: 'var(--space-4)' }}>
              <label className="form-label" htmlFor="about_purpose">Amacımız</label>
              <textarea id="about_purpose" name="about_purpose" className="form-textarea" rows={2} defaultValue={purpose}></textarea>
            </div>
            <div className="grid grid--2" style={{ gap: 'var(--space-6)', marginBottom: 'var(--space-4)' }}>
              <div className="form-group">
                <label className="form-label" htmlFor="about_mission">Misyonumuz</label>
                <textarea id="about_mission" name="about_mission" className="form-textarea" rows={3} defaultValue={mission}></textarea>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="about_vision">Vizyonumuz</label>
                <textarea id="about_vision" name="about_vision" className="form-textarea" rows={3} defaultValue={vision}></textarea>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="about_history">Kuruluş Hikayesi / Tarihçe</label>
              <textarea id="about_history" name="about_history" className="form-textarea" rows={5} defaultValue={history}></textarea>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn--primary"><Save size={18} /> Kaydet</button>
          </div>
        </form>
      </div>

      {/* İletişim Bilgileri */}
      <div className="card" style={{ marginBottom: 'var(--space-8)' }}>
        <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <Phone size={20} style={{ color: 'var(--color-primary)' }} />
          <h3 style={{ fontSize: 'var(--font-size-lg)', margin: 0 }}>İletişim Bilgileri</h3>
        </div>
        <form action={updateContactInfo} style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <div className="form-group">
            <label className="form-label" htmlFor="address">Adres</label>
            <input type="text" id="address" name="address" className="form-input" defaultValue={address} />
          </div>
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="phone1">Genel Başkan Telefonu</label>
              <input type="text" id="phone1" name="phone1" className="form-input" defaultValue={phone1} />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="phone2">Genel Sekreter Telefonu</label>
              <input type="text" id="phone2" name="phone2" className="form-input" defaultValue={phone2} />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="email">E-posta Adresi</label>
            <input type="email" id="email" name="email" className="form-input" defaultValue={email} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn--primary"><Save size={18} /> Kaydet</button>
          </div>
        </form>
      </div>

      {/* Sosyal Medya */}
      <div className="card">
        <div style={{ padding: 'var(--space-4) var(--space-6)', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: 'var(--space-3)' }}>
          <Share2 size={20} style={{ color: 'var(--color-primary)' }} />
          <h3 style={{ fontSize: 'var(--font-size-lg)', margin: 0 }}>Sosyal Medya Linkleri</h3>
        </div>
        <form action={updateSocialLinks} style={{ padding: 'var(--space-6)', display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="instagram">Instagram</label>
              <input type="url" id="instagram" name="instagram" className="form-input" defaultValue={instagram} placeholder="https://instagram.com/..." />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="facebook">Facebook</label>
              <input type="url" id="facebook" name="facebook" className="form-input" defaultValue={facebook} placeholder="https://facebook.com/..." />
            </div>
          </div>
          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label" htmlFor="twitter">Twitter / X</label>
              <input type="url" id="twitter" name="twitter" className="form-input" defaultValue={twitter} placeholder="https://twitter.com/..." />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="youtube">YouTube</label>
              <input type="url" id="youtube" name="youtube" className="form-input" defaultValue={youtube} placeholder="https://youtube.com/..." />
            </div>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="whatsapp">WhatsApp</label>
            <input type="url" id="whatsapp" name="whatsapp" className="form-input" defaultValue={whatsapp} placeholder="https://wa.me/90..." style={{ maxWidth: '50%' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn--primary"><Save size={18} /> Kaydet</button>
          </div>
        </form>
      </div>
    </div>
  );
}
