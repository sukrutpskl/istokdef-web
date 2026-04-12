'use client';

import { useState } from 'react';
import { MapPin, Phone, Mail, Send, Globe, Hash, Tv, Video, MessageCircle } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '', honeypot: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.honeypot) return; // Spam bot
    setStatus('sending');
    // Simulate API call
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '', honeypot: '' });
    }, 1500);
  };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header__title">İletişim</h1>
          <div className="page-header__breadcrumb">
            <a href="/">Ana Sayfa</a><span>/</span><span>İletişim</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="grid grid--2" style={{ gap: '4rem' }}>
            {/* Contact Info */}
            <div>
              <h2 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-6)' }}>
                Bize Ulaşın
              </h2>
              <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--space-8)', lineHeight: 1.8 }}>
                Sorularınız, önerileriniz veya işbirliği talepleriniz için bizimle iletişime geçebilirsiniz.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
                <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                    background: 'var(--color-primary-50)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    color: 'var(--color-primary)',
                  }}>
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, marginBottom: 4 }}>Adres</h4>
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', margin: 0 }}>
                      İstanbul, Türkiye
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                    background: 'var(--color-primary-50)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    color: 'var(--color-primary)',
                  }}>
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, marginBottom: 4 }}>Telefon</h4>
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', margin: 0 }}>
                      Genel Başkan: +90 (500) 123 45 67
                    </p>
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', margin: 0 }}>
                      Genel Sekreter: +90 (500) 765 43 21
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
                  <div style={{
                    width: 48, height: 48, borderRadius: 'var(--radius-lg)',
                    background: 'var(--color-primary-50)', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    color: 'var(--color-primary)',
                  }}>
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, marginBottom: 4 }}>E-posta</h4>
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-muted)', margin: 0 }}>
                      info@istokdef.org
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div style={{ marginTop: 'var(--space-10)' }}>
                <h4 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, marginBottom: 'var(--space-4)' }}>
                  Sosyal Medya
                </h4>
                <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                  {[
                    { icon: <Globe size={18} />, label: 'Instagram', href: '#' },
                    { icon: <Hash size={18} />, label: 'Facebook', href: '#' },
                    { icon: <Tv size={18} />, label: 'Twitter', href: '#' },
                    { icon: <Video size={18} />, label: 'YouTube', href: '#' },
                    { icon: <MessageCircle size={18} />, label: 'WhatsApp', href: '#' },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      style={{
                        width: 44, height: 44, borderRadius: 'var(--radius-md)',
                        background: 'var(--color-primary-50)', display: 'flex',
                        alignItems: 'center', justifyContent: 'center',
                        color: 'var(--color-primary)', transition: 'all var(--transition-base)',
                      }}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="card" style={{ padding: 0 }}>
              <div className="card__body" style={{ padding: 'var(--space-8)' }}>
                <h3 style={{ fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-6)' }}>
                  İletişim Formu
                </h3>

                {status === 'sent' ? (
                  <div style={{
                    textAlign: 'center', padding: 'var(--space-10)',
                    background: 'var(--color-success-light)', borderRadius: 'var(--radius-lg)',
                  }}>
                    <div style={{ fontSize: '2rem', marginBottom: 'var(--space-4)' }}>✅</div>
                    <h4 style={{ color: 'var(--color-success)', marginBottom: 'var(--space-2)' }}>Mesajınız Gönderildi!</h4>
                    <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                      En kısa sürede size dönüş yapacağız.
                    </p>
                    <button onClick={() => setStatus('idle')} className="btn btn--primary" style={{ marginTop: 'var(--space-4)' }}>
                      Yeni Mesaj
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    {/* Honeypot - hidden from users, catches bots */}
                    <div style={{ position: 'absolute', left: '-9999px' }}>
                      <input
                        type="text"
                        name="honeypot"
                        value={formData.honeypot}
                        onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                        tabIndex={-1}
                        autoComplete="off"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-name">Adınız Soyadınız *</label>
                      <input
                        id="contact-name"
                        className="form-input"
                        type="text"
                        required
                        placeholder="Adınız Soyadınız"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-email">E-posta Adresiniz *</label>
                      <input
                        id="contact-email"
                        className="form-input"
                        type="email"
                        required
                        placeholder="ornek@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-subject">Konu *</label>
                      <input
                        id="contact-subject"
                        className="form-input"
                        type="text"
                        required
                        placeholder="Mesajınızın konusu"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-message">Mesajınız *</label>
                      <textarea
                        id="contact-message"
                        className="form-textarea"
                        required
                        rows={5}
                        placeholder="Mesajınızı buraya yazınız..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn btn--primary btn--lg"
                      disabled={status === 'sending'}
                      style={{ width: '100%' }}
                    >
                      {status === 'sending' ? 'Gönderiliyor...' : (
                        <><Send size={16} /> Mesaj Gönder</>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section style={{ background: 'var(--color-bg-alt)', padding: 'var(--space-4) 0 0' }}>
        <div style={{
          width: '100%', height: 350, background: 'var(--color-border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <div style={{ textAlign: 'center', color: 'var(--color-text-muted)' }}>
            <MapPin size={36} style={{ marginBottom: 8, opacity: 0.5 }} />
            <p style={{ fontSize: 'var(--font-size-sm)' }}>Harita Alanı</p>
            <p style={{ fontSize: 'var(--font-size-xs)' }}>Google Maps embed buraya eklenecek</p>
          </div>
        </div>
      </section>


    </>
  );
}
