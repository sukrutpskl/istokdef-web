import { prisma } from '@/lib/prisma';
import { updateVideo } from '../actions';
import Link from 'next/link';
import { ArrowLeft, Save } from 'lucide-react';
import { notFound } from 'next/navigation';
import SubmitButton from '@/components/admin/SubmitButton';


export default async function EditVideoPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const videoId = parseInt(params.id);
  if (isNaN(videoId)) notFound();

  const video = await prisma.video.findUnique({ where: { id: videoId } });
  if (!video) notFound();

  const updateAction = updateVideo.bind(null, video.id);

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', marginBottom: 'var(--space-8)' }}>
        <Link href="/admin/videolar" className="btn btn--outline btn--sm" style={{ padding: '0.4rem' }}>
          <ArrowLeft size={18} />
        </Link>
        <h1 style={{ fontSize: 'var(--font-size-2xl)', margin: 0 }}>Video Düzenle: {video.title}</h1>
      </div>

      <div className="card">
        <form action={updateAction} className="card__body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
          <div className="form-group">
            <label className="form-label">Video Başlığı *</label>
            <input type="text" name="title" className="form-input" required defaultValue={video.title} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-6)', padding: 'var(--space-4)', background: 'var(--color-bg-alt)', borderRadius: 'var(--radius-md)' }}>
            <div className="form-group">
              <label className="form-label">YouTube URL</label>
              <input type="url" name="videoUrl" className="form-input" defaultValue={video.videoUrl.startsWith('http') && !video.videoUrl.includes('/uploads/') ? video.videoUrl : ''} placeholder="https://www.youtube.com/watch?v=..." />
              <small style={{ color: 'var(--color-text-muted)' }}>Mevcut: {video.videoUrl}</small>
            </div>
            <div className="form-group">
              <label className="form-label">Dosyayı Değiştir</label>
              <input type="file" name="videoFile" className="form-input" accept="video/*" />
              <small style={{ color: 'var(--color-text-muted)' }}>Yeni bir video dosyası yüklemek için seçin.</small>
            </div>
          </div>

          <div className="grid grid--2" style={{ gap: 'var(--space-6)' }}>
            <div className="form-group">
              <label className="form-label">Kategori</label>
              <input type="text" name="category" className="form-input" defaultValue={video.category || ''} />
            </div>
            <div className="form-group">
              <label className="form-label">Slug (URL)</label>
              <input type="text" name="slug" className="form-input" defaultValue={video.slug} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Açıklama</label>
            <textarea name="description" className="form-textarea" rows={3} defaultValue={video.description}></textarea>
          </div>

          <div className="form-group" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <input type="checkbox" name="isPublished" id="isPublished" defaultChecked={video.isPublished} />
            <label htmlFor="isPublished">Yayında</label>
            <input type="hidden" name="sortOrder" defaultValue={video.sortOrder} />
          </div>

          <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-6)', display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-4)' }}>
            <Link href="/admin/videolar" className="btn btn--outline">İptal</Link>
            <SubmitButton>
              <Save size={18} /> Güncelle
            </SubmitButton>
          </div>
        </form>
      </div>
    </div>
  );
}

