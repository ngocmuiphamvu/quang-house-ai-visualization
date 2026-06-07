import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { assets } from '../assetsConfig';
import SectionHeader from './SectionHeader';
import { projectContent } from '../data/projectContent';

export const VideoSection: React.FC = () => {
  const [isVideoMissing, setIsVideoMissing] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const checkVideo = async () => {
      try {
        const response = await fetch(assets.video, { method: 'HEAD' });
        if (!cancelled) {
          setIsVideoMissing(!response.ok);
        }
      } catch {
        if (!cancelled) {
          setIsVideoMissing(true);
        }
      }
    };

    checkVideo();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section id="video" className="py-20 md:py-28 bg-white scroll-mt-20">
      <div className="max-w-[1200px] mx-auto px-6">
        
        {/* Section Header */}
        <SectionHeader
          eyebrow={projectContent.video.eyebrow}
          title={projectContent.video.title}
          subtitle={projectContent.video.subtitle}
        />

        {/* Video Card Trigger Structure */}
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group relative rounded-[24px] overflow-hidden shadow-[0_12px_45px_rgba(44,44,44,0.08)] border border-brand-gray/40 aspect-video select-none"
          >
            <video
              src={assets.video}
              poster={assets.exteriorNight || assets.hero}
              controls
              preload="metadata"
              playsInline
              title="Quang House cinematic visualization video"
              aria-label="Cinematic video walkthrough for Quang House project"
              className="w-full h-full object-contain bg-black"
              onError={() => setIsVideoMissing(true)}
              onLoadedData={() => setIsVideoMissing(false)}
            />

            {/* Light atmospheric overlay to preserve visual style */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

            {isVideoMissing ? (
              <div className="absolute inset-0 z-20 flex items-center justify-center bg-brand-charcoal/80 p-6 text-center">
                <p className="text-xs md:text-sm text-brand-beige leading-relaxed max-w-xl">
                  Video file is missing. Please copy Video phối cảnh 01.mp4 into public/assets/Phối cảnh nhà anh Quang/
                </p>
              </div>
            ) : null}

            {/* Little Tech Data specs watermark top left */}
            <div className="pointer-events-none absolute top-6 left-6 font-mono text-[9px] text-white/70 bg-black/45 backdrop-blur-md py-1 px-2.5 rounded-sm">
              {projectContent.video.specswatermark}
            </div>

          </motion.div>

          {/* Core Descriptive Context */}
          <div className="mt-8 text-center max-w-2xl mx-auto">
            <p className="font-sans font-light text-xs md:text-sm text-gray-400 leading-relaxed">
              {projectContent.video.caption}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

export default VideoSection;
