'use client';

import Image from 'next/image';
import { useRef, useState, type MouseEvent } from 'react';
import styles from '../../Home.module.css';

const scenes = [
  { name: 'Istanbul', image: '/images/hero-poster-1920x1080.jpg', start: 0 },
  { name: 'Cappadocia', image: '/images/hero-cappadocia-1000x1250.jpg', start: 7.8 },
  { name: 'The Bosphorus', image: '/images/pexels-1549326-800x1200.jpg', start: 18.9 },
];

export default function FilmGallery() {
  const [scene, setScene] = useState<(typeof scenes)[number] | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);

  function openFilm(event: MouseEvent<HTMLButtonElement>, nextScene: (typeof scenes)[number]) {
    opener.current = event.currentTarget;
    setScene(nextScene);
    dialog.current?.showModal();
  }

  return (
    <section className={styles.films} id="ito-film" aria-labelledby="films-title" tabIndex={-1}>
      <div className={styles.filmInner}>
        <div className={styles.sectionHead}>
          <div>
            <p className={styles.eyebrow}>The ITO film</p>
            <h2 id="films-title">A little closer to Türkiye.</h2>
          </div>
          <p>Choose a scene to watch.</p>
        </div>
        <div className={styles.filmGrid}>
          {scenes.map((item) => (
            <button key={item.name} type="button" className={styles.filmFrame} onClick={(event) => openFilm(event, item)}>
              <Image src={item.image} alt="" fill sizes="(max-width: 660px) 75vw, 40vw" />
              <span className={styles.filmPlayIcon} aria-hidden="true" />
              <span className={styles.frameCopy}>
                <strong>{item.name}</strong>
                <span>Play scene</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <dialog
        ref={dialog}
        className={styles.filmDialog}
        aria-labelledby="film-dialog-title"
        onClose={() => {
          setScene(null);
          opener.current?.focus({ preventScroll: true });
        }}
      >
        <div className={styles.filmDialogHead}>
          <h3 id="film-dialog-title">{scene?.name ?? 'Türkiye film'}</h3>
          <button type="button" autoFocus onClick={() => dialog.current?.close()}>Close</button>
        </div>
        {scene && (
          <video
            key={scene.name}
            controls
            playsInline
            autoPlay
            preload="metadata"
            poster={scene.image}
            onLoadedMetadata={(event) => { event.currentTarget.currentTime = scene.start; }}
            aria-label={`Türkiye film starting at the ${scene.name} scene`}
          >
            <source src="/videos/hero-turkiye-720p.mp4" type="video/mp4" />
            <source src="/videos/hero-turkiye-720p.webm" type="video/webm" />
            <a href="/videos/hero-turkiye-720p.mp4">Open the Türkiye film</a>
          </video>
        )}
      </dialog>
    </section>
  );
}
