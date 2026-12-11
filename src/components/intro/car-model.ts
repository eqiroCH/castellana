import * as THREE from "three";
import { carbonNormalTexture } from "./showroom-textures";

/**
 * Shared PBR automotive materials + procedural sports coupé fallback when the Porsche GLB
 * cannot be loaded within the network timeout.
 * Units ≈ metres; the car drives along +x, nose at +x, ground at y = 0, right flank at +z.
 */

export const CAR = {
  halfLength: 2.25,
  wheelRadius: 0.333,
  wheelX: 1.42,
  wheelZ: 0.82,
} as const;

const BODY_DEPTH = 1.72;
const ARCH_R = 0.46;
const SILL_Y = 0.3;

export type CarRig = {
  /** Root car node: translates along the roll-in path and holds final yaw. Grounded at y = 0. */
  group: THREE.Group;
  /** Sprung chassis node: pitches nose-down during brake-dive while wheels stay grounded. */
  body: THREE.Group;
  /** All 4 wheel steering knuckles (front pair steers around local Y; calipers attach here so they never spin). */
  wheels: THREE.Object3D[];
  /** Inner rotating wheel hubs (tyre + rim + rotor) spinning around local Z proportionally to travel distance. */
  wheelSpinners: THREE.Object3D[];
  /** Front axle wheel groups for left steering lock (+12°..+15°). */
  frontWheels: THREE.Object3D[];
  /** Physical wheel radius in metres for distance-proportional rotation. */
  wheelRadius: number;
  /** Porsche 4-Point LED DRLs & bumper LED strips (active at 20% idle, surge on flash). */
  drlMats: THREE.MeshStandardMaterial[];
  /** Central Bi-LED High-Beam projector cores (subtle at rest, blazing HDR during Lichthupe). */
  highBeamMats: THREE.MeshStandardMaterial[];
  /** Soft additive headlamp core glows inside the housing. */
  headGlows: THREE.Sprite[];
  /** Ultra-thin horizontal anamorphic lens-flare sprites active ONLY during the Doppel-Lichthupe. */
  flares: THREE.Sprite[];
  /** Headlamp projector centres in sprung body coordinates (for flares and SpotLights). */
  lamps: THREE.Vector3[];
  /** Body paint (the only material the paint picker changes). */
  paint?: THREE.MeshPhysicalMaterial;
  /** Rocker decal with light and dark wordmark, cross-faded by paint brightness. */
  decals?: { light: THREE.MeshStandardMaterial; dark: THREE.MeshStandardMaterial };
};

export type CarMaterials = {
  paint: THREE.MeshPhysicalMaterial;
  glass: THREE.MeshPhysicalMaterial;
  carbon: THREE.MeshPhysicalMaterial;
  interior: THREE.MeshStandardMaterial;
  tyre: THREE.MeshStandardMaterial;
  rim: THREE.MeshPhysicalMaterial;
};

/**
 * Bright white-cyclorama photo-studio PBR materials calibrated directly to the reference Porsche GT3 RS.
 */
export function createCarMaterials(rimMap?: THREE.Texture): CarMaterials {
  const carbonNormal = carbonNormalTexture();
  return {
    // Calibrated Porsche Basalt / Jet-Black Metallic: hood & lit door ~RGB(50–85), beltline crease ~RGB(20–26)
    paint: new THREE.MeshPhysicalMaterial({
      color: "#16181B",
      metalness: 0.48,
      roughness: 0.19,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.45,
      ior: 1.52,
    }),
    // Smoked front windshield: crisp overhead studio ceiling reflection (~RGB 135) fading into dark smoked cabin
    glass: new THREE.MeshPhysicalMaterial({
      color: "#13161B",
      metalness: 0.12,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.035,
      envMapIntensity: 1.6,
      ior: 1.58,
      transparent: true,
      opacity: 0.89,
    }),
    // Dark satin carbon-fibre aero trim & bumper intakes (~RGB 25–42, never light grey and never dead #000)
    carbon: new THREE.MeshPhysicalMaterial({
      color: "#15171A",
      metalness: 0.22,
      roughness: 0.44,
      clearcoat: 0.18,
      clearcoatRoughness: 0.28,
      envMapIntensity: 0.88,
      normalMap: carbonNormal,
      normalScale: new THREE.Vector2(0.14, 0.14),
    }),
    // Deep dark Alcantara cockpit tub so windshield never looks milky
    interior: new THREE.MeshStandardMaterial({
      color: "#0E1013",
      roughness: 0.76,
      metalness: 0.08,
      envMapIntensity: 0.32,
    }),
    // Rich dark Michelin rubber tyres (~RGB 24–36)
    tyre: new THREE.MeshStandardMaterial({
      color: "#17181B",
      roughness: 0.76,
      metalness: 0.05,
      envMapIntensity: 0.48,
    }),
    // Medium-dark Satin Titanium-Gunmetal GT3 RS rims (~RGB 90–125 on spokes, matching reference)
    rim: new THREE.MeshPhysicalMaterial({
      ...(rimMap ? { map: rimMap } : { color: "#4C5058" }),
      metalness: 0.82,
      roughness: 0.25,
      clearcoat: 0.22,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.48,
    }),
  };
}

function bodyShape(): THREE.Shape {
  const s = new THREE.Shape();
  const rx = -CAR.wheelX;
  const fx = CAR.wheelX;
  s.moveTo(-2.2, SILL_Y);
  s.lineTo(rx - ARCH_R, SILL_Y);
  s.lineTo(rx - ARCH_R, CAR.wheelRadius);
  s.absarc(rx, CAR.wheelRadius, ARCH_R, Math.PI, 0, true);
  s.lineTo(rx + ARCH_R, SILL_Y);
  s.lineTo(fx - ARCH_R, SILL_Y);
  s.lineTo(fx - ARCH_R, CAR.wheelRadius);
  s.absarc(fx, CAR.wheelRadius, ARCH_R, Math.PI, 0, true);
  s.lineTo(fx + ARCH_R, SILL_Y);
  s.lineTo(2.2, SILL_Y);
  s.quadraticCurveTo(2.27, 0.36, 2.25, 0.48);
  s.quadraticCurveTo(2.24, 0.6, 2.0, 0.66);
  s.quadraticCurveTo(1.4, 0.76, 0.92, 0.9);
  s.lineTo(-1.2, 0.93);
  s.quadraticCurveTo(-1.98, 0.92, -2.12, 0.72);
  s.quadraticCurveTo(-2.24, 0.6, -2.22, 0.48);
  s.quadraticCurveTo(-2.2, 0.36, -2.2, SILL_Y);
  return s;
}

function cabinShape(): THREE.Shape {
  const s = new THREE.Shape();
  s.moveTo(-1.5, 0.92);
  s.quadraticCurveTo(-1.26, 1.12, -0.92, 1.16);
  s.quadraticCurveTo(-0.3, 1.23, 0.3, 1.14);
  s.quadraticCurveTo(0.62, 1.06, 0.92, 0.92);
  s.lineTo(-1.5, 0.92);
  return s;
}

function extrude(shape: THREE.Shape, depth: number, bevel = 0.05): THREE.ExtrudeGeometry {
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 5,
    curveSegments: 28,
  });
  geo.translate(0, 0, -depth / 2);
  const position = geo.getAttribute("position");
  for (let i = 0; i < position.count; i++) {
    const x = position.getX(i);
    position.setZ(i, position.getZ(i) * (0.9 + (0.1 * (2.2 - x)) / 4.4));
  }
  geo.computeVertexNormals();
  return geo;
}

function tyreGeometry(): THREE.LatheGeometry {
  const profile = [
    [0.2, -0.15],
    [0.29, -0.15],
    [0.325, -0.12],
    [0.333, -0.06],
    [0.333, 0.06],
    [0.325, 0.12],
    [0.29, 0.15],
    [0.2, 0.15],
  ].map(([x, y]) => new THREE.Vector2(x, y));
  const geo = new THREE.LatheGeometry(profile, 40);
  geo.rotateX(Math.PI / 2);
  return geo;
}

export function rimTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas unavailable");
  const c = size / 2;
  const r = size / 2;

  const dish = g.createRadialGradient(c, c, r * 0.1, c, c, r);
  dish.addColorStop(0, "#2c3038");
  dish.addColorStop(0.55, "#15181e");
  dish.addColorStop(1, "#0b0d11");
  g.fillStyle = dish;
  g.beginPath();
  g.arc(c, c, r, 0, Math.PI * 2);
  g.fill();

  const polar = (radius: number, angle: number) => [c + Math.cos(angle) * radius, c + Math.sin(angle) * radius] as const;
  g.fillStyle = "#8a909a";
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI * 2) / 10;
    const points = [
      polar(r * 0.2, a - 0.06),
      polar(r * 0.9, a - 0.11),
      polar(r * 0.9, a + 0.11),
      polar(r * 0.2, a + 0.06),
    ];
    g.beginPath();
    g.moveTo(points[0][0], points[0][1]);
    for (const [x, y] of points.slice(1)) g.lineTo(x, y);
    g.closePath();
    g.fill();
  }

  g.strokeStyle = "#6e747e";
  g.lineWidth = size * 0.02;
  g.beginPath();
  g.arc(c, c, r * 0.95, 0, Math.PI * 2);
  g.stroke();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Soft round gradient for headlamp glows (`white`) and tire contact shadows (`black`). */
export function radialTexture(rgb: "white" | "black", peak = 1): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas unavailable");
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  const col = rgb === "white" ? "255,255,255" : "0,0,0";
  grad.addColorStop(0, `rgba(${col},${peak})`);
  grad.addColorStop(0.38, `rgba(${col},${peak * 0.52})`);
  grad.addColorStop(1, `rgba(${col},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Radial alpha ramp for seamless floor feathering into pure #080808. */
export function fadeTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas unavailable");
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, "#ffffff");
  grad.addColorStop(0.45, "#ffffff");
  grad.addColorStop(0.82, "#404040");
  grad.addColorStop(1, "#000000");
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

export function buildCar(glowMap: THREE.Texture, flareMap?: THREE.Texture): CarRig {
  const { paint, glass, carbon, tyre, rim } = createCarMaterials(rimTexture());
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  body.add(new THREE.Mesh(extrude(bodyShape(), BODY_DEPTH), paint));
  body.add(new THREE.Mesh(extrude(cabinShape(), 1.46, 0.04), glass));

  for (const z of [-1, 1]) {
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.07, 0.1), carbon);
    mirror.position.set(0.6, 0.94, z * 0.99);
    body.add(mirror);
  }

  const splitter = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 1.5), carbon);
  splitter.position.set(2.2, 0.27, 0);
  body.add(splitter);
  const wing = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.03, 1.6), carbon);
  wing.position.set(-2.0, 1.0, 0);
  body.add(wing);
  for (const z of [-0.55, 0.55]) {
    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 0.05), carbon);
    pylon.position.set(-2.0, 0.95, z);
    body.add(pylon);
  }

  const drlMat = new THREE.MeshStandardMaterial({
    color: 0xeaf2ff,
    emissive: 0xf5f9ff,
    emissiveIntensity: 1.35,
    roughness: 0.15,
  });
  const highBeamMat = new THREE.MeshStandardMaterial({
    color: 0x151a22,
    emissive: 0xf5f9ff,
    emissiveIntensity: 0.04,
    roughness: 0.12,
  });

  const tailMat = new THREE.MeshStandardMaterial({
    color: 0x2a0205,
    emissive: 0xd9231e,
    emissiveIntensity: 0.65,
    roughness: 0.2,
  });
  const tailLight = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.05, 1.46), tailMat);
  tailLight.position.set(-2.2, 0.72, 0);
  body.add(tailLight);

  const headGlows: THREE.Sprite[] = [];
  const flares: THREE.Sprite[] = [];
  const lamps: THREE.Vector3[] = [];
  const dotGeo = new THREE.BoxGeometry(0.024, 0.011, 0.022);
  const projGeo = new THREE.SphereGeometry(0.028, 16, 12);

  for (const side of [-1, 1]) {
    const center = new THREE.Vector3(2.18, 0.62, side * 0.62);
    lamps.push(center);

    const proj = new THREE.Mesh(projGeo, highBeamMat);
    proj.position.copy(center);
    body.add(proj);

    for (const [dy, dz] of [
      [0.024, -0.036],
      [0.024, 0.036],
      [-0.024, -0.036],
      [-0.024, 0.036],
    ]) {
      const dot = new THREE.Mesh(dotGeo, drlMat);
      dot.position.set(center.x + 0.015, center.y + dy, center.z + dz);
      body.add(dot);
    }

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowMap,
        color: 0xf5f9ff,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    glow.position.set(center.x + 0.06, center.y, center.z);
    glow.scale.set(0.28, 0.28, 1);
    body.add(glow);
    headGlows.push(glow);

    if (flareMap) {
      const flare = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: flareMap,
          color: 0xf5f9ff,
          transparent: true,
          opacity: 0,
          depthWrite: false,
          depthTest: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      flare.position.set(center.x + 0.07, center.y, center.z);
      flare.scale.set(1.2, 0.07, 1);
      flare.renderOrder = 10;
      body.add(flare);
      flares.push(flare);
    }
  }

  const tyreGeo = tyreGeometry();
  const faceGeo = new THREE.CircleGeometry(0.21, 48);
  const caliperMat = new THREE.MeshPhysicalMaterial({
    color: "#D9231E",
    emissive: "#D9231E",
    emissiveIntensity: 0.12,
    metalness: 0.25,
    roughness: 0.2,
    clearcoat: 0.9,
  });
  const caliperGeo = new THREE.BoxGeometry(0.09, 0.14, 0.06);
  const wheels: THREE.Object3D[] = [];
  const wheelSpinners: THREE.Object3D[] = [];

  for (const x of [-CAR.wheelX, CAR.wheelX]) {
    for (const z of [-CAR.wheelZ, CAR.wheelZ]) {
      const wheel = new THREE.Group();
      wheel.position.set(x, CAR.wheelRadius, z);
      wheel.rotation.order = "YXZ";
      const spinner = new THREE.Group();
      spinner.add(new THREE.Mesh(tyreGeo, tyre));
      const outer = new THREE.Mesh(faceGeo, rim);
      outer.position.z = 0.15;
      const inner = new THREE.Mesh(faceGeo, rim);
      inner.position.z = -0.15;
      inner.rotation.y = Math.PI;
      spinner.add(outer, inner);
      const cal = new THREE.Mesh(caliperGeo, caliperMat);
      cal.position.set(x > 0 ? -0.11 : 0.11, 0.04, z > 0 ? 0.09 : -0.09);
      wheel.add(spinner, cal);
      group.add(wheel);
      wheels.push(wheel);
      wheelSpinners.push(spinner);
    }
  }

  return {
    group,
    body,
    wheels,
    wheelSpinners,
    frontWheels: wheels.filter((wheel) => wheel.position.x > 0),
    wheelRadius: CAR.wheelRadius,
    drlMats: [drlMat],
    highBeamMats: [highBeamMat],
    headGlows,
    flares,
    lamps,
    paint,
  };
}
