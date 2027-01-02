import {
  AdditiveBlending,
  Color,
  DirectionalLight,
  Group,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Scene,
  Vector3,
  WebGLRenderer
} from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { capGeometry, glowTexture, legendTexture } from "./keycap";

export interface SceneKey {
  /** Lesson id, or null for a blank key. */
  id: number | null;
  label: string;
  /** Any CSS colour, including var(). */
  color: string;
  /** Width compared with a normal key. */
  grow: number;
}

export interface SceneState {
  choices: number[];
  pressed: number | null;
  solved: boolean;
  space: { label: string; lit: boolean };
}

export interface Floater {
  label: string;
  color: string;
  /** Distance from the middle of the page, as a share of half the canvas width. */
  x: number;
  /** Distance from the top of the canvas, in pixels. */
  y: number;
  size: number;
  /** Resting turn around each axis. */
  turn: [number, number, number];
}

interface Options {
  canvas: HTMLCanvasElement;
  /** The box the keyboard is fitted to. The canvas can be larger. */
  stage: HTMLElement;
  rows: SceneKey[][];
  floaters: Floater[];
  /** The real button that belongs to a key. It is laid over the key, so clicks, focus and screen readers all work. */
  elementFor: (id: number | "space") => HTMLElement | null;
  state: SceneState;
  still: boolean;
}

interface Key {
  id: number | "space" | null;
  group: Group;
  cap: MeshStandardMaterial;
  legend: MeshBasicMaterial | null;
  glow: MeshBasicMaterial;
  tint: Color;
  width: number;
  y: number;
  speed: number;
  light: number;
  delay: number;
}

const GAP = 0.14;
const KEY_HEIGHT = 0.52;
const RIM = 0.42;
const FOV = 24;
const DARK_KEY = new Color("#33472a");
const DARK_LEGEND = new Color("#16210f");

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeOut = (value: number) => 1 - (1 - value) ** 4;

/** Three.js cannot read var(), so let the browser work the colour out first. */
function readColor(css: string): Color {
  const name = css.match(/^var\((--[\w-]+)\)$/)?.[1];
  return new Color(name ? getComputedStyle(document.documentElement).getPropertyValue(name).trim() : css);
}

export async function createKeyboard({ canvas, stage, rows, floaters, elementFor, state, still }: Options) {
  await Promise.all([
    document.fonts.load('600 62px "JetBrains Mono Variable"'),
    document.fonts.load('600 54px "Rubik Variable"')
  ]);

  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;

  const scene = new Scene();
  const pmrem = new PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.38;
  room.dispose();
  pmrem.dispose();

  const sun = new DirectionalLight("#fffbe8", 2.9);
  sun.position.set(-5, 9, 10);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 4;
  sun.shadow.normalBias = 0.03;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 7, bottom: -7, near: 1, far: 30 });
  scene.add(sun);

  const camera = new PerspectiveCamera(FOV, 1, 0.1, 200);
  const turntable = new Group();
  const board = new Group();
  turntable.add(board);
  scene.add(turntable);

  const glowMap = glowTexture();
  const disposables: { dispose: () => void }[] = [environment, glowMap];
  const keep = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item);
    return item;
  };

  /* Keys, laid out like the flat board: every row fills the same width. */
  const cells = Math.max(...rows.map((row) => row.reduce((sum, key) => sum + key.grow, 0) + (row.length - 1) * GAP));
  const depth = rows.length + (rows.length - 1) * GAP;
  const plane = keep(new PlaneGeometry(1, 1));
  const keys: Key[] = [];

  rows.forEach((row, rowIndex) => {
    const unit = (cells - (row.length - 1) * GAP) / row.reduce((sum, key) => sum + key.grow, 0);
    let left = -cells / 2;
    for (const item of row) {
      const isSpace = rowIndex === rows.length - 1 && item.label !== "";
      const width = item.grow * unit;
      const group = new Group();
      group.position.set(left + width / 2, 0, -depth / 2 + 0.5 + rowIndex * (1 + GAP));
      left += width + GAP;

      const cap = keep(new MeshStandardMaterial({ color: DARK_KEY, roughness: 0.58 }));
      const mesh = new Mesh(keep(capGeometry(width, 1, KEY_HEIGHT)), cap);
      mesh.castShadow = mesh.receiveShadow = true;
      group.add(mesh);

      let legend: MeshBasicMaterial | null = null;
      if (item.label) {
        const wide = width - 0.3;
        const map = legendTexture(item.label, wide / 0.7, isSpace ? "words" : "code");
        legend = keep(new MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false }));
        const face = new Mesh(plane, legend);
        face.scale.set(wide, 0.7, 1);
        face.rotation.x = -Math.PI / 2;
        face.position.set(0, KEY_HEIGHT + 0.004, 0.05);
        group.add(face);
      }

      const glow = keep(
        new MeshBasicMaterial({
          map: glowMap,
          transparent: true,
          depthWrite: false,
          blending: AdditiveBlending,
          opacity: 0
        })
      );
      const pool = new Mesh(plane, glow);
      pool.scale.set(width + 1.3, 2.3, 1);
      pool.rotation.x = -Math.PI / 2;
      pool.position.set(group.position.x, 0.03, group.position.z);
      board.add(group, pool);

      keys.push({
        id: isSpace ? "space" : item.id,
        group,
        cap,
        legend,
        glow,
        tint: readColor(item.color),
        width,
        y: 0,
        speed: 0,
        light: 0,
        delay: (group.position.x + cells / 2) * 42 + rowIndex * 60
      });
    }
  });

  /* The case: a slab, and a raised rim the keys sit inside. */
  const caseWidth = cells + RIM * 2;
  const caseDepth = depth + RIM * 2;
  const shell = keep(new MeshStandardMaterial({ color: "#1c2b14", roughness: 0.5, metalness: 0.1 }));
  const slab = new Mesh(
    keep(capGeometry(caseWidth, caseDepth, 0.62, { radius: 0.55, taper: -0.06, bevel: 0.1 })),
    shell
  );
  slab.position.y = -0.6;
  slab.receiveShadow = true;
  board.add(slab);

  /* Loose keys around the headline. */
  const loose = floaters.map((item, index) => {
    const group = new Group();
    const body = new Group();
    const color = readColor(item.color);
    const mesh = new Mesh(
      keep(capGeometry(1, 1, 0.66, { taper: 0.1, bevel: 0.1 })),
      keep(new MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.2, roughness: 0.45 }))
    );
    const legend = keep(
      new MeshBasicMaterial({
        map: keep(legendTexture(item.label, 1, "code")),
        color: DARK_LEGEND,
        transparent: true,
        toneMapped: false
      })
    );
    const face = new Mesh(plane, legend);
    face.scale.set(0.74, 0.74, 1);
    face.rotation.x = -Math.PI / 2;
    face.position.y = 0.664;
    body.add(mesh, face);
    body.position.y = -0.33;
    group.add(body);
    scene.add(group);
    return { ...item, group, phase: index * 1.7 };
  });

  /* Sizes and poses */
  const size = { width: 1, height: 1, left: 0, top: 0, canvasWidth: 1, canvasHeight: 1 };
  const corners = [-1, 1].flatMap((x) =>
    [-1, 1].flatMap((z) => [-0.6, KEY_HEIGHT].map((y) => new Vector3((x * caseWidth) / 2, y, (z * caseDepth) / 2)))
  );
  const probe = new Vector3();
  const narrow = rows[0].length < 9;
  const REST = narrow ? { lean: 0.62, yaw: -0.12 } : { lean: 0.78, yaw: -0.2 };
  const PLAY = narrow ? { lean: 0.3, yaw: 0 } : { lean: 0.42, yaw: 0 };

  const pose = (lean: number, yaw: number) => {
    board.rotation.x = Math.PI / 2 - lean;
    turntable.rotation.y = yaw;
  };

  /** Camera distance and height that make the whole keyboard fit the stage in one pose. */
  const fit = (lean: number, yaw: number) => {
    pose(lean, yaw);
    turntable.position.y = 0;
    turntable.updateMatrixWorld(true);
    const points = corners.map((corner) => board.localToWorld(corner.clone()));
    const slope = Math.tan((FOV * Math.PI) / 360);
    const aspect = size.width / size.height;
    let distance = 20;
    let middle = 0;
    for (let pass = 0; pass < 14; pass++) {
      let reachX = 0;
      let low = Infinity;
      let high = -Infinity;
      for (const point of points) {
        const scale = 1 / ((distance - point.z) * slope);
        reachX = Math.max(reachX, (Math.abs(point.x) * scale) / aspect);
        low = Math.min(low, (point.y - middle) * scale);
        high = Math.max(high, (point.y - middle) * scale);
      }
      // Line the back edge up with the top of the stage.
      middle += (high - 0.96) * distance * slope;
      distance *= Math.max(reachX / 0.985, (high - low) / 2 / 0.96);
    }
    return { distance, middle };
  };

  let restFit = { distance: 20, middle: 0 };
  let playFit = restFit;
  let flatFit = restFit;

  const measure = () => {
    const box = stage.getBoundingClientRect();
    const view = canvas.getBoundingClientRect();
    size.width = box.width;
    size.height = box.height;
    size.left = box.left - view.left;
    size.top = box.top - view.top;
    size.canvasWidth = view.width;
    size.canvasHeight = view.height;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, narrow ? 2 : 1.75));
    renderer.setSize(view.width, view.height, false);
    camera.aspect = box.width / box.height;
    camera.setViewOffset(box.width, box.height, -size.left, -size.top, view.width, view.height);
    restFit = fit(REST.lean, REST.yaw);
    playFit = fit(PLAY.lean, PLAY.yaw);
    flatFit = fit(0, 0);
    wake();
  };

  /* Animation */
  let current = state;
  let frame = 0;
  let onScreen = true;
  let started = 0;
  let last = 0;
  let scroll = window.scrollY;
  const pointer = { x: 0, y: 0 };
  const look = { x: 0, y: 0, scroll };
  const overlay = new Map<Key, string>();

  const placeButton = (key: Key) => {
    if (key.id === null) return;
    const element = elementFor(key.id);
    if (!element) return;
    let left = Infinity;
    let right = -Infinity;
    let top = Infinity;
    let bottom = -Infinity;
    for (const [x, z] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1]
    ]) {
      probe.set((x * key.width) / 2, KEY_HEIGHT * 0.9, z / 2);
      key.group.localToWorld(probe).project(camera);
      // The camera covers the canvas, so step back to pixels inside the stage.
      const px = ((probe.x + 1) / 2) * size.canvasWidth - size.left;
      const py = ((1 - probe.y) / 2) * size.canvasHeight - size.top;
      left = Math.min(left, px);
      right = Math.max(right, px);
      top = Math.min(top, py);
      bottom = Math.max(bottom, py);
    }
    const box = `${left.toFixed(1)}px ${top.toFixed(1)}px ${(right - left).toFixed(1)}px ${(bottom - top).toFixed(1)}px`;
    if (overlay.get(key) === box && element.dataset.placed) return;
    overlay.set(key, box);
    const [l, t, w, h] = box.split(" ");
    Object.assign(element.style, { left: l, top: t, width: w, height: h });
    element.dataset.placed = "true";
  };

  const draw = (now: number) => {
    frame = 0;
    started ||= now;
    const step = Math.min(0.033, (now - (last || now)) / 1000);
    last = now;
    const age = now - started;
    let moving = false;

    /* The board starts flat, as the page first drew it, then leans back. */
    const arrive = still ? 1 : easeOut(clamp(age / 1300));
    if (arrive < 1) moving = true;
    const ease = still ? 1 : 1 - Math.exp(-step * 7);
    for (const axis of ["x", "y"] as const) {
      look[axis] = mix(look[axis], pointer[axis], ease);
      if (Math.abs(look[axis] - pointer[axis]) > 0.002) moving = true;
    }
    look.scroll = mix(look.scroll, scroll, still ? 1 : 1 - Math.exp(-step * 12));
    if (Math.abs(look.scroll - scroll) > 0.5) moving = true;

    const play = still ? 0.6 : clamp(look.scroll / 340);
    const lean = mix(0, mix(REST.lean, PLAY.lean, play), arrive);
    const yaw = mix(0, mix(REST.yaw, PLAY.yaw, play), arrive);
    camera.position.z = mix(flatFit.distance, mix(restFit.distance, playFit.distance, play), arrive);
    camera.updateMatrixWorld();
    pose(lean + look.y * 0.07, yaw + look.x * 0.13);
    turntable.position.y = -mix(flatFit.middle, mix(restFit.middle, playFit.middle, play), arrive);

    for (const key of keys) {
      const isChoice = typeof key.id === "number" && !current.solved && current.choices.includes(key.id);
      const isPressed = key.id !== null && key.id === current.pressed;
      const lit = key.id === "space" ? current.space.lit : isChoice || isPressed;
      const hovered = key.id !== null && Boolean(elementFor(key.id)?.matches(":hover, :focus-visible"));
      const target = isPressed ? -0.17 : lit ? (hovered ? 0.2 : 0.13) : hovered ? 0.07 : 0;

      if (still) {
        key.y = target;
        key.light = lit ? 1 : 0;
      } else {
        // Waves run through the keys on arrival and after each solved line.
        if (key.delay >= 0) {
          moving = true;
          key.delay -= step * 1000;
          if (key.delay < 0) key.speed += 3.4;
        }
        for (let part = 0; part < 2; part++) {
          key.speed += ((target - key.y) * 330 - key.speed * 17) * (step / 2);
          key.y += key.speed * (step / 2);
        }
        key.light = mix(key.light, lit ? 1 : 0, 1 - Math.exp(-step * 13));
        if (
          Math.abs(key.speed) > 0.01 ||
          Math.abs(target - key.y) > 0.002 ||
          Math.abs(key.light - (lit ? 1 : 0)) > 0.01
        )
          moving = true;
      }

      key.group.position.y = key.y;
      key.cap.color.copy(DARK_KEY).lerp(key.tint, key.light);
      key.cap.emissive.copy(key.tint).multiplyScalar(key.light * 0.16);
      key.glow.color.copy(key.tint);
      key.glow.opacity = key.light * 0.55;
      key.legend?.color.copy(key.tint).lerp(DARK_LEGEND, key.light);
      if (key.id === "space" && key.legend && !current.space.lit) key.legend.color.set("#b9cf9b");
    }

    const perPixel = (2 * camera.position.z * Math.tan((FOV * Math.PI) / 360)) / size.height;
    const time = still ? 0 : age / 1000;
    for (const item of loose) {
      const pixels = item.size * mix(0.2, 1, arrive);
      const sway = Math.sin(time * 0.9 + item.phase);
      const x = size.canvasWidth / 2 + (item.x * size.canvasWidth) / 2 - size.left - size.width / 2;
      const y = item.y + sway * 7 - look.scroll * 0.16 - size.top - size.height / 2;
      item.group.position.set(
        (x + look.x * item.size * 0.16) * perPixel,
        -(y + look.y * item.size * 0.1) * perPixel,
        0
      );
      item.group.scale.setScalar(pixels * perPixel);
      item.group.rotation.set(
        item.turn[0] + look.y * 0.3 + Math.cos(time * 0.7 + item.phase) * 0.07 + look.scroll * 0.0016,
        item.turn[1] + look.x * 0.45 + (1 - arrive) * 3,
        item.turn[2] + sway * 0.06
      );
    }
    if (loose.length && !still) moving = true;

    renderer.render(scene, camera);
    for (const key of keys) placeButton(key);
    if (moving && onScreen) wake();
    else last = 0;
  };

  function wake() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  /* What can move the board */
  const controls = new AbortController();
  const on = { signal: controls.signal, passive: true };
  window.addEventListener(
    "scroll",
    () => {
      scroll = window.scrollY;
      if (onScreen) wake();
    },
    on
  );
  if (!still && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener(
      "pointermove",
      (event) => {
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
        if (onScreen) wake();
      },
      on
    );
  }
  for (const type of ["pointerover", "pointerout", "focusin", "focusout"]) stage.addEventListener(type, wake, on);

  const resize = new ResizeObserver(measure);
  resize.observe(canvas);
  resize.observe(stage);
  const visible = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen) wake();
  });
  visible.observe(canvas);

  measure();

  return {
    update(next: SceneState) {
      const space = keys.find((key) => key.id === "space");
      if (space?.legend && next.space.label !== current.space.label) {
        space.legend.map?.dispose();
        space.legend.map = legendTexture(next.space.label, (space.width - 0.3) / 0.7, "words");
      }
      if (next.solved && !current.solved && !still) {
        const origin = keys.find((key) => key.id === next.pressed)?.group.position;
        if (origin) for (const key of keys) key.delay = key.group.position.distanceTo(origin) * 62;
      }
      current = next;
      wake();
    },
    dispose() {
      cancelAnimationFrame(frame);
      controls.abort();
      resize.disconnect();
      visible.disconnect();
      for (const key of keys) key.legend?.map?.dispose();
      for (const item of disposables) item.dispose();
      renderer.dispose();
    }
  };
}

export type KeyboardScene = Awaited<ReturnType<typeof createKeyboard>>;
