import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import { SITE_NAME } from '@/lib/constants';
import { 
  LayoutDashboard, Megaphone, Calendar, 
  Image as ImageIcon, Video, Users,
  MapPin, UserCheck, Settings, LogOut, Menu, Mail, Shield
} from 'lucide-react';

import { signOut } from '@/auth';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) {
    redirect('/admin/login');
  }

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar" style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: 'var(--space-6)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 style={{ fontSize: 'var(--font-size-xl)', fontWeight: 800 }}>{SITE_NAME} Admin</h2>
          <p style={{ fontSize: 'var(--font-size-sm)', opacity: 0.7 }}>Yönetim Paneli</p>
        </div>
        
        <nav style={{ flex: 1, padding: 'var(--space-4)', overflowY: 'auto' }}>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            <li>
              <Link href="/admin" className="admin-nav-link" style={navLinkStyle}>
                <LayoutDashboard size={20} /> Dashboard
              </Link>
            </li>
            
            <li style={navHeaderStyle}>İçerik Yönetimi</li>
            <li>
              <Link href="/admin/duyurular" className="admin-nav-link" style={navLinkStyle}>
                <Megaphone size={20} /> Duyurular
              </Link>
            </li>
            <li>
              <Link href="/admin/etkinlikler" className="admin-nav-link" style={navLinkStyle}>
                <Calendar size={20} /> Etkinlikler
              </Link>
            </li>
            <li>
              <Link href="/admin/slider" className="admin-nav-link" style={navLinkStyle}>
                <ImageIcon size={20} /> Site Slider
              </Link>
            </li>
            
            <li style={navHeaderStyle}>Medya</li>
            <li>
              <Link href="/admin/galeri" className="admin-nav-link" style={navLinkStyle}>
                <ImageIcon size={20} /> Fotoğraf Galerisi
              </Link>
            </li>
            <li>
              <Link href="/admin/videolar" className="admin-nav-link" style={navLinkStyle}>
                <Video size={20} /> Video Galerisi
              </Link>
            </li>

            <li style={navHeaderStyle}>Kurumsal</li>
            <li>
              <Link href="/admin/yonetim" className="admin-nav-link" style={navLinkStyle}>
                <Users size={20} /> Yönetim Kurulu
              </Link>
            </li>
            <li>
              <Link href="/admin/komisyonlar" className="admin-nav-link" style={navLinkStyle}>
                <UserCheck size={20} /> Komisyonlar
              </Link>
            </li>
            <li>
              <Link href="/admin/ilceler" className="admin-nav-link" style={navLinkStyle}>
                <MapPin size={20} /> İlçeler
              </Link>
            </li>

            <li style={navHeaderStyle}>Sistem</li>
            <li>
              <Link href="/admin/mesajlar" className="admin-nav-link" style={navLinkStyle}>
                <Mail size={20} /> İletişim Mesajları
              </Link>
            </li>
            <li>
              <Link href="/admin/ayarlar" className="admin-nav-link" style={navLinkStyle}>
                <Settings size={20} /> Site Ayarları
              </Link>
            </li>
            <li style={navHeaderStyle}>Güvenlik</li>
            <li>
              <Link href="/admin/kullanicilar" className="admin-nav-link" style={navLinkStyle}>
                <Users size={20} /> Kullanıcı Yönetimi
              </Link>
            </li>
            <li>
              <Link href="/admin/roller" className="admin-nav-link" style={navLinkStyle}>
                <Shield size={20} /> Roller ve Yetkiler
              </Link>
            </li>

            {process.env.NEXT_PUBLIC_ENVIRONMENT === 'test' && (
              <>
                <li style={navHeaderStyle}>Yayınlama</li>
                <li>
                  <Link href="/admin/yayinla" className="admin-nav-link" style={navSyncStyle}>
                    <LayoutDashboard size={20} /> Canlıya Aktar
                  </Link>
                </li>
              </>
            )}

          </ul>
        </nav>
        
        <div style={{ 
          padding: 'var(--space-6) var(--space-6) var(--space-16) var(--space-6)', 
          borderTop: '1px solid rgba(255,255,255,0.1)', 
          background: 'rgba(0,0,0,0.2)' 
        }}>

          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
            <div style={{ 
              width: '40px', height: '40px', borderRadius: 'var(--radius-full)', 
              background: 'linear-gradient(135deg, var(--color-primary-lighter), var(--color-primary-light))', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 700, fontSize: 'var(--font-size-base)', color: 'white',
              boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
            }}>
              {session.user.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, color: 'white', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{session.user.name}</div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'rgba(255,255,255,0.6)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>{session.user.email}</div>
            </div>
          </div>
          
          <form
            action={async () => {
              'use server';
              await signOut();
            }}
            style={{ width: '100%' }}
          >
            <button type="submit" style={{ 
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-2)',
              padding: 'var(--space-3)', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)',
              color: '#F87171', borderRadius: 'var(--radius-md)', cursor: 'pointer', transition: 'all 0.2s',
              fontWeight: 600, fontSize: 'var(--font-size-xs)'
            }}>
              <LogOut size={16} /> Panelden Çıkış
            </button>
          </form>
        </div>

      </aside>

      {/* Main Content */}
      <main className="admin-main" style={{ display: 'flex', flexDirection: 'column' }}>
        <header className="admin-header">
          <div>
            <h1 style={{ fontSize: 'var(--font-size-lg)', fontWeight: 600 }}>Hoş Geldiniz, {session.user.name}</h1>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
            <Link href="/" target="_blank" className="btn btn--outline btn--sm">Siteyi Görüntüle</Link>
          </div>
        </header>

        <div style={{ flex: 1, overflowY: 'auto', padding: 'var(--space-6)' }}>
          {children}
        </div>
      </main>
    </div>
  );
}

const navLinkStyle = {
  display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
  padding: 'var(--space-3) var(--space-4)', color: 'rgba(255,255,255,0.8)',
  textDecoration: 'none', borderRadius: 'var(--radius-md)',
  transition: 'all 0.2s',
  fontSize: 'var(--font-size-sm)'
};

const navHeaderStyle = {
  fontSize: '11px', textTransform: 'uppercase' as const, letterSpacing: '1px',
  color: 'rgba(255,255,255,0.4)', marginTop: 'var(--space-4)', marginBottom: 'var(--space-2)',
  paddingLeft: 'var(--space-4)'
};

const navSyncStyle = {
  ...navLinkStyle,
  background: 'rgba(52, 211, 153, 0.1)',
  color: '#34D399',
  fontWeight: 600
};
