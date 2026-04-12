'use client';

import { useState, useEffect } from 'react';
import { MapPin, Search, Loader2 } from 'lucide-react';

interface LocationPickerProps {
  defaultValue?: string;
  name: string;
}

export default function LocationPicker({ defaultValue = '', name }: LocationPickerProps) {
  const [address, setAddress] = useState(defaultValue);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);

  const searchAddress = async () => {
    if (!searchQuery) return;
    setLoading(true);
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&addressdetails=1&limit=5`);
      const data = await res.json();
      setResults(data);
      setShowResults(true);
    } catch (err) {
      console.error('Search error:', err);
    } finally {
      setLoading(false);
    }
  };

  const selectResult = (result: any) => {
    setAddress(result.display_name);
    setSearchQuery(result.display_name);
    setShowResults(false);
  };

  return (
    <div className="location-picker" style={{ position: 'relative' }}>
      <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
        <input
          type="text"
          name={name}
          className="form-input"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Örn: Bağcılar Kültür Merkezi"
          required
        />
      </div>
      
      <div style={{ marginTop: 'var(--space-2)', display: 'flex', gap: 'var(--space-2)' }}>
        <input
          type="text"
          className="form-input"
          style={{ fontSize: 'var(--font-size-xs)' }}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Haritada ara (Sokak, Mahalle, Şehir...)"
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), searchAddress())}
        />
        <button
          type="button"
          className="btn btn--outline btn--sm"
          onClick={searchAddress}
          disabled={loading}
        >
          {loading ? <Loader2 size={14} className="animate-spin" /> : <Search size={14} />}
          Ara
        </button>
      </div>

      {showResults && results.length > 0 && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          zIndex: 50,
          background: 'white',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-lg)',
          marginTop: 'var(--space-1)',
          maxHeight: '200px',
          overflowY: 'auto'
        }}>
          {results.map((res, i) => (
            <div
              key={i}
              onClick={() => selectResult(res)}
              style={{
                padding: 'var(--space-3)',
                fontSize: 'var(--font-size-xs)',
                cursor: 'pointer',
                borderBottom: i === results.length - 1 ? 'none' : '1px solid var(--color-bg-alt)',
                transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = 'var(--color-bg-alt)'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
            >
              <div style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={12} style={{ color: 'var(--color-primary)' }} />
                {res.name || 'Konum'}
              </div>
              <div style={{ color: 'var(--color-text-secondary)', marginTop: '2px' }}>
                {res.display_name}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
