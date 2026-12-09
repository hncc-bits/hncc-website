import { FaFacebook, FaInstagram, FaGithub, FaLinkedin } from 'react-icons/fa';
import Styles from './SocialsBar.module.css';

const ICON_SIZE = 36;

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/hnccbits/',
    Icon: FaFacebook,
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/hnccbits/',
    Icon: FaInstagram,
  },
  {
    name: 'GitHub',
    href: 'https://github.com/hncc-bits',
    Icon: FaGithub,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/hnccbits/',
    Icon: FaLinkedin,
  },
];

function SantaCap() {
  return (
    <svg
      className={Styles.santaCap}
      viewBox="0 0 36 28"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 19 C9 10, 16 4, 23 6 C27 7, 29 11, 31 13 C28 13, 27 15, 27 19 Z"
        fill="#dc2626"
      />
      <path
        d="M11 18 C12 12, 17 7, 22 8"
        stroke="#f87171"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <rect x="6" y="18" width="23" height="5.5" rx="2.75" fill="#f8fafc" />
      <circle cx="31" cy="13.5" r="3.4" fill="#ffffff" />
    </svg>
  );
}

function SocialsBar() {
  return (
    <section className={Styles.socialsBar}>
      {SOCIAL_LINKS.map(({ name, href, Icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={name}
        >
          <SantaCap />
          <Icon className={Styles.socialsBarIcons} size={ICON_SIZE} />
        </a>
      ))}
    </section>
  );
}

export default SocialsBar;
