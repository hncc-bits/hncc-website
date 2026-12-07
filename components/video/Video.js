import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import Button from '../button/Button';
import { WinterCrystal, WinterHorizon } from '../winter/WinterAccents';
import styles from './Video.module.css';

function Video() {
  const [video, setVideo] = useState('design');
  const [documentWidth, setDocumentWidth] = useState(0);

  useEffect(() => {
    setDocumentWidth(document.documentElement.clientWidth);
  }, []);

  const VideoPlay = useCallback((src) => {
    setVideo(src);
    const container = document.getElementById('videoContainer');
    if (container) container.style.opacity = 1;
    const vidElement = document.getElementById(`video-${src}`);
    if (vidElement) {
      vidElement.play().catch(() => {});
    }
  }, []);

  const VideoPause = useCallback(() => {
    const container = document.getElementById('videoContainer');
    if (container) container.style.opacity = 0;
    ['design', 'develop', 'code'].forEach((src) => {
      const vidElement = document.getElementById(`video-${src}`);
      if (vidElement) vidElement.pause();
    });
    setVideo('');
  }, []);

  const Heading = useCallback(
    ({ src, text }) => {
      return (
        <h1
          onMouseEnter={() => {
            VideoPlay(src);
          }}
          onMouseLeave={VideoPause}
          onTouchStart={() => {
            VideoPlay(src);
          }}
        >
          {text}
        </h1>
      );
    },
    [VideoPause, VideoPlay]
  );

  return (
    <section className={styles.video}>
      {documentWidth >= 600 && (
        <div id="videoContainer" className={styles.designVideoContainer}>
          <video
            src="/video/design.mp4"
            autoPlay
            muted
            loop
            controls={false}
            id="video-design"
            className={
              video === 'design' ? 'w-screen opacity-100' : 'w-0 opacity-0'
            }
          >
            <track kind="captions" />
          </video>
          <video
            src="/video/develop.mp4"
            autoPlay
            muted
            loop
            controls={false}
            id="video-develop"
            className={
              video === 'develop' ? 'w-screen opacity-100' : 'w-0 opacity-0'
            }
          >
            <track kind="captions" />
          </video>
          <video
            src="/video/code.mp4"
            autoPlay
            muted
            loop
            controls={false}
            id="video-code"
            className={
              video === 'code' ? 'w-screen opacity-100' : 'w-0 opacity-0'
            }
          >
            <track kind="captions" />
          </video>
        </div>
      )}

      <WinterCrystal
        size={180}
        className="absolute top-12 right-14 text-glacier/[0.07] z-10 md:hidden"
      />
      <WinterCrystal
        size={110}
        className="absolute bottom-24 left-12 text-aurora/[0.06] z-10 md:hidden"
      />

      <div className={styles.heroOverlay}>
        <div className="container-70 flex flex-col items-center text-center sm:items-start sm:text-left">
          <span className="winter-eyebrow mb-6 sm:mb-4">
            Hackathon & Coding Club · BIT Sindri
          </span>

          <div className={styles.content}>
            {documentWidth >= 600 ? (
              <>
                <Heading src="design" text="Design." />
                <Heading src="develop" text="Develop." />
                <Heading src="code" text="Code." />
              </>
            ) : (
              <>
                <h1>Design.</h1>
                <h1>Develop.</h1>
                <h1>Code.</h1>
              </>
            )}
          </div>

          <p className="mt-8 max-w-xl text-lg text-snow-mist leading-relaxed sm:mt-4 sm:text-base">
            The official student developer community of BIT Sindri—building a
            collaborative culture around open source, hackathons, and software
            craft.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:justify-start">
            <Link href="/events">
              <a className="inline-flex rounded-full">
                <Button
                  style={{ border: 'none' }}
                  className="bg-glacier text-midnight font-semibold hover:text-midnight"
                >
                  <span>Explore Events</span>
                </Button>
              </a>
            </Link>
            <Link href="/about">
              <a className="inline-flex rounded-full">
                <Button>
                  <span>About HnCC</span>
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </div>

      <WinterHorizon className="absolute bottom-0 left-0 right-0 h-20 z-10 sm:h-12" />
    </section>
  );
}

export default Video;
