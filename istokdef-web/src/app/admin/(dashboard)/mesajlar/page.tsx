import { prisma } from '@/lib/prisma';
import { toggleMessageRead, deleteMessage } from './actions';
import { Mail, MailOpen, Trash2, Calendar, User, Tag } from 'lucide-react';
import DeleteButton from '@/components/admin/DeleteButton';

export default async function MessagesAdminPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>İletişim Mesajları</h1>
        <p style={{ color: 'var(--color-text-secondary)' }}>Sitenizdeki iletişim formundan gönderilen mesajları buradan yönetebilirsiniz.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        {messages.length === 0 ? (
          <div className="card" style={{ padding: 'var(--space-12)', textAlign: 'center', color: 'var(--color-text-muted)' }}>
            Henüz mesaj bulunmuyor.
          </div>
        ) : (
          messages.map((m) => (
            <div key={m.id} className="card" style={{ 
              borderLeft: m.isRead ? 'none' : '4px solid var(--color-primary)',
              opacity: m.isRead ? 0.8 : 1
            }}>
              <div className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', gap: 'var(--space-4)' }}>
                    <div style={{ 
                      width: '40px', height: '40px', borderRadius: 'var(--radius-full)', 
                      background: m.isRead ? 'var(--color-bg-alt)' : 'var(--color-primary-light)',
                      color: m.isRead ? 'var(--color-text-secondary)' : 'var(--color-primary)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      {m.isRead ? <MailOpen size={20} /> : <Mail size={20} />}
                    </div>
                    <div>
                      <h3 style={{ fontSize: 'var(--font-size-lg)', marginBottom: 'var(--space-1)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                        {m.senderName} 
                        {!m.isRead && <span className="badge badge--primary">Yeni</span>}
                      </h3>
                      <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Mail size={14} /> {m.senderEmail}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={14} /> {new Date(m.createdAt).toLocaleString('tr-TR')}</span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                    <form action={async () => { 'use server'; await toggleMessageRead(m.id, !m.isRead); }}>
                      <button type="submit" className="btn btn--outline btn--sm">
                        {m.isRead ? 'Okunmadı İşaretle' : 'Okundu İşaretle'}
                      </button>
                    </form>
                    <form action={async () => { 'use server'; await deleteMessage(m.id); }}>
                      <DeleteButton message="Bu mesajı silmek istediğinize emin misiniz?" />
                    </form>
                  </div>
                </div>
                
                <div style={{ 
                  background: 'var(--color-bg-alt)', padding: 'var(--space-4)', borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)'
                }}>
                  <div style={{ fontSize: 'var(--font-size-sm)', fontWeight: 600, marginBottom: 'var(--space-2)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Tag size={14} /> Konu: {m.subject}
                  </div>
                  <p style={{ margin: 0, whiteSpace: 'pre-wrap', color: 'var(--color-text-main)' }}>{m.message}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
