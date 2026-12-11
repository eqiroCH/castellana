import * as THREE from "three";
import { buildCar, radialTexture, type CarRig } from "./car-model";
import { loadPorscheRig } from "./porsche-model";
import { carShadowTexture, galleryShadowTexture, softboxTexture } from "./showroom-textures";
import { paintById, type PaintId } from "./paints";

/**
 * Bright Cyclorama Photo-Studio Three.js Stage for CASTELLANA.CH (Porsche 911 GT3 RS).
 *
 * - Large diffused overhead silk scrim + cyclorama studio softboxes + warm floor bounce
 *   so Basalt/Jet Black Metallic bodywork, smoked glass, titanium-gunmetal rims, and headlights
 *   read with realistic studio photography highlights and rich midtones (never crushed black).
 * - Calm 1.45s showroom roll-in, then freezes completely (0 rAF frames while idle or scrolling)
 *   for 120fps zero-lag page scrolling.
 */

/** How the car is framed inside its stage box (the box never overlaps text). */
export type Framing = "split" | "stage" | "mobile";

export type CarSceneOptions = {
  /** Drive in once (decided by the head gate). Otherwise the car is rendered at rest. */
  play: boolean;
  framing: Framing;
  paint: PaintId;
  /** Car is drawn (first frame). The poster can go. */
  onReady?: () => void;
  /** Intro budget exceeded or model failed: show the poster, no drive-in. */
  onSkipIntro?: () => void;
  /** Poster rendering (scripts/render-car-posters.mjs): 2× pixel ratio, exposes `canvas.__snapshot()`. */
  poster?: boolean;
};

export type CarScene = {
  dispose: () => void;
  setPaint: (id: PaintId) => void;
  setFraming: (framing: Framing) => void;
};

/**
 * The drive-in itself takes SCENE_END (1.65 s). If the model is not ready within this loading budget,
 * the drive-in is skipped and the car simply appears at rest, so the whole intro stays around 2.5 s.
 */
const LOAD_BUDGET_MS = 1000;
const PAINT_TWEEN_MS = 400;

const DESKTOP_FOV = 27;
const MOBILE_FOV = 32;
const SIDE_AZIMUTH = Math.PI / 2;

const HEADING = -0.92;
const ROLL_DURATION = 1.45;
const SCENE_END = 1.65;

const BRAKE = { from: 1.12, peak: 1.38 };
const DIVE_RAD = 0.016;
const STEER = { from: 0.95, to: 1.45, angle: 0.22 };

const LOAD_TIMEOUT_MS = 6500;
const HEADING_DIR = new THREE.Vector3(Math.cos(HEADING), 0, -Math.sin(HEADING));

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const progress = (t: number, from: number, to: number) => clamp01((t - from) / (to - from));
const power3Out = (t: number) => 1 - (1 - t) ** 3;
const outQuart = (t: number) => 1 - (1 - t) ** 4;
const smooth = (t: number) => t * t * (3 - 2 * t);

function brakeDive(t: number): number {
  if (t < BRAKE.from) return 0;
  if (t < BRAKE.peak) return -DIVE_RAD * smooth(progress(t, BRAKE.from, BRAKE.peak));
  const d = t - BRAKE.peak;
  return -DIVE_RAD * Math.exp(-d * 6.5) * Math.cos(d * 8.5);
}

function createStudioEnvironment(softbox: THREE.Texture): THREE.Scene {
  const env = new THREE.Scene();
  // Balanced dark-charcoal studio room base so midtones sit right at RGB ~48–55 (never 0, never washed-out 85)
  env.background = new THREE.Color().setRGB(0.022, 0.023, 0.026, THREE.LinearSRGBColorSpace);

  const addPanel = (
    w: number,
    h: number,
    intensity: number,
    hex: number,
    pos: [number, number, number],
    target: [number, number, number] = [0, 0.65, 0],
    roll = 0,
    useMap = true,
  ) => {
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(hex).multiplyScalar(intensity),
      ...(useMap ? { map: softbox } : {}),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(...pos);
    mesh.lookAt(...target);
    if (roll !== 0) mesh.rotateZ(roll);
    env.add(mesh);
  };

  // 1a) Overhead studio silk ceiling sculpting the left-to-right windshield reflection (~RGB 140) & roofline
  addPanel(18.0, 10.5, 2.45, 0xfcfbf7, [-0.8, 5.8, 1.2], [0.1, 0.68, 0.0], 0.08);

  // 1b) Forward-overhead hood & roof softbox placed along the camera->hood specular bounce vector (+X, +Y, -Z)
  //     so the entire front hood, hood character creases, and roof crown glow smoothly (~RGB 55–95) like the reference!
  addPanel(16.0, 8.5, 2.35, 0xfdfcf8, [2.6, 5.7, -1.6], [0.9, 0.65, 0.0], 0.14);

  // 2) Front-right studio softbox sculpting hood creases, nose bumper & front fender crown
  addPanel(14.5, 5.2, 2.0, 0xffffff, [6.2, 4.0, 4.8], [0.4, 0.62, 0.0], 0.1);

  // 3) Camera-side shoulder softbox sculpting upper door shoulder & Satin Titanium-Gunmetal spokes
  addPanel(16.0, 3.0, 1.4, 0xf8f9fc, [0.4, 2.9, 7.6], [-0.1, 0.72, 0.0], -0.05);

  // 4) Dark negative-fill horizon card at upper-mid door beltline (~RGB 21 contrast band)
  const negFillMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color().setRGB(0.007, 0.008, 0.009, THREE.LinearSRGBColorSpace),
    side: THREE.DoubleSide,
  });
  const negFill = new THREE.Mesh(new THREE.PlaneGeometry(15.0, 1.35), negFillMat);
  negFill.position.set(-0.4, 1.15, 6.8);
  negFill.lookAt(-0.2, 0.65, 0);
  env.add(negFill);

  // 5) Rear-quarter studio softbox sculpting the wide GT3 RS rear fender & wing
  addPanel(13.0, 4.6, 1.85, 0xffffff, [-5.6, 4.3, 2.8], [-0.7, 0.75, 0.0], 0.12);

  // 6) Warm cream cyclorama studio floor (#EAE4D8) lifting the lower door behind CASTELLANA to ~RGB 48–54
  const floorMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color(0xe2e5e7).multiplyScalar(0.52),
    side: THREE.DoubleSide,
  });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(28, 28), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.95;
  env.add(floor);

  return env;
}

type Layout = {
  mobile: boolean;
  fov: number;
  rollDist: number;
  distFinal: number;
  distStart: number;
  shiftY: number;
  lookY: number;
};

/** Projected half extents of the car in its 3/4 pose (metres, at the look-at plane). */
const CAR_HALF_SPAN = 2.18;
const CAR_HALF_HEIGHT = 0.98;

function computeLayout(w: number, h: number, framing: Framing): Layout {
  const aspect = w / h;
  const mobile = framing === "mobile";
  const fov = mobile ? MOBILE_FOV : DESKTOP_FOV;
  const tanHalf = Math.tan(THREE.MathUtils.degToRad(fov) / 2);

  // Fit the car into the box by width and by height, whichever is tighter.
  const widthShare = framing === "stage" ? 0.86 : framing === "split" ? 0.92 : 0.9;
  const heightShare = framing === "stage" ? 0.82 : 0.86;
  const byWidth = CAR_HALF_SPAN / widthShare / (tanHalf * aspect);
  const byHeight = CAR_HALF_HEIGHT / heightShare / tanHalf;
  const distFinal = Math.max(byWidth, byHeight);

  return {
    mobile,
    fov,
    rollDist: mobile ? 2.4 : 3.4,
    distFinal,
    distStart: distFinal * 1.05,
    shiftY: h * (framing === "stage" ? 0.02 : 0.03),
    lookY: 0.5,
  };
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  let timer = 0;
  const timeout = new Promise<never>((_, reject) => {
    timer = window.setTimeout(() => reject(new Error("timeout")), ms);
  });
  return Promise.race([promise, timeout]).finally(() => window.clearTimeout(timer));
}

async function loadRig(glowMap: THREE.Texture): Promise<CarRig> {
  try {
    return await withTimeout(loadPorscheRig(glowMap), LOAD_TIMEOUT_MS);
  } catch {
    return buildCar(glowMap);
  }
}

export function mountCarScene(canvas: HTMLCanvasElement, container: HTMLElement, opts: CarSceneOptions): CarScene {
  let playIntro = opts.play;
  let framing = opts.framing;
  const mountedAt = performance.now();

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();

  const softboxMap = softboxTexture();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(createStudioEnvironment(softboxMap), 0.038);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 1.02;

  const camera = new THREE.PerspectiveCamera(DESKTOP_FOV, 1, 0.1, 120);

  // Balanced cyclorama studio lights hitting reference RGB targets (hood/door ~51, bumper grille ~25)
  scene.add(new THREE.HemisphereLight(0xf6f8fa, 0xe2e5e7, 0.46));

  const keyLight = new THREE.DirectionalLight(0xfffdf9, 1.95);
  keyLight.position.set(4.6, 7.6, 5.2);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xf6f8fc, 0.95);
  fillLight.position.set(-3.0, 3.2, 7.2);
  scene.add(fillLight);

  const noseLight = new THREE.DirectionalLight(0xfcfaf4, 0.65);
  noseLight.position.set(6.6, 2.1, 2.4);
  scene.add(noseLight);

  const rimLight = new THREE.DirectionalLight(0xfffaf2, 1.25);
  rimLight.position.set(-4.8, 4.6, -4.6);
  scene.add(rimLight);

  const glowMap = radialTexture("white");
  const tyreShadowMap = radialTexture("black", 0.98);
  const bodyShadowMap = carShadowTexture();
  const galleryShadowMap = galleryShadowTexture();

  let rig: CarRig | null = null;
  let layout = computeLayout(1600, 900, framing);
  let t = playIntro ? 0 : SCENE_END;
  let clockStart: number | null = null;
  let manualTime: number | null = null;
  let visible = true;
  let raf = 0;
  let disposed = false;
  let readySent = false;

  // Paint tween state (linear colour space)
  const paintFrom = { color: new THREE.Color(), metalness: 0, roughness: 0, decal: 0 };
  const paintTo = { color: new THREE.Color(), metalness: 0, roughness: 0, decal: 0 };
  let paintStart: number | null = null;
  let currentPaint = opts.paint;

  const applyPaintInstant = (id: PaintId) => {
    const p = paintById(id);
    const paint = rig?.paint;
    if (paint) {
      paint.color.set(p.color);
      paint.metalness = p.metalness;
      paint.roughness = p.roughness;
    }
    if (rig?.decals) {
      rig.decals.light.opacity = p.decal === "light" ? 1 : 0;
      rig.decals.dark.opacity = p.decal === "dark" ? 1 : 0;
    }
  };

  const stepPaint = (now: number): boolean => {
    if (paintStart === null || !rig?.paint) return false;
    const k = smooth(clamp01((now - paintStart) / PAINT_TWEEN_MS));
    rig.paint.color.copy(paintFrom.color).lerp(paintTo.color, k);
    rig.paint.metalness = lerp(paintFrom.metalness, paintTo.metalness, k);
    rig.paint.roughness = lerp(paintFrom.roughness, paintTo.roughness, k);
    if (rig.decals) {
      const d = lerp(paintFrom.decal, paintTo.decal, k);
      rig.decals.dark.opacity = d;
      rig.decals.light.opacity = 1 - d;
    }
    if (k >= 1) paintStart = null;
    return paintStart !== null;
  };

  const pose = (now: number) => {
    const car = rig;
    if (!car) return;

    const e = power3Out(progress(now, 0, ROLL_DURATION));
    const startOffset = HEADING_DIR.clone().multiplyScalar(-layout.rollDist);
    car.group.position.copy(startOffset).multiplyScalar(1 - e);
    car.group.rotation.set(0, HEADING, 0);

    const dive = brakeDive(now);
    car.body.rotation.set(0, 0, dive);
    car.body.position.y = dive * 0.14;

    const spin = -(layout.rollDist * e) / car.wheelRadius + 0.18;
    const steer = STEER.angle * smooth(progress(now, STEER.from, STEER.to));
    for (const wheel of car.wheels) {
      wheel.rotation.set(0, car.frontWheels.includes(wheel) ? steer : 0, 0);
    }
    for (const spinner of car.wheelSpinners) {
      spinner.rotation.set(0, 0, spin);
    }

    const drlBase = lerp(1.35, 1.75, e);
    for (const mat of car.drlMats) mat.emissiveIntensity = drlBase;
    for (const mat of car.highBeamMats) mat.emissiveIntensity = 0.32;

    scene.environmentIntensity = lerp(0.85, 1.02, e);
    keyLight.intensity = lerp(1.5, 1.95, e);

    const dist = lerp(layout.distStart, layout.distFinal, e);
    const camHeight = lerp(layout.mobile ? 1.3 : 1.36, layout.mobile ? 1.34 : 1.44, e);
    const trackFactor = layout.mobile ? 0.82 : 0.25;
    const targetX = car.group.position.x * trackFactor * (1 - e);
    const targetZ = layout.mobile ? car.group.position.z * 0.5 * (1 - e) : 0;

    camera.position.set(
      targetX + dist * Math.cos(SIDE_AZIMUTH),
      camHeight,
      targetZ + dist * Math.sin(SIDE_AZIMUTH),
    );
    camera.lookAt(targetX, layout.lookY, targetZ);

    canvas.style.opacity = String(playIntro ? outQuart(progress(now, 0, 0.36)) : 1);
  };

  const draw = () => {
    pose(t);
    renderer.render(scene, camera);
  };

  const frame = (now: number) => {
    raf = 0;
    if (disposed) return;
    if (!rig) {
      schedule();
      return;
    }

    if (manualTime !== null) {
      t = manualTime;
    } else if (playIntro) {
      if (clockStart === null) clockStart = now;
      t = (now - clockStart) / 1000;
    } else {
      t = SCENE_END;
    }

    const tweening = stepPaint(now);
    draw();
    if (!readySent) {
      readySent = true;
      opts.onReady?.();
    }
    // Stop rendering completely once settled so page scrolling has zero WebGL GPU contention
    if ((manualTime === null && playIntro && t < SCENE_END) || tweening) {
      schedule(true);
    }
  };

  const schedule = (force = false) => {
    if (raf || disposed || !visible || document.hidden || manualTime !== null) return;
    const introRunning = playIntro && (clockStart === null || t < SCENE_END);
    if (!force && !introRunning && paintStart === null) return;
    raf = requestAnimationFrame(frame);
  };

  const resize = () => {
    const w = Math.max(1, Math.round(container.clientWidth));
    const h = Math.max(1, Math.round(container.clientHeight));
    layout = computeLayout(w, h, framing);
    const pixelRatio = opts.poster ? 2 : Math.min(window.devicePixelRatio || 1, 1.75);

    renderer.setPixelRatio(pixelRatio);
    renderer.setSize(w, h, false);

    camera.fov = layout.fov;
    camera.aspect = w / h;
    camera.setViewOffset(w, h, 0, layout.shiftY, w, h);
    camera.updateProjectionMatrix();

    if (rig) draw();
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) schedule();
  });
  intersection.observe(container);

  const onVisibility = () => schedule();
  document.addEventListener("visibilitychange", onVisibility);

  const attachShowroomShadows = (car: CarRig) => {
    // Stage 2: Softer secondary gallery shadow (#141210) offset slightly bottom-left matching top-right #FAF7F0 light
    const galleryOffset = new THREE.Vector3(-0.22, 0, 0.24).applyAxisAngle(new THREE.Vector3(0, 1, 0), -HEADING);
    const galleryShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(5.45, 2.65),
      new THREE.MeshBasicMaterial({
        map: galleryShadowMap,
        transparent: true,
        opacity: 0.54,
        depthWrite: false,
      }),
    );
    galleryShadow.rotation.x = -Math.PI / 2;
    galleryShadow.position.set(galleryOffset.x - 0.03, 0.002, galleryOffset.z);
    galleryShadow.renderOrder = 1;
    car.group.add(galleryShadow);

    // Stage 1a: Tight dark ContactShadow (#141210, opacity=0.72, blur=1.5, far=1.8 equivalent) under chassis floorpan
    const coreShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.14, 1.78),
      new THREE.MeshBasicMaterial({
        map: bodyShadowMap,
        transparent: true,
        opacity: 0.74,
        depthWrite: false,
      }),
    );
    coreShadow.rotation.x = -Math.PI / 2;
    coreShadow.position.set(-0.02, 0.003, 0);
    coreShadow.renderOrder = 2;
    car.group.add(coreShadow);

    // Stage 1b: Firm dark tyre contact patches (#141210) directly beneath all 4 tyre footprints
    for (const wheel of car.wheels) {
      const patch = new THREE.Mesh(
        new THREE.PlaneGeometry(0.8, 0.45),
        new THREE.MeshBasicMaterial({
          map: tyreShadowMap,
          color: 0x141210,
          transparent: true,
          opacity: 0.96,
          depthWrite: false,
        }),
      );
      patch.rotation.x = -Math.PI / 2;
      patch.position.set(wheel.position.x, 0.004, wheel.position.z);
      patch.renderOrder = 3;
      car.group.add(patch);
    }
  };

  if (opts.poster) {
    (canvas as HTMLCanvasElement & { __snapshot?: () => string | null }).__snapshot = () => {
      if (!rig) return null;
      draw();
      return canvas.toDataURL("image/png");
    };
  }

  (canvas as HTMLCanvasElement & { __seek?: (sec: number | null) => void }).__seek = (sec: number | null) => {
    manualTime = sec;
    if (sec !== null) {
      t = sec;
      draw();
    } else {
      schedule();
    }
  };

  const budget = playIntro
    ? window.setTimeout(() => {
        if (rig || disposed) return;
        playIntro = false;
        t = SCENE_END;
        opts.onSkipIntro?.();
      }, LOAD_BUDGET_MS)
    : 0;

  loadRig(glowMap)
    .then((loaded) => {
      if (disposed) return;
      window.clearTimeout(budget);
      if (playIntro && performance.now() - mountedAt > LOAD_BUDGET_MS) {
        playIntro = false;
        t = SCENE_END;
        opts.onSkipIntro?.();
      }
      rig = loaded;
      loaded.group.rotation.order = "YXZ";
      scene.add(loaded.group);
      attachShowroomShadows(loaded);
      applyPaintInstant(currentPaint);
      resize();
      if (!playIntro) t = SCENE_END;
      schedule(true);
    })
    .catch(() => {
      if (!disposed) opts.onSkipIntro?.();
    });

  resize();

  return {
    setPaint: (id: PaintId) => {
      if (id === currentPaint) return;
      currentPaint = id;
      const paint = rig?.paint;
      if (!paint) return;
      const p = paintById(id);
      paintFrom.color.copy(paint.color);
      paintFrom.metalness = paint.metalness;
      paintFrom.roughness = paint.roughness;
      paintFrom.decal = rig?.decals?.dark.opacity ?? 0;
      paintTo.color.set(p.color);
      paintTo.metalness = p.metalness;
      paintTo.roughness = p.roughness;
      paintTo.decal = p.decal === "dark" ? 1 : 0;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        applyPaintInstant(id);
        paintStart = null;
        if (rig) draw();
        return;
      }
      paintStart = performance.now();
      schedule(true);
    },
    setFraming: (next: Framing) => {
      if (next === framing) return;
      framing = next;
      resize();
    },
    dispose: () => {
      disposed = true;
      window.clearTimeout(budget);
      delete (canvas as HTMLCanvasElement & { __seek?: (sec: number | null) => void }).__seek;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        mesh.geometry?.dispose();
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        for (const m of Array.isArray(material) ? material : material ? [material] : []) {
          const std = m as THREE.MeshStandardMaterial;
          std.map?.dispose();
          std.emissiveMap?.dispose();
          std.alphaMap?.dispose();
          std.normalMap?.dispose();
          m.dispose();
        }
      });
      softboxMap.dispose();
      glowMap.dispose();
      tyreShadowMap.dispose();
      bodyShadowMap.dispose();
      galleryShadowMap.dispose();
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
