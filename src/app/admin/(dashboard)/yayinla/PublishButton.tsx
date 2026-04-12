'use client';

import { useState } from 'react';
import { Rocket, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { deployToLiveAction } from './actions';

export default function PublishButton() {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handlePublish = async () => {
    if (!confirm('Tüm değişiklikleri canlı siteye aktarmak üzeresiniz. Emin misiniz?')) return;

    setStatus('loading');
    try {
      const result = await deployToLiveAction();
      if (result.success) {
        setStatus('success');
        setMessage(result.message);
      } else {
        setStatus('error');
        setMessage(result.message || 'Bir hata oluştu.');
      }
    } catch (err: any) {
      setStatus('error');
      setMessage(err.message || 'Beklenmedik bir hata oluştu.');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      <button 
        onClick={handlePublish}
        disabled={status === 'loading' || status === 'success'}
        style={{ 
          width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-3)',
          padding: 'var(--space-4)', background: status === 'success' ? 'var(--color-success)' : 'var(--color-primary)',
          color: 'white', borderRadius: 'var(--radius-lg)', cursor: 'pointer', border: 'none',
          fontSize: 'var(--font-size-base)', fontWeight: 700, transition: 'all 0.3s',
          boxShadow: '0 4px 14px rgba(0,0,0,0.1)'
        }}
      >
        {status === 'loading' ? (
          <>
            <Loader2 size={20} className="animate-spin" />
            Aktarılıyor, lütfen bekleyin...
          </>
        ) : status === 'success' ? (
          <>
            <CheckCircle size={20} />
            Yayınlandı!
          </>
        ) : (
          <>
            <Rocket size={20} />
            Değişiklikleri Canlıda Yayınla
          </>
        )}
      </button>

      {status === 'success' && (
        <div style={{ 
          padding: 'var(--space-4)', background: 'var(--color-success-light)', 
          color: 'var(--color-success)', borderRadius: 'var(--radius-md)',
          display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-sm)'
        }}>
          <CheckCircle size={16} /> {message}
        </div>
      )}

      {status === 'error' && (
        <div style={{ 
          padding: 'var(--space-4)', background: 'var(--color-error-light)', 
          color: 'var(--color-error)', borderRadius: 'var(--radius-md)',
          display: 'flex', alignItems: 'center', gap: '8px', fontSize: 'var(--font-size-sm)'
        }}>
          <AlertCircle size={16} /> {message}
        </div>
      )}

      <style jsx>{`
        .animate-spin {
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
