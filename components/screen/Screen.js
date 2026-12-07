import WinterCursor from '../winter/WinterCursor';
import WinterSnowfall from '../winter/WinterSnowfall';
import Footer from '../footer/Footer';
import Navbar from '../navbar/Navbar';
import SocialsBar from '../socialsbar/SocialsBar';

function Screen({ children }) {
  return (
    <main id="overlayScreen" className="min-h-screen relative">
      <WinterCursor />
      <WinterSnowfall />
      <div className="relative z-[2]">
        <Navbar />
        <SocialsBar />
        {children}
        <Footer />
      </div>
    </main>
  );
}

export default Screen;
