'use client';

import { useState, useEffect } from 'react';
import { Trash2, Save, CheckSquare, Square, ArrowLeft, ArrowRight, Play, ExternalLink, Edit } from 'lucide-react';
import { bulkDeleteVideos, updateVideosOrder } from '@/app/admin/(dashboard)/videolar/actions';
import Link from 'next/link';


interface VideoItem {
  id: number;
  title: string;
  videoUrl: string;
  category: string;
  sortOrder: number;
}

interface VideoManagerProps {
  initialVideos: VideoItem[];
}

export default function VideoManager({ initialVideos }: VideoManagerProps) {
  const [videos, setVideos] = useState<VideoItem[]>(initialVideos);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const sorted = [...initialVideos].sort((a, b) => a.sortOrder - b.sortOrder);
    setVideos(sorted);
  }, [initialVideos]);

  const toggleSelect = (id: number) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === videos.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(videos.map(v => v.id));
    }
  };

  const handleBulkDelete = async () => {
    if (selectedIds.length === 0) return;
    if (!confirm(`${selectedIds.length} adet videoyu silmek istediğinize emin misiniz?`)) return;

    setIsSaving(true);
    try {
      await bulkDeleteVideos(selectedIds);
      setVideos(prev => prev.filter(v => !selectedIds.includes(v.id)));
      setSelectedIds([]);
    } catch (err) {
      alert('Silme sırasında bir hata oluştu.');
    } finally {
      setIsSaving(false);
    }
  };

  const moveVideo = (index: number, direction: 'prev' | 'next') => {
    const newVideos = [...videos];
    const targetIndex = direction === 'prev' ? index - 1 : index + 1;
    
    if (targetIndex < 0 || targetIndex >= newVideos.length) return;
    
    [newVideos[index], newVideos[targetIndex]] = [newVideos[targetIndex], newVideos[index]];
    
    const updated = newVideos.map((v, i) => ({ ...v, sortOrder: i }));
    setVideos(updated);
  };

  const handleSaveOrder = async () => {
    setIsSaving(true);
    try {
      await updateVideosOrder(videos.map((v, i) => ({ id: v.id, sortOrder: i })));
      alert('Sıralama başarıyla kaydedildi.');
    } catch (err) {
      alert('Sıralama kaydedilirken bir hata oluştu.');
    } finally {
      setIsSaving(false);
    }
  };

  const getYoutubeId = (url: string) => {
    const match = url.match(/(?:embed\/|v=)([^&?/\s]+)/);
    return match ? match[1] : null;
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
            {selectedIds.length === videos.length ? <CheckSquare size={18} /> : <Square size={18} />}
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
        * Videoların altındaki okları kullanarak yerlerini değiştirebilirsiniz. Değişiklik sonrası "Sıralamayı Kaydet" butonuna basmayı unutmayın.
      </small>

      {/* Video Grid */}
      {videos.length === 0 ? (
        <div className="card" style={{ padding: 'var(--space-12)', textAlign: 'center', color: 'var(--color-text-muted)', background: 'transparent', border: '2px dashed var(--color-border)' }}>
          Henüz video bulunmuyor.
        </div>
      ) : (
        <div className="grid grid--3" style={{ gap: 'var(--space-4)' }}>
          {videos.map((video, index) => {
            const ytId = getYoutubeId(video.videoUrl);
            const thumbUrl = ytId ? `https://img.youtube.com/vi/${ytId}/mqdefault.jpg` : null;

            return (
              <div 
                key={video.id} 
                className={`card ${selectedIds.includes(video.id) ? 'selected' : ''}`} 
                style={{ 
                  padding: 'var(--space-2)', 
                  position: 'relative', 
                  overflow: 'hidden',
                  border: selectedIds.includes(video.id) ? '2px solid var(--color-primary)' : '1px solid var(--color-border)',
                  transition: 'all 0.2s',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                {/* Checkbox Overlay */}
                <div 
                  onClick={() => toggleSelect(video.id)}
                  style={{ 
                    position: 'absolute', 
                    top: 'var(--space-2)', 
                    left: 'var(--space-2)', 
                    zIndex: 10,
                    cursor: 'pointer'
                  }}
                >
                  {selectedIds.includes(video.id) ? 
                    <CheckSquare size={20} style={{ color: 'var(--color-primary)', fill: 'white' }} /> : 
                    <Square size={20} style={{ color: 'white', filter: 'drop-shadow(0 0 2px rgba(0,0,0,0.5))' }} />
                  }
                </div>

                {/* Thumbnail */}
                <div style={{ position: 'relative', aspectRatio: '16/9', background: 'var(--color-bg-alt)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                  {thumbUrl ? (
                    <img src={thumbUrl} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  ) : (
                    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Play size={32} style={{ opacity: 0.2 }} />
                    </div>
                  )}
                  <div style={{ position: 'absolute', bottom: 4, right: 4, background: 'rgba(0,0,0,0.7)', color: 'white', fontSize: '10px', padding: '2px 6px', borderRadius: '4px' }}>
                    {video.category || 'Video'}
                  </div>
                </div>

                {/* Controls */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', marginTop: 'var(--space-2)', flex: 1 }}>
                  <div style={{ 
                    fontSize: '13px', 
                    color: 'var(--color-text-primary)', 
                    overflow: 'hidden', 
                    textOverflow: 'ellipsis', 
                    whiteSpace: 'nowrap',
                    fontWeight: 600
                  }}>
                    {video.title}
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
                        onClick={() => moveVideo(index, 'prev')}
                        disabled={index === 0}
                        className="btn btn--sm btn--ghost"
                        style={{ padding: '2px' }}
                      >
                        <ArrowLeft size={16} />
                      </button>
                      <button 
                        type="button" 
                        onClick={() => moveVideo(index, 'next')}
                        disabled={index === videos.length - 1}
                        className="btn btn--sm btn--ghost"
                        style={{ padding: '2px' }}
                      >
                        <ArrowRight size={16} />
                      </button>
                    </div>
                    
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <Link href={`/admin/videolar/${video.id}`} className="btn btn--sm btn--ghost" style={{ padding: '2px' }}>
                        <Edit size={16} />
                      </Link>
                      <a href={video.videoUrl} target="_blank" className="btn btn--sm btn--ghost" style={{ padding: '2px' }}>
                        <ExternalLink size={16} />
                      </a>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
