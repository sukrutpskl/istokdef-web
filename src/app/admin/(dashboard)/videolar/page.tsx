import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus, Edit, Video, Trash2, ExternalLink } from 'lucide-react';
import DeleteButton from '@/components/admin/DeleteButton';
import { deleteVideo } from './actions';

import VideoManager from '@/components/admin/VideoManager';

export default async function VideoAdminPage() {
  const videos = await prisma.video.findMany({
    orderBy: { sortOrder: 'asc' }
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-8)' }}>
        <div>
          <h1 style={{ fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Video Galerisi</h1>
          <p style={{ color: 'var(--color-text-secondary)' }}>YouTube ve yüklü videoları buradan yönetebilirsiniz.</p>
        </div>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <Link href="/admin/videolar/yeni" className="btn btn--primary"><Plus size={18} /> Yeni Video Ekle</Link>
        </div>
      </div>

      <VideoManager initialVideos={videos} />
    </div>
  );
}

