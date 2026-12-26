import Image from 'next/image';
import styles from './EditorialPhoto.module.css';

type EditorialPhotoCredit = {
  label: string;
  href: string;
  license?: { label: string; href: string };
};

type EditorialPhotoProps = {
  src: string;
  alt: string;
  sizes: string;
  caption?: string;
  credit?: EditorialPhotoCredit;
  position?: string;
  priority?: boolean;
  className?: string;
};

export default function EditorialPhoto({ src, alt, sizes, caption, credit, position, priority = false, className }: EditorialPhotoProps) {
  return (
    <figure className={className ? styles.frame + ' ' + className : styles.frame}>
      <div className={styles.media}>
        <Image src={src} alt={alt} fill sizes={sizes} preload={priority} style={{ objectPosition: position }} />
      </div>
      {(caption || credit) && (
        <figcaption className={styles.caption}>
          {caption && <span>{caption}</span>}
          {credit && (
            <span className={styles.credit}>
              <a href={credit.href}>{credit.label}</a>
              {credit.license && <> · <a href={credit.license.href}>{credit.license.label}</a></>}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
