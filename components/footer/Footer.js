import Link from 'next/link';
import BottomGlitter from '../StyledText/BottomGlitter';
import { WinterCrystal } from '../winter/WinterAccents';
import Styles from './Footer.module.css';

function Footer() {
  return (
    <footer className={`${Styles.footer} overflow-hidden`}>
      <WinterCrystal
        size={160}
        className="absolute top-8 right-12 text-glacier/[0.06] sm:hidden"
      />
      <div className="container-70 relative z-10">
        <div className="pb-4">
          <span className="winter-eyebrow mb-3">Contacts</span>
          <div>
            <BottomGlitter text="Get In Touch" />
          </div>
        </div>

        <div className={Styles.linksContainer}>
          <div className="flex-2 md:flex-1">
            <div className="mb-6 flex flex-col">
              <h3 className="text-xl font-semibold mb-1.5 text-snow">Write</h3>
              <p className="text-base font-normal">
                <a href="mailto:hnccbits@gmail.com">hnccbits@gmail.com</a>
              </p>
            </div>
            <div className="flex flex-col">
              <h3 className="text-xl font-semibold mb-1.5 text-snow">Meet</h3>
              <p className="text-base font-normal text-snow-mist leading-relaxed">
                BIT, Sindri <br />
                Dhanbad-828123 <br />
                Jharkhand, India
              </p>
            </div>
          </div>

          <div className="flex-4 md:flex-1">
            <h3 className="text-xl font-semibold mb-3 text-snow">
              Other Pages
            </h3>
            <Link href="/events">
              <a className="block text-base my-2">Events</a>
            </Link>
            <a
              href="https://blog.hnccbits.com"
              className="block text-base my-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              Blog
            </a>
            <a
              href="https://bitsindri.ac.in"
              className="block text-base my-2"
              target="_blank"
              rel="noopener noreferrer"
            >
              BIT Sindri
            </a>
          </div>

          <div className="flex-4 md:flex-1">
            <h3 className="text-xl font-semibold mb-3 text-snow">Get Help</h3>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSem5YguiL7qKFEkauXzFevxd6K1jd265p0FeBOu93OvaxTuvw/viewform"
              className="block text-base my-2"
              target="_blank"
              rel="noreferrer"
            >
              Join Us
            </a>
            <Link href="/faqs">
              <a className="block text-base my-2">FAQs</a>
            </Link>
            <Link href="/contact">
              <a className="block text-base my-2">Contact Us</a>
            </Link>
          </div>
        </div>

        <div className={Styles.copyrightBottom}>
          <p className="text-sm text-snow-muted">
            © {new Date().getFullYear()} Hackathon and Coding Club. All rights
            reserved.
          </p>

          <p className="flex items-center text-sm text-snow-muted">
            Crafted with&nbsp;
            <span className="text-glacier text-base" aria-hidden="true">
              ♥
            </span>
            &nbsp;by HnCC Team.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
