import * as THREE from "three";

/**
 * Procedural high-DPI canvas textures for the Castellana 3D Porsche GT3 RS showroom stage.
 * Generated once on the client and disposed cleanly when leaving the page.
 */

/**
 * Primary branding: OEM Porsche GT3 RS-style side rocker script spanning wheel-arch to wheel-arch.
 * Saturated Vermilion `#D9231E` square (with dedicated emissive mask so it never turns grey on black paint)
 * followed by crisp satin silver-grey `CASTELLANA` lettering between fine pinstripes.
 */
/**
 * CASTELLANA rocker decal. `tone` picks the wordmark colour so it keeps contrast on the paint:
 * light text on dark paint, dark text on light paint. The red square stays brand red in both.
 */
export function logoTexture(
  tone: "light" | "dark" = "light",
  fontFamily = "Arial, sans-serif",
): { map: THREE.CanvasTexture; emissiveMap: THREE.CanvasTexture } {
  const width = 2048;
  const height = 280;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas unavailable");

  const emCanvas = document.createElement("canvas");
  emCanvas.width = width;
  emCanvas.height = height;
  const eg = emCanvas.getContext("2d");
  if (!eg) throw new Error("2D canvas unavailable");

  g.clearRect(0, 0, width, height);
  eg.fillStyle = "#000000";
  eg.fillRect(0, 0, width, height);

  const cy = height / 2;

  // Fine OEM Porsche-style upper & lower pinstripes directly over the glossy Obsidian paint
  const lineGrad = g.createLinearGradient(0, 0, width, 0);
  const stripe = tone === "light" ? "196, 202, 212" : "38, 32, 29";
  lineGrad.addColorStop(0, `rgba(${stripe}, 0)`);
  lineGrad.addColorStop(0.045, `rgba(${stripe}, 0.58)`);
  lineGrad.addColorStop(0.955, `rgba(${stripe}, 0.58)`);
  lineGrad.addColorStop(1, `rgba(${stripe}, 0)`);
  g.fillStyle = lineGrad;
  g.fillRect(24, cy - 104, width - 48, 4);
  g.fillRect(24, cy + 100, width - 48, 4);

  const label = "CASTELLANA";
  g.font = `700 146px ${fontFamily}`;
  if ("fontStretch" in g) (g as CanvasRenderingContext2D & { fontStretch: string }).fontStretch = "expanded";
  if ("letterSpacing" in g) {
    (g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "16px";
  }
  const textWidth = g.measureText(label).width;
  const sq = 116;
  const gap = 42;
  const lockupWidth = sq + gap + textWidth;

  const targetWidth = width * 0.85;
  const scaleX = Math.min(1.08, targetWidth / lockupWidth);

  g.save();
  g.translate(width / 2, cy);
  g.scale(scaleX, 1);
  const x0 = -lockupWidth / 2;

  // Saturated Castellana Vermilion square (#D9231E)
  g.fillStyle = "#D9231E";
  g.fillRect(x0, -sq / 2, sq, sq);

  // Wordmark: satin silver on dark paint, asphalt on light paint
  g.fillStyle = tone === "light" ? "#D0D5DD" : "#26201D";
  g.textBaseline = "middle";
  g.fillText(label, x0 + sq + gap, 6);
  g.restore();

  // Emissive mask strictly for the Vermilion square so it stays luminous #D9231E on black doors
  eg.save();
  eg.translate(width / 2, cy);
  eg.scale(scaleX, 1);
  eg.fillStyle = "#FFFFFF";
  eg.fillRect(x0, -sq / 2, sq, sq);
  eg.restore();

  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;

  const emissiveMap = new THREE.CanvasTexture(emCanvas);
  emissiveMap.anisotropy = 4;

  return { map, emissiveMap };
}

/**
 * Secondary branding: Black Swiss dealer showroom plate `[red square] CASTELLANA.CH`.
 */
export function showroomPlateTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 224;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas unavailable");

  // Deep satin black dealer plate background
  g.fillStyle = "#0e0e10";
  g.fillRect(0, 0, width, height);

  // Subtle dark metallic frame inset
  g.strokeStyle = "rgba(255, 255, 255, 0.16)";
  g.lineWidth = 5;
  g.strokeRect(12, 12, width - 24, height - 24);

  const cy = height / 2;
  g.font = "700 84px 'Instrument Sans', 'Helvetica Neue', Arial, sans-serif";
  if ("letterSpacing" in g) {
    (g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = "7px";
  }
  const mainText = "CASTELLANA";
  const mainW = g.measureText(mainText).width;

  g.font = "500 84px 'Instrument Sans', 'Helvetica Neue', Arial, sans-serif";
  const tldText = ".CH";
  const tldW = g.measureText(tldText).width;

  const sq = 68;
  const gap = 32;
  const totalW = sq + gap + mainW + tldW;
  const x0 = (width - totalW) / 2;

  // Vermilion square mark (#D9231E)
  g.fillStyle = "#D9231E";
  g.fillRect(x0, cy - sq / 2, sq, sq);

  // White wordmark + subtle .CH
  g.textBaseline = "middle";
  g.font = "700 84px 'Instrument Sans', 'Helvetica Neue', Arial, sans-serif";
  g.fillStyle = "#F4F2EE";
  g.fillText(mainText, x0 + sq + gap, cy + 4);

  g.font = "400 80px 'Instrument Sans', 'Helvetica Neue', Arial, sans-serif";
  g.fillStyle = "rgba(244, 242, 238, 0.72)";
  g.fillText(tldText, x0 + sq + gap + mainW, cy + 4);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/**
 * Optical horizontal anamorphic lens-flare texture: intense diamond core + ultra-thin horizontal streak.
 * Fades cleanly to 0 alpha at all borders so additive blending never reveals a quad edge.
 */
export function flareTexture(): THREE.CanvasTexture {
  const width = 1024;
  const height = 128;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas unavailable");
  const image = g.createImageData(width, height);

  for (let y = 0; y < height; y++) {
    const v = Math.abs(y / (height - 1) - 0.5) * 2; // 0 center, 1 top/bottom
    const edgeFadeY = Math.max(0, 1 - v);
    for (let x = 0; x < width; x++) {
      const u = Math.abs(x / (width - 1) - 0.5) * 2; // 0 center, 1 left/right
      const edgeFadeX = Math.max(0, 1 - u);

      // Ultra-fine razor-sharp horizontal anamorphic line + compact central diamond core (#F5F9FF)
      const streak = Math.pow(edgeFadeX, 2.2) * Math.pow(edgeFadeY, 13.5);
      const core = Math.exp(-(u * u * 75 + v * v * 16.0));
      const intensity = Math.min(1, streak * 0.9 + core);

      const i = (y * width + x) * 4;
      image.data[i] = Math.round(238 + 17 * core);
      image.data[i + 1] = Math.round(246 + 9 * core);
      image.data[i + 2] = 255;
      image.data[i + 3] = Math.round(intensity * 255);
    }
  }
  g.putImageData(image, 0, 0);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/**
 * Sharp-edged studio Lightformer strip texture: uniform bright core with clean silk-diffused edges
 * so reflections across curved Obsidian bodywork form crisp, linear ribbons without blotchiness.
 */
export function softboxTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 128;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas unavailable");
  const image = g.createImageData(width, height);

  for (let y = 0; y < height; y++) {
    const v = Math.abs(y / (height - 1) - 0.5) * 2;
    const vy = 1 - Math.pow(Math.min(1, Math.max(0, (v - 0.66) / 0.34)), 2);
    for (let x = 0; x < width; x++) {
      const u = Math.abs(x / (width - 1) - 0.5) * 2;
      const ux = 1 - Math.pow(Math.min(1, Math.max(0, (u - 0.82) / 0.18)), 2);
      const val = Math.round(vy * ux * 255);
      const i = (y * width + x) * 4;
      image.data[i] = val;
      image.data[i + 1] = val;
      image.data[i + 2] = val;
      image.data[i + 3] = 255;
    }
  }
  g.putImageData(image, 0, 0);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Tight dark ContactShadow AO map (#141210, blur=1.5 equivalent) directly beneath tyres & floorpan.
 */
export function carShadowTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas unavailable");

  const image = g.createImageData(width, height);
  for (let y = 0; y < height; y++) {
    const ny = (y / (height - 1) - 0.5) * 2;
    for (let x = 0; x < width; x++) {
      const nx = (x / (width - 1) - 0.5) * 2;
      const dx = Math.max(0, Math.abs(nx) - 0.44) / 0.56;
      const dy = Math.max(0, Math.abs(ny) - 0.34) / 0.66;
      const d = Math.min(1, Math.hypot(dx, dy));
      const alpha = Math.pow(1 - d, 1.85);
      const i = (y * width + x) * 4;
      // #141210 -> rgb(20, 18, 16)
      image.data[i] = 20;
      image.data[i + 1] = 18;
      image.data[i + 2] = 16;
      image.data[i + 3] = Math.round(alpha * 255);
    }
  }
  g.putImageData(image, 0, 0);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Secondary softer gallery ContactShadow (#141210) offset slightly bottom-left by top-right studio light.
 */
export function galleryShadowTexture(): THREE.CanvasTexture {
  const width = 512;
  const height = 256;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas unavailable");

  const image = g.createImageData(width, height);
  for (let y = 0; y < height; y++) {
    const ny = (y / (height - 1) - 0.5) * 2;
    for (let x = 0; x < width; x++) {
      const nx = (x / (width - 1) - 0.5) * 2;
      const dx = Math.max(0, Math.abs(nx) - 0.24) / 0.76;
      const dy = Math.max(0, Math.abs(ny) - 0.18) / 0.82;
      const d = Math.min(1, Math.hypot(dx, dy));
      const smoothFalloff = Math.exp(-d * d * 3.4) * Math.pow(1 - d, 1.35);
      const i = (y * width + x) * 4;
      image.data[i] = 20;
      image.data[i + 1] = 18;
      image.data[i + 2] = 16;
      image.data[i + 3] = Math.round(smoothFalloff * 255);
    }
  }
  g.putImageData(image, 0, 0);
  return new THREE.CanvasTexture(canvas);
}

/**
 * Subtle 2x2 diagonal twill carbon-fiber normal map for splitter, fender vents, intakes, and wing.
 */
export function carbonNormalTexture(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("2D canvas unavailable");
  const image = g.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const cell = ((x + y) >> 2) & 1;
      const subX = ((x + y) & 3) / 3 - 0.5;
      const subY = ((x - y) & 3) / 3 - 0.5;
      const nx = 128 + Math.round((cell ? subX : -subX) * 26);
      const ny = 128 + Math.round((cell ? subY : -subY) * 26);
      const i = (y * size + x) * 4;
      image.data[i] = nx;
      image.data[i + 1] = ny;
      image.data[i + 2] = 255;
      image.data[i + 3] = 255;
    }
  }
  g.putImageData(image, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(28, 28);
  return texture;
}
