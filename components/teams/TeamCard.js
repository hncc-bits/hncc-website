import Image from 'next/image';
import { FaEnvelope, FaGithub, FaLinkedin } from 'react-icons/fa';
import Style from './Team.module.css';

const ICON_SIZE = 20;

function TeamCard({ name, title, company, socials, imageSrc, lazyImageSrc }) {
  return (
    <div className={Style.card}>
      <div className="z-10 w-full text-center overflow-hidden rounded-xl border border-ice">
        <Image
          className="z-10 rounded-xl object-cover object-top"
          height="100%"
          width="100%"
          layout="responsive"
          src={imageSrc}
          alt={name}
          quality={100}
          placeholder="blur"
          blurDataURL={lazyImageSrc}
        />
      </div>
      <div className="z-10 text-center my-4">
        <h3 className="text-lg font-semibold text-snow">{name}</h3>
        {title && <h4 className="text-sm text-glacier mt-0.5">{title}</h4>}
        {company && (
          <p className="text-xs font-mono text-snow-mist mt-1">{company}</p>
        )}
      </div>
      <div className={Style.socials}>
        {socials.gb || socials.email || socials.linkedin ? (
          <>
            {socials.gb && (
              <a
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} GitHub`}
                href={`https://github.com/${socials.gb}/`}
              >
                <FaGithub size={ICON_SIZE} />
              </a>
            )}

            {socials.linkedin && (
              <a
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} LinkedIn`}
                href={`https://www.linkedin.com/in/${socials.linkedin}/`}
              >
                <FaLinkedin size={ICON_SIZE} />
              </a>
            )}
            {socials.email && (
              <a
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${name} Email`}
                href={`mailto:${socials.email}`}
              >
                <FaEnvelope size={ICON_SIZE} />
              </a>
            )}
          </>
        ) : (
          <span className="text-xs font-mono text-snow-muted">
            Socially Invisible
          </span>
        )}
      </div>
    </div>
  );
}

export default TeamCard;
