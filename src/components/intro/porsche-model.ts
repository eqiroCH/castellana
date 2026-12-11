import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";
import { DecalGeometry } from "three/examples/jsm/geometries/DecalGeometry.js";
import { CAR, createCarMaterials, type CarRig } from "./car-model";
import { logoTexture, showroomPlateTexture } from "./showroom-textures";

/**
 * Porsche 911 GT3 RS (991) showroom rig.
 * Source: Sketchfab by hokiikawaii (CC BY 4.0, documented in CREDITS.md).
 *
 * Geometry pipeline:
 * 1. Normalises orientation (+x = nose, +y = up, +z = right flank) and grounds tyres on y = 0.
 * 2. Separates unsprung 4-wheel assemblies (with red brake calipers & rotors) from the sprung body
 *    so chassis brake-dive pitches realistically without lifting tyres off the floor.
 * 3. Rebuilds headlamp internals with crystal-clear outer lenses, dark gunmetal housings, central
 *    Bi-LED high-beam projectors, and signature Porsche 4-Point LED daytime running lights (#F4F8FF).
 * 4. Applies OEM-style CASTELLANA rocker-panel decals and a flush-fit Swiss front showroom plate.
 */

export const PORSCHE_URL = "/models/porsche-911-gt3-rs.glb";
const TARGET_LENGTH = CAR.halfLength * 2;

const WHEEL_PARTS = ["Tyre1Mtl", "Rim1Mtl", "Rotor1Mtl", "Caliper1Mtl"] as const;
type WheelPart = (typeof WHEEL_PARTS)[number];

/** Full-door decal projection box spanning wheel-arch to wheel-arch across the entire door panel. */
const ROCKER_DECAL = { x: 0.01, y: 0.305, z: 0.85, width: 1.66, height: 0.21, depth: 0.38 };

const isWheelPart = (name: string): name is WheelPart => (WHEEL_PARTS as readonly string[]).includes(name);

type TriBucket = (x: number, y: number, z: number) => number;

/** Meshopt quantises attributes to normalised ints; bake them back to float32 before applying matrices. */
function toFloatGeometry(source: THREE.BufferGeometry): THREE.BufferGeometry {
  const out = source.clone();
  for (const name of Object.keys(out.attributes)) {
    const attr = out.getAttribute(name);
    if (attr.array instanceof Float32Array && !attr.normalized) continue;
    const data = new Float32Array(attr.count * attr.itemSize);
    for (let i = 0; i < attr.count; i++) {
      for (let k = 0; k < attr.itemSize; k++) data[i * attr.itemSize + k] = attr.getComponent(i, k);
    }
    out.setAttribute(name, new THREE.BufferAttribute(data, attr.itemSize));
  }
  return out;
}

function boundsOf(geometry: THREE.BufferGeometry): THREE.Box3 {
  geometry.computeBoundingBox();
  return geometry.boundingBox ?? new THREE.Box3();
}

/** Partitions triangles of a geometry into buckets by triangle centroid (x, y, z). */
function partition(geometry: THREE.BufferGeometry, bucketOf: TriBucket, buckets: number): (THREE.BufferGeometry | null)[] {
  const position = geometry.getAttribute("position");
  const normal = geometry.getAttribute("normal");
  const uv = geometry.getAttribute("uv");
  const index = geometry.getIndex();
  const corner = (triangle: number, k: number) => (index ? index.getX(triangle * 3 + k) : triangle * 3 + k);
  const triangles = (index ? index.count : position.count) / 3;

  const lists: number[][] = Array.from({ length: buckets }, () => []);
  for (let t = 0; t < triangles; t++) {
    let x = 0;
    let y = 0;
    let z = 0;
    for (let k = 0; k < 3; k++) {
      const v = corner(t, k);
      x += position.getX(v);
      y += position.getY(v);
      z += position.getZ(v);
    }
    lists[bucketOf(x / 3, y / 3, z / 3)].push(t);
  }

  return lists.map((list) => {
    if (list.length === 0) return null;
    const vertices = list.length * 3;
    const p = new Float32Array(vertices * 3);
    const n = normal ? new Float32Array(vertices * 3) : null;
    const u = uv ? new Float32Array(vertices * 2) : null;
    let o = 0;
    for (const t of list) {
      for (let k = 0; k < 3; k++, o++) {
        const v = corner(t, k);
        p[o * 3] = position.getX(v);
        p[o * 3 + 1] = position.getY(v);
        p[o * 3 + 2] = position.getZ(v);
        if (n && normal) {
          n[o * 3] = normal.getX(v);
          n[o * 3 + 1] = normal.getY(v);
          n[o * 3 + 2] = normal.getZ(v);
        }
        if (u && uv) {
          u[o * 2] = uv.getX(v);
          u[o * 2 + 1] = uv.getY(v);
        }
      }
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute("position", new THREE.BufferAttribute(p, 3));
    if (n) out.setAttribute("normal", new THREE.BufferAttribute(n, 3));
    if (u) out.setAttribute("uv", new THREE.BufferAttribute(u, 2));
    if (!n) out.computeVertexNormals();
    return out;
  });
}

/** Projects normalised [0..1] planar UVs across (z, y) onto an existing plate geometry. */
function projectPlateUVs(geometry: THREE.BufferGeometry, flipZ: boolean): THREE.BufferGeometry {
  const box = boundsOf(geometry);
  const pos = geometry.getAttribute("position");
  const uvs = new Float32Array(pos.count * 2);
  const dz = Math.max(0.001, box.max.z - box.min.z);
  const dy = Math.max(0.001, box.max.y - box.min.y);
  for (let i = 0; i < pos.count; i++) {
    const rawU = (pos.getZ(i) - box.min.z) / dz;
    uvs[i * 2] = flipZ ? 1 - rawU : rawU;
    uvs[i * 2 + 1] = (pos.getY(i) - box.min.y) / dy;
  }
  geometry.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
  return geometry;
}

/** Builds a slightly curved OEM Swiss front showroom plate + matte-black plinth hugging the GT3 RS nose. */
function buildFrontShowroomPlate(plateMat: THREE.Material, plinthMat: THREE.Material): THREE.Group {
  const holder = new THREE.Group();
  const width = 0.352;
  const height = 0.072;
  const curveDepth = 0.013; // Matches front bumper curvature across ±0.176m

  // Matte-black plinth backing
  const plinthGeo = new THREE.BoxGeometry(0.012, height + 0.008, width + 0.01, 1, 1, 16);
  const pPos = plinthGeo.getAttribute("position");
  for (let i = 0; i < pPos.count; i++) {
    const nz = pPos.getZ(i) / (width / 2);
    pPos.setX(i, pPos.getX(i) - curveDepth * nz * nz);
  }
  plinthGeo.computeVertexNormals();
  holder.add(new THREE.Mesh(plinthGeo, plinthMat));

  // Plate face facing +X (outer normal +X; right side of car is +Z, left side is -Z)
  const faceGeo = new THREE.PlaneGeometry(width, height, 16, 1);
  // Default PlaneGeometry is in XY facing +Z; rotate -90° around Y? Wait:
  // Rotate +90° around Y maps local +X -> -Z and local -X -> +Z, facing +X!
  // Let's check: from camera at (+X, +Z) looking at front nose (+X):
  // Left side of plate as viewer reads it is +Z (passenger side), right side of plate is -Z (driver side)!
  // With rotation.y = Math.PI / 2: local x = -width/2 (u=0, left of texture!) maps to z = +width/2 (+Z, viewer's left!),
  // and local x = +width/2 (u=1, right of texture!) maps to z = -width/2 (-Z, viewer's right!), normal = (+1, 0, 0)!
  faceGeo.rotateY(Math.PI / 2);
  const fPos = faceGeo.getAttribute("position");
  for (let i = 0; i < fPos.count; i++) {
    const nz = fPos.getZ(i) / (width / 2);
    fPos.setX(i, fPos.getX(i) + 0.007 - curveDepth * nz * nz);
  }
  faceGeo.computeVertexNormals();
  holder.add(new THREE.Mesh(faceGeo, plateMat));

  holder.position.set(2.208, 0.374, 0);
  holder.rotation.z = -0.04; // Subtle 2.3° upward tilt matching the bumper face
  return holder;
}

export async function loadPorscheRig(glowMap: THREE.Texture, flareMap?: THREE.Texture): Promise<CarRig> {
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(PORSCHE_URL);
  const source = gltf.scene;

  // 1) Orient (+x = nose, +y = up, +z = right flank), scale to 4.50 m length, ground tyres at y = 0.
  const root = new THREE.Group();
  root.add(source);
  source.updateMatrixWorld(true);
  const length = new THREE.Box3().setFromObject(source).getSize(new THREE.Vector3()).z;
  root.rotation.y = Math.PI / 2;
  root.scale.setScalar(TARGET_LENGTH / length);
  root.updateMatrixWorld(true);
  const bounds = new THREE.Box3().setFromObject(root);
  const centre = bounds.getCenter(new THREE.Vector3());
  root.position.set(-centre.x, -bounds.min.y, -centre.z);
  root.updateMatrixWorld(true);

  // 2) Bake meshes into normalised car space.
  const parts = new Map<string, THREE.BufferGeometry>();
  root.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const material = Array.isArray(node.material) ? node.material[0] : node.material;
    parts.set(material.name, toFloatGeometry(node.geometry).applyMatrix4(node.matrixWorld));
    node.geometry.dispose();
  });
  const need = (name: string): THREE.BufferGeometry => {
    const geometry = parts.get(name);
    if (!geometry) throw new Error(`Porsche model: missing part ${name}`);
    return geometry;
  };

  const extent = new THREE.Box3();
  for (const geometry of parts.values()) extent.union(boundsOf(geometry));
  const cx = (extent.min.x + extent.max.x) / 2;
  const cz = (extent.min.z + extent.max.z) / 2;

  const wheelOf: TriBucket = (x, _y, z) => (x > cx ? 1 : 0) + (z > cz ? 2 : 0);

  // 3) Studio PBR materials calibrated to the reference image.
  const m = createCarMaterials();
  const wheelMaterial: Record<WheelPart, THREE.Material> = {
    Tyre1Mtl: m.tyre,
    Rim1Mtl: m.rim,
    // Dark carbon-ceramic rotor disc so spoke gaps have rich dark depth behind the gunmetal spokes & red calipers
    Rotor1Mtl: new THREE.MeshStandardMaterial({ color: 0x22252b, metalness: 0.72, roughness: 0.36, envMapIntensity: 0.8 }),
    Caliper1Mtl: new THREE.MeshPhysicalMaterial({
      color: "#C41814",
      emissive: "#D9231E",
      emissiveIntensity: 0.07,
      metalness: 0.22,
      roughness: 0.22,
      clearcoat: 0.92,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.15,
    }),
  };

  // Side & rear privacy glazing (dark smoked RGB 16–24, contrasting with the sky-reflective front windshield)
  const sidePrivacyGlassMat = new THREE.MeshPhysicalMaterial({
    color: "#0A0C10",
    metalness: 0.1,
    roughness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
    envMapIntensity: 0.85,
    transparent: true,
    opacity: 0.94,
  });

  const bodyMaterial: Record<string, THREE.Material> = {
    Paint1Mtl: m.paint,
    BlackT1Mtl: m.carbon,
    Black1Mtl: m.carbon,
    // Cabin tub, bucket seats, steering wheel, wing uprights & rear diffuser
    WhiteButLessWhite1Mtl: m.interior,
    Tac1Mtl: m.interior,
  };

  // Headlamp materials matching the reference Porsche 991 GT3 RS studio photograph:
  // - Dark gunmetal-black inner headlamp bowl (~RGB 22–32) so the bright outer oval ring & projector pop cleanly!
  const lampHousingMat = new THREE.MeshStandardMaterial({
    color: 0x15181e,
    metalness: 0.6,
    roughness: 0.26,
    envMapIntensity: 0.95,
  });
  // - Crisp white/silver oval headlamp perimeter ring (matching reference RGB 235–245)
  const lampHaloRingMat = new THREE.MeshStandardMaterial({
    color: 0xe8eef6,
    emissive: 0xf4f8ff,
    emissiveIntensity: 0.95,
    metalness: 0.5,
    roughness: 0.16,
  });
  // - Crystal-clear non-milky polycarbonate cover glass
  const clearLensMat = new THREE.MeshPhysicalMaterial({
    color: 0x10141a,
    roughness: 0.02,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.55,
    transparent: true,
    opacity: 0.15,
    depthWrite: false,
  });
  // - Signature Porsche 4-Point LED DRL jewels (#F5F9FF)
  const drlMat = new THREE.MeshStandardMaterial({
    color: 0xf6f9ff,
    emissive: 0xf5f9ff,
    emissiveIntensity: 1.75,
    roughness: 0.1,
    metalness: 0.08,
  });
  // - Crisp illuminated horizontal lower-bumper LED daytime bar above front air intakes
  const bumperBarMat = new THREE.MeshStandardMaterial({
    color: 0xf0f4fa,
    emissive: 0xf8fbff,
    emissiveIntensity: 1.35,
    roughness: 0.14,
    metalness: 0.1,
  });
  // - Glassy silver-chrome central 69mm Bi-LED projector lens
  const highBeamMat = new THREE.MeshStandardMaterial({
    color: 0x9aa6b8,
    emissive: 0xf5f9ff,
    emissiveIntensity: 0.32,
    roughness: 0.08,
    metalness: 0.45,
  });
  // - Dark understated side fender marker housing (never a bright white triangle)
  const markerMat = new THREE.MeshStandardMaterial({
    color: 0x1c1e22,
    roughness: 0.28,
    metalness: 0.25,
  });
  // - Ruby Porsche 3D tail-light bar
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0x260205,
    emissive: 0xd9231e,
    emissiveIntensity: 0.65,
    roughness: 0.2,
  });
  const tailLensMat = new THREE.MeshPhysicalMaterial({
    color: 0x2c0307,
    emissive: 0xd9231e,
    emissiveIntensity: 0.42,
    roughness: 0.08,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.78,
  });

  const car = new THREE.Group();
  car.name = "porsche-911-gt3-rs";

  const body = new THREE.Group();
  body.name = "porsche-sprung-body";
  car.add(body);

  // 4) Primary branding: CASTELLANA rocker decal in two tones (light / dark wordmark) on the same geometry.
  const fontFamily = getComputedStyle(document.documentElement).getPropertyValue("--font-archivo").trim() || "Arial, sans-serif";
  await document.fonts?.load(`700 146px ${fontFamily}`).catch(() => undefined);
  const decalMaterial = (tone: "light" | "dark") => {
    const tex = logoTexture(tone, fontFamily);
    return new THREE.MeshStandardMaterial({
      map: tex.map,
      emissive: new THREE.Color("#D9231E"),
      emissiveMap: tex.emissiveMap,
      emissiveIntensity: 0.18,
      transparent: true,
      opacity: tone === "light" ? 1 : 0,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -4,
      metalness: 0.2,
      roughness: 0.38,
      envMapIntensity: 0.9,
    });
  };
  const decals = { light: decalMaterial("light"), dark: decalMaterial("dark") };
  const paintSurface = new THREE.Mesh(need("Paint1Mtl"), m.paint);
  for (const side of [1, -1] as const) {
    const decalGeo = new DecalGeometry(
      paintSurface,
      new THREE.Vector3(ROCKER_DECAL.x, ROCKER_DECAL.y, side * ROCKER_DECAL.z),
      new THREE.Euler(0, side === 1 ? 0 : Math.PI, 0),
      new THREE.Vector3(ROCKER_DECAL.width, ROCKER_DECAL.height, ROCKER_DECAL.depth),
    );
    if (decalGeo.getAttribute("position").count > 0) {
      const light = new THREE.Mesh(decalGeo, decals.light);
      const dark = new THREE.Mesh(decalGeo, decals.dark);
      light.renderOrder = 4;
      dark.renderOrder = 5;
      body.add(light, dark);
    }
  }

  // 5) Secondary Branding: Black Swiss dealer showroom plate (`[red square] CASTELLANA.CH`) front & rear.
  const plateMat = new THREE.MeshStandardMaterial({
    map: showroomPlateTexture(),
    roughness: 0.36,
    metalness: 0.18,
    envMapIntensity: 0.8,
  });
  body.add(buildFrontShowroomPlate(plateMat, m.carbon));
  const rearPlateGeo = parts.get("Plate1Mtl");
  if (rearPlateGeo) {
    body.add(new THREE.Mesh(projectPlateUVs(rearPlateGeo, false), plateMat));
  }

  // 6) Unsprung 4-wheel assemblies:
  //    - `wheel` knuckle steers around local Y (front pair); `Caliper1Mtl` stays fixed on the knuckle
  //      so all 4 brake calipers remain in their factory 9 o'clock / 3 o'clock spoke windows facing the camera!
  //    - `spinner` child rotates around local Z for Tyre1Mtl, Rim1Mtl, and Rotor1Mtl.
  const pieces = new Map<WheelPart, (THREE.BufferGeometry | null)[]>();
  for (const name of WHEEL_PARTS) pieces.set(name, partition(need(name), wheelOf, 4));
  const tyres = pieces.get("Tyre1Mtl") ?? [];
  const wheels: THREE.Object3D[] = [];
  const wheelSpinners: THREE.Object3D[] = [];
  let wheelRadius = 0;
  for (let k = 0; k < 4; k++) {
    const tyre = tyres[k];
    if (!tyre) continue;
    const box = boundsOf(tyre);
    const axle = box.getCenter(new THREE.Vector3());
    wheelRadius = box.getSize(new THREE.Vector3()).y / 2;
    const wheel = new THREE.Group();
    wheel.position.copy(axle);
    wheel.rotation.order = "YXZ";
    const spinner = new THREE.Group();
    wheel.add(spinner);
    for (const name of WHEEL_PARTS) {
      const piece = pieces.get(name)?.[k];
      if (!piece) continue;
      piece.translate(-axle.x, -axle.y, -axle.z);
      const mesh = new THREE.Mesh(piece, wheelMaterial[name]);
      if (name === "Caliper1Mtl") {
        // Rear axle (axle.x < 0): place caliper at ~9:30 o'clock in the rear wheel's open camera window
        // so both front AND rear Vermilion #D9231E calipers are clearly visible from the 3/4 hero angle.
        if (axle.x < 0) mesh.rotation.z = 2.75;
        wheel.add(mesh);
      } else {
        spinner.add(mesh);
      }
    }
    car.add(wheel);
    wheels.push(wheel);
    wheelSpinners.push(spinner);
  }
  if (wheels.length !== 4) throw new Error(`Porsche model: expected 4 wheels, found ${wheels.length}`);
  const frontWheels = wheels.filter((wheel) => wheel.position.x > 0);

  // 7) Lights, Oval Headlamp Halo Ring & Clear Headlamp Lenses:
  // Partition Lights1Mtl into:
  //   0: rear tail-light internals (x <= cx)
  //   1: side fender marker lights (cx < x < 1.54)
  //   2: illuminated horizontal front bumper LED daytime strip (x > 2.018, y in [0.415..0.435])
  //   3: outer oval headlamp halo ring (elliptical r > 0.76 around headlamp center) -> lampHaloRingMat
  //   4: brushed titanium-silver inner headlamp bowl & housing -> lampHousingMat
  partition(
    need("Lights1Mtl"),
    (x, y, z) => {
      if (x <= cx) return 0;
      if (x < 1.56 || Math.abs(z) > 0.805) return 1;
      if (x > 2.018 && y > 0.415 && y < 0.435) return 2;
      if (y > 0.54) {
        const dy = (y - 0.665) / 0.112;
        const dz = (Math.abs(z) - 0.677) / 0.126;
        const r = Math.hypot(dy, dz);
        if (r > 0.86 && r < 1.08) return 3;
      }
      return 4;
    },
    5,
  ).forEach((piece, k) => {
    if (!piece) return;
    const mat =
      k === 0
        ? tailMat
        : k === 1
          ? markerMat
          : k === 2
            ? bumperBarMat
            : k === 3
              ? lampHaloRingMat
              : lampHousingMat;
    body.add(new THREE.Mesh(piece, mat));
  });

  // Partition Windows1Mtl into:
  //   0: Front windshield (x > 0.16 && Math.abs(z) < 0.66) -> sky-reflective studio glass (RGB 130–160)
  //   1: Side & rear privacy glazing -> sleek dark tinted glass (RGB 16–24)
  partition(
    need("Windows1Mtl"),
    (x, _y, z) => (x > 0.16 && Math.abs(z) < 0.66 ? 0 : 1),
    2,
  ).forEach((piece, k) => {
    if (!piece) return;
    body.add(new THREE.Mesh(piece, k === 0 ? m.glass : sidePrivacyGlassMat));
  });

  // Partition Glass2Mtl into:
  //   0: inner 69mm round Bi-LED projector lenses (x in [1.635..1.665], y in [0.64..0.72]) -> highBeamMat!
  //   1: crystal-clear outer oval headlamp & bumper cover lenses -> clearLensMat!
  partition(
    need("Glass2Mtl"),
    (x, y) => (x > 1.635 && x < 1.665 && y > 0.64 && y < 0.72 ? 0 : 1),
    2,
  ).forEach((piece, k) => {
    if (!piece) return;
    body.add(new THREE.Mesh(piece, k === 0 ? highBeamMat : clearLensMat));
  });

  body.add(new THREE.Mesh(need("Glass1Mtl"), tailLensMat));
  body.add(new THREE.Mesh(need("Tex1Mtl"), tailLensMat));

  // Build authentic Porsche 4-Point LED DRL jewel clusters inside BOTH left & right headlamp buckets!
  // Positioned directly around the central projector [1.651, 0.682, ±0.687] behind the clear outer glass.
  const jewelGeo = new THREE.CapsuleGeometry(0.0058, 0.011, 6, 10);
  jewelGeo.rotateZ(Math.PI / 2); // Align pill length forward along +X
  const lamps: THREE.Vector3[] = [];
  const headGlows: THREE.Sprite[] = [];
  const flares: THREE.Sprite[] = [];

  for (const side of [1, -1] as const) {
    const center = new THREE.Vector3(1.666, 0.68, side * 0.685);
    lamps.push(center);

    // Iconic 4-point trapezoid layout along the 43°-raked 911 headlamp plane
    const offsets: [number, number, number][] = [
      [-0.022, 0.027, -side * 0.036], // upper-inner
      [-0.018, 0.024, side * 0.036], // upper-outer
      [0.026, -0.024, -side * 0.038], // lower-inner
      [0.03, -0.026, side * 0.034], // lower-outer
    ];
    for (const [dx, dy, dz] of offsets) {
      const jewel = new THREE.Mesh(jewelGeo, drlMat);
      jewel.position.set(center.x + dx, center.y + dy, center.z + dz);
      body.add(jewel);
    }

    // Tight pinpoint projector core glow (active ONLY during the Doppel-Lichthupe, 0 at rest — no mush balls!)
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
    glow.position.set(center.x + 0.045, center.y + 0.006, center.z + side * 0.01);
    glow.scale.set(0.24, 0.24, 1);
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
      flare.position.set(center.x + 0.06, center.y + 0.008, center.z + side * 0.012);
      flare.scale.set(1.35, 0.072, 1);
      flare.renderOrder = 10;
      body.add(flare);
      flares.push(flare);
    }
  }

  // 8) Remaining bodywork & carbon aero parts.
  const handled = new Set<string>([
    ...WHEEL_PARTS,
    "Windows1Mtl",
    "Lights1Mtl",
    "Glass1Mtl",
    "Glass2Mtl",
    "Tex1Mtl",
    "Plate1Mtl",
  ]);
  for (const [name, geometry] of parts) {
    if (handled.has(name) || isWheelPart(name)) continue;
    body.add(new THREE.Mesh(geometry, bodyMaterial[name] ?? m.carbon));
  }

  return {
    group: car,
    body,
    wheels,
    wheelSpinners,
    frontWheels,
    wheelRadius,
    drlMats: [drlMat],
    highBeamMats: [highBeamMat],
    headGlows,
    flares,
    lamps,
    paint: m.paint,
    decals,
  };
}
