import { FaFacebook, FaInstagram, FaGithub, FaLinkedin } from 'react-icons/fa';
import Styles from './SocialsBar.module.css';

const ICON_SIZE = 20;
function SocialsBar() {
  return (
    <aside className={Styles.socialsBar} aria-label="Social links">
      <a
        href="https://www.facebook.com/hnccbits/"
        target="_blank"
        rel="noreferrer"
      >
        <FaFacebook className={Styles.socialsBarIcons} size={ICON_SIZE} />
      </a>
      <a
        href="https://www.instagram.com/hnccbits/"
        target="_blank"
        rel="noreferrer"
      >
        <FaInstagram className={Styles.socialsBarIcons} size={ICON_SIZE} />
      </a>
      <a href="https://github.com/hncc-bits" target="_blank" rel="noreferrer">
        <FaGithub className={Styles.socialsBarIcons} size={ICON_SIZE} />
      </a>
      <a
        href="https://www.linkedin.com/company/hnccbits/"
        target="_blank"
        rel="noreferrer"
      >
        <FaLinkedin className={Styles.socialsBarIcons} size={ICON_SIZE} />
      </a>
    </aside>
  );
}

export default SocialsBar;
