import Link from 'next/link';
import { useEffect, useRef } from 'react';
import Button from '../button/Button';
import BottomGlitter from '../StyledText/BottomGlitter';
import { WinterCrystal } from '../winter/WinterAccents';

function HomeAbout() {
  const ref = useRef();

  useEffect(() => {
    const handleScroll = () => {
      if (ref.current) {
        if (window.innerHeight + 100 > ref.current.getBoundingClientRect().y) {
          ref.current.classList.add('active');
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={ref}
      className="container-70 my-20 py-14 fadeonscroll sm:my-10 sm:py-8 sm:transform-none sm:opacity-100"
    >
      <div className="grid grid-cols-12 gap-10 items-start lg:grid-cols-1 lg:gap-6">
        <div className="col-span-5 lg:col-span-1">
          <span className="winter-eyebrow mb-3">Who We Are</span>
          <div>
            <BottomGlitter text="About HnCC" />
          </div>
          <div className="mt-10 lg:hidden">
            <WinterCrystal size={88} className="text-glacier/[0.09]" />
          </div>
        </div>
        <div className="col-span-7 lg:col-span-1">
          <p className="text-lg leading-relaxed text-snow-mist max-w-[65ch] sm:text-base">
            HnCC or Hackathon and Coding Club is the official club of BIT Sindri
            that has the motto to instill a coding culture, collaborate, and
            arrange events relevant to Open Source, Graphics and Game
            Development, Web Development, App Development, and many other topics.
            Many students at the institute are doing well, but they can do even
            more if they get proper guidance. These students invariably maintain
            contact with a select lot of elite, wise seniors who act as mentors
            or friends. The purpose of HnCC is to provide an official platform
            for these efforts to encourage them by officially endorsing them and
            helping them surmount the hostel boundaries for a healthier and
            fruitful network.
          </p>
          <div className="mt-8">
            <Link href="/about">
              <a className="inline-flex rounded-full">
                <Button>
                  <span>View More</span>
                </Button>
              </a>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeAbout;
