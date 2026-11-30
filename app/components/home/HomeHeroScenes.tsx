'use client';

import Image from 'next/image';
import { useId, useState, type ReactNode } from 'react';
import styles from './HomeHeroScenes.module.css';

const istanbul = { id: 'istanbul', label: 'Istanbul', caption: 'Istanbul at dusk' } as const;

// Photo sources are recorded in docs/launch/image-credits.md.
const alternateScenes = [
  {
    id: 'cappadocia',
    label: 'Cappadocia',
    caption: 'Cappadocia at sunrise',
    image: '/images/pexels-3889742-1920x1080.jpg',
    alt: 'Two travellers watching hot-air balloons rise over Cappadocia at sunrise',
  },
  {
    id: 'olympos',
    label: 'Olympos',
    caption: 'The Olympos coast',
    image: '/images/dest/olympos.jpg',
    alt: 'Aerial view of Olympos beach curving beneath forested mountains',
  },
] as const;

const scenes = [istanbul, ...alternateScenes];

type AlternateId = (typeof alternateScenes)[number]['id'];
type SceneId = (typeof scenes)[number]['id'];
type AssetStatus = 'loading' | 'ready' | 'error';

type SceneState = {
  requested: SceneId;
  displayed: SceneId;
  assets: Partial<Record<AlternateId, AssetStatus>>;
};

export default function HomeHeroScenes({ children, sizes }: { children: ReactNode; sizes: string }) {
  const sceneArea = useId();
  const [state, setState] = useState<SceneState>({ requested: 'istanbul', displayed: 'istanbul', assets: {} });
  const requested = scenes.find((scene) => scene.id === state.requested) ?? istanbul;
  const displayed = scenes.find((scene) => scene.id === state.displayed) ?? istanbul;
  const requestedStatus = requested.id === 'istanbul' ? 'ready' : state.assets[requested.id];
  let caption: string = displayed.caption;
  if (requestedStatus === 'loading') caption = `Loading ${requested.label}…`;
  if (requestedStatus === 'error') caption = `Couldn’t load ${requested.label}. Select it to try again.`;

  function selectScene(id: SceneId) {
    setState((current) => {
      if (id === 'istanbul' || current.assets[id] === 'ready') {
        return { ...current, requested: id, displayed: id };
      }

      return { ...current, requested: id, assets: { ...current.assets, [id]: 'loading' } };
    });
  }

  function finishLoading(id: AlternateId, result: 'ready' | 'error') {
    setState((current) => {
      let nextDisplayed = current.displayed;
      if (result === 'ready' && current.requested === id) nextDisplayed = id;
      if (result === 'error' && current.displayed === id) nextDisplayed = 'istanbul';

      return { ...current, displayed: nextDisplayed, assets: { ...current.assets, [id]: result } };
    });
  }

  return (
    <div className={styles.gallery}>
      <figure className={styles.stage} id={sceneArea}>
        <div className={styles.photos} aria-busy={requestedStatus === 'loading'}>
          <div className={styles.initial} aria-hidden={displayed.id !== 'istanbul'}>{children}</div>
          {alternateScenes.map((scene) => {
            const status = state.assets[scene.id];
            if (!status || status === 'error') return null;

            const visible = scene.id === displayed.id;
            return (
              <div key={scene.id} className={styles.alternate} data-visible={visible} aria-hidden={!visible}>
                <Image
                  src={scene.image}
                  alt={scene.alt}
                  fill
                  sizes={sizes}
                  loading="eager"
                  onLoad={() => finishLoading(scene.id, 'ready')}
                  onError={() => finishLoading(scene.id, 'error')}
                />
              </div>
            );
          })}
        </div>
        <figcaption className={styles.caption}><span role="status">{caption}</span></figcaption>
      </figure>
      <div className={styles.controls} role="group" aria-label="Choose a destination photo">
        {scenes.map((scene) => (
          <button
            key={scene.id}
            type="button"
            className={styles.sceneButton}
            aria-controls={sceneArea}
            aria-pressed={scene.id === displayed.id}
            data-pending={scene.id === requested.id && requestedStatus === 'loading'}
            onClick={() => selectScene(scene.id)}
          >
            {scene.label}
          </button>
        ))}
      </div>
    </div>
  );
}
