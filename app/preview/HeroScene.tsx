'use client';

import { useEffect, useRef } from 'react';
import styles from './Preview.module.css';

/**
 * Decorative 3D sky for the home hero: a small plane crossing a turning
 * low-poly coast with a domed skyline and Cappadocia balloons. three.js loads
 * after first paint. The gradient behind the canvas is the fallback when
 * WebGL is missing, and reduced-motion visitors get one still frame.
 */
export default function HeroScene() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let dispose = () => {};
    let cancelled = false;

    const start = async () => {
      const THREE = await import('three');
      if (cancelled) return;
      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      } catch {
        return;
      }
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const light = window.innerWidth < 700 || (navigator.hardwareConcurrency ?? 8) <= 4;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, light ? 1.25 : 1.75));
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog(0xf0b394, 330, 1150);
      const camera = new THREE.PerspectiveCamera(52, 1, 1, 2000);
      camera.position.set(0, 96, 210);

      scene.add(new THREE.HemisphereLight(0xfff1e4, 0x16324a, 1.9));
      const sun = new THREE.DirectionalLight(0xffd2a6, 2.4);
      sun.position.set(-160, 220, 180);
      scene.add(sun);

      const flat = (color: number, extra: Record<string, unknown> = {}) => new THREE.MeshPhongMaterial({ color, flatShading: true, ...extra });
      const R = 600;

      // The turning coast: a wide drum whose rim is the horizon.
      const world = new THREE.Group();
      world.position.y = -R;
      scene.add(world);
      const seaGeo = new THREE.CylinderGeometry(R, R, 900, 64, 14);
      seaGeo.rotateX(Math.PI / 2);
      const seaPos = seaGeo.attributes.position;
      const wave = Array.from({ length: seaPos.count }, () => ({ a: Math.random() * Math.PI * 2, r: 2 + Math.random() * 7, s: 0.4 + Math.random() * 0.9 }));
      const base = Float32Array.from(seaPos.array);
      world.add(new THREE.Mesh(seaGeo, flat(0x1b6f7a, { shininess: 80 })));
      world.rotation.z = Math.PI / 2 - 0.22;

      // Place an object on the rim at angle a, depth z, standing upright.
      const place = (obj: InstanceType<typeof THREE.Object3D>, a: number, z: number, lift = 0) => {
        obj.position.set(Math.cos(a) * (R + lift), Math.sin(a) * (R + lift), z);
        obj.rotation.z = a - Math.PI / 2;
        world.add(obj);
      };
      const stone = flat(0xe9dcc6);
      const roof = flat(0x6f8f96);
      const land = flat(0xc9a36b);
      const green = flat(0x2f6b52);

      const mosque = () => {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(34, 16, 30), stone);
        body.position.y = 8;
        const dome = new THREE.Mesh(new THREE.SphereGeometry(15, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), roof);
        dome.position.y = 16;
        g.add(body, dome);
        for (const [x, z] of [[-22, -18], [22, -18], [-22, 18], [22, 18]]) {
          const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.9, 44, 6), stone);
          tower.position.set(x, 22, z);
          const tip = new THREE.Mesh(new THREE.ConeGeometry(2.4, 10, 6), roof);
          tip.position.set(x, 49, z);
          g.add(tower, tip);
        }
        return g;
      };
      const tower = () => {
        const g = new THREE.Group();
        const shaft = new THREE.Mesh(new THREE.CylinderGeometry(8, 9.5, 40, 8), stone);
        shaft.position.y = 20;
        const cap = new THREE.Mesh(new THREE.ConeGeometry(10, 16, 8), roof);
        cap.position.y = 48;
        g.add(shaft, cap);
        return g;
      };
      const chimney = (h: number) => {
        const g = new THREE.Group();
        const cone = new THREE.Mesh(new THREE.ConeGeometry(h * 0.32, h, 6), land);
        cone.position.y = h / 2;
        const hat = new THREE.Mesh(new THREE.ConeGeometry(h * 0.2, h * 0.24, 6), flat(0x8a6a43));
        hat.position.y = h + h * 0.06;
        g.add(cone, hat);
        return g;
      };
      const island = (w: number, color = land) => {
        const mesh = new THREE.Mesh(new THREE.DodecahedronGeometry(w, 0), color);
        mesh.scale.set(1.6, 0.34, 1);
        return mesh;
      };

      // Three places a turn apart: the old city, a tower quarter, the valleys.
      for (let i = 0; i < 9; i += 1) {
        const a = (i / 9) * Math.PI * 2;
        const kind = i % 3;
        const z = -70 - (i % 2) * 50;
        place(island(74, kind === 2 ? land : flat(0xb9b08d)), a, z, -8);
        if (kind === 0) place(mosque(), a, z, 14);
        if (kind === 1) place(tower(), a, z, 12);
        if (kind === 2) [-34, -8, 16, 40].forEach((dx, n) => place(chimney(20 + n * 5), a + dx / R, z + (n % 2) * 18, 10));
        for (let t = 0; t < 4; t += 1) {
          const tree = new THREE.Mesh(new THREE.ConeGeometry(3.2, 15, 5), green);
          tree.position.y = 7;
          const holder = new THREE.Group();
          holder.add(tree);
          place(holder, a + (t - 1.5) * 0.045, z + 30 + (t % 2) * 10, 11);
        }
      }

      // Balloons drift with the world, further back and higher.
      const colours = [0xd9644a, 0xf0b35a, 0x8fe3d4, 0xf3ead8, 0xc65a7a];
      const balloons: { mesh: InstanceType<typeof THREE.Group>; a: number; lift: number; z: number; phase: number }[] = [];
      for (let i = 0; i < 14; i += 1) {
        const g = new THREE.Group();
        const envelope = new THREE.Mesh(new THREE.SphereGeometry(9, 8, 6), flat(colours[i % colours.length]));
        envelope.scale.y = 1.2;
        const basket = new THREE.Mesh(new THREE.BoxGeometry(3, 3, 3), flat(0x5a3d22));
        basket.position.y = -14;
        g.add(envelope, basket);
        const s = 0.8 + Math.random() * 0.9;
        g.scale.setScalar(s);
        const item = { mesh: g, a: Math.random() * Math.PI * 2, lift: 70 + Math.random() * 120, z: -90 - Math.random() * 240, phase: Math.random() * 6 };
        balloons.push(item);
        world.add(g);
      }

      // Clouds.
      const cloudMat = flat(0xfff3ea, { emissive: 0x8a7f86, transparent: true, opacity: 0.92 });
      for (let i = 0; i < 16; i += 1) {
        const g = new THREE.Group();
        for (let n = 0; n < 4; n += 1) {
          const puff = new THREE.Mesh(new THREE.IcosahedronGeometry(8 + Math.random() * 8, 0), cloudMat);
          puff.position.set(n * 11, Math.random() * 6, Math.random() * 8);
          g.add(puff);
        }
        place(g, (i / 16) * Math.PI * 2 + Math.random() * 0.2, -260 + Math.random() * 200, 170 + Math.random() * 110);
      }

      // The plane.
      const plane = new THREE.Group();
      const white = flat(0xfbf7f0);
      const accent = flat(0x0f5c5c);
      const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 2.2, 44, 8), white);
      fuselage.rotation.z = -Math.PI / 2;
      const nose = new THREE.Mesh(new THREE.ConeGeometry(4.2, 9, 8), white);
      nose.rotation.z = -Math.PI / 2;
      nose.position.x = 26.5;
      const wing = new THREE.Mesh(new THREE.BoxGeometry(11, 1, 58), white);
      wing.position.set(2, -1, 0);
      const tail = new THREE.Mesh(new THREE.BoxGeometry(8, 11, 1), accent);
      tail.position.set(-19, 6, 0);
      const stabiliser = new THREE.Mesh(new THREE.BoxGeometry(6, 0.8, 20), accent);
      stabiliser.position.set(-19, 1.5, 0);
      const stripe = new THREE.Mesh(new THREE.CylinderGeometry(4.3, 3.6, 5, 8), flat(0x8fe3d4));
      stripe.rotation.z = -Math.PI / 2;
      stripe.position.x = 12;
      plane.add(fuselage, nose, wing, tail, stabiliser, stripe);
      plane.scale.setScalar(0.9);
      scene.add(plane);

      const pointer = { x: 0.15, y: 0.1 };
      const onMove = (event: PointerEvent) => {
        const box = el.getBoundingClientRect();
        pointer.x = ((event.clientX - box.left) / box.width) * 2 - 1;
        pointer.y = -(((event.clientY - box.top) / box.height) * 2 - 1);
      };
      const resize = () => {
        const { clientWidth: w, clientHeight: h } = el;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // On a narrow screen the scene sits lower so the headline stays clear.
        camera.position.y = w < 700 ? 150 : 96;
        camera.updateProjectionMatrix();
      };
      resize();

      let visible = true;
      let frame = 0;
      let last = performance.now();
      let time = 0;
      const render = (now: number) => {
        frame = 0;
        // Phones and small laptops draw every other frame.
        if (light && now - last < 30 && time > 0) { frame = requestAnimationFrame(render); return; }
        const dt = Math.min(0.05, (now - last) / 1000);
        last = now;
        time += dt;
        world.rotation.z += dt * 0.05;
        for (let i = 0; i < seaPos.count; i += 1) {
          const w = wave[i];
          seaPos.setXY(i, base[i * 3] + Math.cos(w.a + time * w.s) * w.r * 0.4, base[i * 3 + 1] + Math.sin(w.a + time * w.s) * w.r * 0.4);
        }
        seaPos.needsUpdate = true;
        for (const b of balloons) {
          const lift = b.lift + Math.sin(time * 0.5 + b.phase) * 8;
          b.mesh.position.set(Math.cos(b.a) * (R + lift), Math.sin(b.a) * (R + lift), b.z);
          b.mesh.rotation.z = b.a - Math.PI / 2;
        }
        const wide = el.clientWidth >= 700;
        const tx = wide ? 80 + pointer.x * 70 : 24;
        const ty = (wide ? 112 + pointer.y * 32 : 208) + Math.sin(time * 1.3) * 3;
        plane.scale.setScalar(wide ? 0.9 : 0.42);
        plane.position.x += (tx - plane.position.x) * 0.06;
        plane.position.y += (ty - plane.position.y) * 0.06;
        plane.rotation.z = (ty - plane.position.y) * 0.03;
        plane.rotation.x = (plane.position.x - tx) * 0.006;
        renderer.render(scene, camera);
        if (visible && !still) frame = requestAnimationFrame(render);
      };
      const kick = () => { if (!frame) { last = performance.now(); frame = requestAnimationFrame(render); } };
      const watcher = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting && !document.hidden;
        if (visible && !still) kick();
      });
      const onVisibility = () => { visible = !document.hidden; if (visible && !still) kick(); };
      watcher.observe(el);
      window.addEventListener('resize', resize);
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('visibilitychange', onVisibility);
      plane.position.set(60, 100, 0);
      kick();
      el.dataset.ready = 'true';

      dispose = () => {
        cancelAnimationFrame(frame);
        watcher.disconnect();
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onMove);
        document.removeEventListener('visibilitychange', onVisibility);
        scene.traverse((node) => {
          const mesh = node as InstanceType<typeof THREE.Mesh>;
          mesh.geometry?.dispose();
          const material = mesh.material as { dispose?: () => void } | undefined;
          material?.dispose?.();
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    };

    // Let the page finish loading and settle before any 3D work starts.
    let idle = 0;
    const begin = () => { idle = window.setTimeout(start, 600); };
    if (document.readyState === 'complete') begin();
    else window.addEventListener('load', begin, { once: true });
    return () => { cancelled = true; window.removeEventListener('load', begin); window.clearTimeout(idle); dispose(); };
  }, []);

  return <div ref={host} className={styles.scene} aria-hidden="true" />;
}
