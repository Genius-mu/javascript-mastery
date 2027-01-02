import { BufferGeometry, CanvasTexture, Float32BufferAttribute, SRGBColorSpace } from "three";

const CORNER_STEPS = 7;

/** Points around a rounded rectangle, pulled in from its edge by `inset`. */
function ring(width: number, depth: number, radius: number, inset: number): [number, number][] {
  const points: [number, number][] = [];
  const corners = [
    [1, 1],
    [-1, 1],
    [-1, -1],
    [1, -1]
  ];
  corners.forEach(([sx, sz], corner) => {
    for (let step = 0; step <= CORNER_STEPS; step++) {
      const angle = ((corner + step / CORNER_STEPS) * Math.PI) / 2;
      points.push([
        sx * (width / 2 - radius) + Math.cos(angle) * (radius - inset),
        sz * (depth / 2 - radius) + Math.sin(angle) * (radius - inset)
      ]);
    }
  });
  return points;
}

interface CapShape {
  radius?: number;
  /** How far the sides lean in by the time they reach the top. */
  taper?: number;
  /** Size of the rounded top edge. */
  bevel?: number;
}

/** A solid keycap standing on y = 0: sloped sides, a soft top edge and a flat face. */
export function capGeometry(
  width: number,
  depth: number,
  height: number,
  { radius = 0.2, taper = 0.07, bevel = 0.08 }: CapShape = {}
): BufferGeometry {
  const rings: { y: number; points: [number, number][] }[] = [
    { y: 0, points: ring(width, depth, radius, 0) },
    { y: height - bevel, points: ring(width, depth, radius, taper) }
  ];
  for (let step = 1; step <= 5; step++) {
    const angle = (step / 5) * (Math.PI / 2);
    rings.push({
      y: height - bevel + Math.sin(angle) * bevel,
      points: ring(width, depth, radius, taper + (1 - Math.cos(angle)) * bevel)
    });
  }
  const edge = rings[rings.length - 1].points;
  // A second ring just inside the edge keeps the face flat and the rounding at the rim.
  rings.push({ y: height, points: edge.map(([x, z]) => [x * 0.94, z * 0.94]) });

  const count = edge.length;
  const positions = rings.flatMap(({ y, points }) => points.flatMap(([x, z]) => [x, y, z]));
  const centre = positions.length / 3;
  positions.push(0, height, 0);

  const faces: number[] = [];
  for (let level = 0; level < rings.length - 1; level++) {
    for (let i = 0; i < count; i++) {
      const a = level * count + i;
      const b = level * count + ((i + 1) % count);
      faces.push(a, a + count, b, b, a + count, b + count);
    }
  }
  const last = (rings.length - 1) * count;
  for (let i = 0; i < count; i++) faces.push(last + i, centre, last + ((i + 1) % count));

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setIndex(faces);
  geometry.computeVertexNormals();
  return geometry;
}

/** White text on a clear background, so the material can tint it. Drawn letter by letter to keep => and === unjoined. */
export function legendTexture(text: string, aspect: number, kind: "code" | "words"): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.height = 160;
  canvas.width = Math.round(160 * aspect);
  const pen = canvas.getContext("2d");
  if (pen) {
    const family = kind === "code" ? '"JetBrains Mono Variable", monospace' : '"Rubik Variable", sans-serif';
    let size = kind === "code" ? 62 : 54;
    const setFont = () => (pen.font = `600 ${size}px ${family}`);
    setFont();
    const room = canvas.width * 0.84;
    const width = pen.measureText(text).width;
    if (width > room) size *= room / width;
    setFont();
    pen.fillStyle = "white";
    pen.textBaseline = "middle";
    const middle = canvas.height / 2 + size * 0.04;
    if (kind === "code") {
      const step = pen.measureText("m").width;
      const start = (canvas.width - step * text.length) / 2;
      [...text].forEach((letter, index) => pen.fillText(letter, start + index * step, middle));
    } else {
      pen.textAlign = "center";
      pen.fillText(text, canvas.width / 2, middle);
    }
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** A soft round glow, for light spilling out from under a lit key. */
export function glowTexture(): CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const pen = canvas.getContext("2d");
  if (pen) {
    const fade = pen.createRadialGradient(64, 64, 8, 64, 64, 64);
    fade.addColorStop(0, "rgb(255 255 255 / 1)");
    fade.addColorStop(0.5, "rgb(255 255 255 / 0.35)");
    fade.addColorStop(1, "rgb(255 255 255 / 0)");
    pen.fillStyle = fade;
    pen.fillRect(0, 0, 128, 128);
  }
  return new CanvasTexture(canvas);
}
