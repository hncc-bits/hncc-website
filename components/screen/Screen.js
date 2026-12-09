import { useEffect } from 'react';
import winterBg from '../../assets/christmas_theme/background3.png';
import Footer from '../footer/Footer';
import Navbar from '../navbar/Navbar';
import SocialsBar from '../socialsbar/SocialsBar';
import Snowfall from '../winter/Snowfall';

function Screen({ children }) {
  useEffect(() => {
    const screenEl = document.getElementById('overlayScreen');
    if (!screenEl) return undefined;
    const callback = (e) => {
      const cursor = document.querySelector('.cursor');
      if (cursor) {
        cursor.style.top = `${e.clientY}px`;
        cursor.style.left = `${e.clientX}px`;
      }
    };

    screenEl.addEventListener('mousemove', callback);
    return () => screenEl.removeEventListener('mousemove', callback);
  }, []);

  return (
    <main id="overlayScreen" className="h-full relative">
      <div
        className="fixed inset-0 w-full h-full pointer-events-none -z-10"
        aria-hidden="true"
        style={{
          backgroundColor: '#04131f',
          backgroundImage: `url(${winterBg.src})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center bottom',
          backgroundRepeat: 'no-repeat',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4, 15, 28, 0.35) 0%, rgba(4, 15, 28, 0.55) 45%, rgba(4, 12, 22, 0.76) 78%, rgba(4, 10, 18, 0.85) 100%)',
          }}
        />
      </div>
      <div className="cursor" />
      <Snowfall />
      <Navbar />
      <SocialsBar />
      {children}
      <Footer />
    </main>
  );
}

export default Screen;
