'use client';

import { useState, useEffect } from 'react';
import { Trash2, Save, CheckSquare, Square, ArrowLeft, ArrowRight, MoreVertical } from 'lucide-react';
import { bulkDeletePhotos, updatePhotosOrder } from '@/app/admin/(dashboard)/galeri/actions';

interface Photo {
  id: number;
  filePath: string;
  caption: string;
  sortOrder: number;
}

interface PhotoManagerProps {
  albumId: number;
  initialPhotos: Photo[];
}

export default function PhotoManager({ albumId, initialPhotos }: PhotoManagerProps) {
  const [photos, setPhotos] = useState<Photo[]>(initialPhotos);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  // Sync state with props when new photos are uploaded (server-side revalidation)
  useEffect(() => {
    // Ensure photos are sorted by sortOrder correctly when props change
    const sorted = [...initialPhotos].sort((a, b) => a.sortOrder - b.sortOrder);
    setPhotos(sorted);
  }, [initialPhotos]);

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === photos.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(photos.map(p => p.id));
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    if (!confirm(`${selectedIds.length} adet fotoğrafı silmek istediğinize emin misiniz?`)) return;

    setIsSaving(true);
    try {
      await bulkDeletePhotos(albumId, selectedIds);
      setPhotos(prev => prev.filter(p => !selectedIds.includes(p.id)));
      setSelectedIds([]);
    } catch (err) {
      alert('Silme sırasında bir hata oluştu.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSortChange = (id: number, order: number) => {
    const newPhotos = [...photos].map(p => p.id === id ? { ...p, sortOrder: order } : p);
    // Sort local state immediately
    setPhotos(newPhotos.sort((a, b) => a.sortOrder - b.sortOrder));
  };

  const movePhoto = (index: number, direction: 'prev' | 'next') => {
    const newPhotos = [...photos];
    const targetIndex = direction === 'prev' ? index - 1 : index + 1;
    
    if (targetIndex < 0 || targetIndex >= newPhotos.length) return;
    
    // Swap
    [newPhotos[index], newPhotos[targetIndex]] = [newPhotos[targetIndex], newPhotos[index]];
    
    // Update sortOrders to match new indices
    const updated = newPhotos.map((p, i) => ({ ...p, sortOrder: i }));
    setPhotos(updated);
  };

  const handleSaveOrder = async () => {
    setIsSaving(true);
    try {
      await updatePhotosOrder(albumId, photos.map((p, i) => ({ id: p.id, sortOrder: i })));
      alert('Sıralama başarıyla kaydedildi.');
    } catch (err) {
      alert('Sıralama kaydedilirken bir hata oluştu.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
      {/* İșlemler Çubuğu */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: 'var(--space-4)', 
        background: 'var(--color-bg-alt)', 
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--color-border)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <button 
            type="button" 
            className="btn btn--ghost btn--sm" 
            onClick={toggleSelectAll}
            style={{ padding: '0.2rem 0.5rem' }}
          >
            {selectedIds.length === photos.length ? <CheckSquare size={18} /> : <Square size={18} />}
            Tümünü Seç
          </button>
          
          <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>
            {selectedIds.length} seçili
          </span>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <button 
            type="button" 
            className="btn btn--danger btn--sm" 
            onClick={handleBulkDelete}
            disabled={selectedIds.length === 0 || isSaving}
          >
            <Trash2 size={16} /> Toplu Sil
          </button>
          <button 
            type="button" 
            className="btn btn--primary btn--sm" 
            onClick={handleSaveOrder}
            disabled={isSaving}
          >
            <Save size={16} /> Yeni Sıralamayı Kaydet
          </button>
        </div>
      </div>

      <small style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--space-2)' }}>
        * Resimlerin altındaki okları kullanarak yerlerini değiştirebilirsiniz. Değişiklik sonrası "Sıralamayı Kaydet" butonuna basmayı unutmayın.
      </small>

      {/* Fotoğraf Grid */}
      {photos.length === 0 ? (
        <div className="card" style={{ padding: 'var(--space-12)', textAlign: 'center', color: 'var(--color-text-muted)', background: 'transparent', border: '2px dashed var(--color-border)' }}>
          Bu albümde henüz fotoğraf bulunmuyor.
        </div>
      ) : (
        <div className="grid grid--3" style={{ gap: 'var(--space-4)' }}>
          {photos.map((photo, index) => (
            <div 
              key={photo.id} 
              className={`card ${selectedIds.includes(photo.id) ? 'selected' : ''}`} 
              style={{ 
                padding: 'var(--space-2)', 
                position: 'relative', 
                overflow: 'hidden',
                border: selectedIds.includes(photo.id) ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                transition: 'all 0.2s',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              {/* Checkbox Overlay */}
              <div 
                onClick={() => toggleSelect(photo.id)}
                style={{ 
                  position: 'absolute', 
                  top: 'var(--space-2)', 
                  left: 'var(--space-2)', 
                  zIndex: 10,
                  cursor: 'pointer'
                }}
              >
                {selectedIds.includes(photo.id) ? 
                  <CheckSquare size={20} style={{ color: 'var(--color-primary)', fill: 'white' }} /> : 
                  <Square size={20} style={{ color: 'white', filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.5))' }} />
                }
              </div>

              {/* Thumbnail */}
              <img 
                src={photo.filePath} 
                alt={photo.caption || ''} 
                style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', borderRadius: 'var(--radius-sm)', cursor: 'pointer' }} 
                onClick={() => toggleSelect(photo.id)}
              />

              {/* Controls */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginTop: 'var(--space-2)', flex: 1 }}>
                <div style={{ 
                  fontSize: '11px', 
                  color: 'var(--color-text-secondary)', 
                  overflow: 'hidden', 
                  textOverflow: 'ellipsis', 
                  whiteSpace: 'nowrap',
                  fontWeight: 500
                }}>
                  {photo.caption}
                </div>
                
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  background: 'var(--color-bg-alt)',
                  padding: '4px',
                  borderRadius: 'var(--radius-sm)',
                  marginTop: 'auto'
                }}>
                  <div style={{ display: 'flex', gap: '2px' }}>
                    <button 
                      type="button" 
                      onClick={() => movePhoto(index, 'prev')}
                      disabled={index === 0}
                      className="btn btn--sm btn--ghost"
                      style={{ padding: '2px' }}
                      title="Sola Taşı"
                    >
                      <ArrowLeft size={16} />
                    </button>
                    <button 
                      type="button" 
                      onClick={() => movePhoto(index, 'next')}
                      disabled={index === photos.length - 1}
                      className="btn btn--sm btn--ghost"
                      style={{ padding: '2px' }}
                      title="Sağa Taşı"
                    >
                      <ArrowRight size={16} />
                    </button>
                  </div>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ fontSize: '10px', fontWeight: 600, color: 'var(--color-primary)' }}>#{index + 1}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
