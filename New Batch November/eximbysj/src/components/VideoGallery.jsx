/* ========================================
   Video Gallery Component
   ======================================== */

import { useState } from 'react';
import { Play } from 'lucide-react';
import { videoSectionEnabled, videos } from '../data/videos';

const VideoGallery = () => {
  if (!videoSectionEnabled || videos.length === 0) return null;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);

  return (
    <section id="videos" className="video-gallery section-padding" aria-labelledby="videos-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="videos-heading">Company &amp; Product Videos</h2>
          <p>Explore EXIMBYSJ through our product and company showcase videos.</p>
        </div>

        <div className="video-grid">
          {videos.map((video) => (
            <div
              key={video.id}
              className="video-card"
              onClick={() => {
                setSelectedVideo(video);
                setIsModalOpen(true);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  setSelectedVideo(video);
                  setIsModalOpen(true);
                }
              }}
            >
              <div className="video-thumbnail">
                {video.thumbnail ? (
                  <img src={video.thumbnail} alt={video.title} loading="lazy" decoding="async" />
                ) : (
                  <div style={{ width: '100%', height: '100%', background: '#e8e8e0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Play size={32} />
                  </div>
                )}
                <div className="video-play-overlay">
                  <div className="video-play-button">
                    <Play size={24} />
                  </div>
                </div>
              </div>
              <div className="video-info">
                <h3>{video.title}</h3>
                <p>{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VideoGallery;