import { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { Play, Clock, Calendar } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Video Galerisi',
  description: 'İSTOKDEF video galerisi, etkinlik videoları ve tanıtım filmleri.',
};

export default async function VideosPage() {
  const videos = await prisma.video.findMany({
    where: { isPublished: true },
    orderBy: { sortOrder: 'asc' }
  });

  return (
    <>
      <div className="page-header">
        <div className="container">
          <h1 className="page-header__title">Video Galerisi</h1>
          <div className="page-header__breadcrumb">
            <Link href="/">Ana Sayfa</Link><span>/</span><span>Videolar</span>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {videos.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: 'var(--space-12)' }}>
              Henüz video eklenmedi.
            </div>
          ) : (
            <div className="grid grid--2" style={{ gap: 'var(--space-8)' }}>
              {videos.map((video) => {
                const isUploaded = video.videoUrl.startsWith('/uploads/');
                
                return (
                  <div key={video.id} className="card" style={{ overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div style={{
                      aspectRatio: '16/9',
                      background: '#000',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      position: 'relative',
                    }}>
                      {isUploaded ? (
                        <video 
                          controls 
                          style={{ width: '100%', height: '100%' }}
                          preload="metadata"
                          playsInline
                        >
                          <source src={video.videoUrl} type="video/mp4" />
                          Tarayıcınız video oynatmayı desteklemiyor.
                        </video>

                      ) : (
                        <iframe
                          src={video.videoUrl}
                          title={video.title}
                          style={{ width: '100%', height: '100%', border: 0 }}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          allowFullScreen
                        ></iframe>
                      )}
                    </div>
                    <div className="card__body" style={{ flex: 1 }}>
                      <h3 className="card__title">{video.title}</h3>
                      {video.description && <p className="card__text" style={{ fontSize: 'var(--font-size-sm)' }}>{video.description}</p>}
                      <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)', marginTop: 'var(--space-2)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Calendar size={12} />
                          {new Date(video.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                        </span>
                        {video.category && <span>• {video.category}</span>}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

    </>
  );
}

