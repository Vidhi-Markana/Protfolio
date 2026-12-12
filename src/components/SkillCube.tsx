"use client";

import { useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { BrainCircuit, ChartNoAxesColumn, Database, Globe, Radar, Workflow } from "lucide-react";
import { skillGroups, type Face, type SkillGroup } from "@/data/cube";
import { logos } from "@/data/logos";

/* ── Geometry ───────────────────────────────────────────────────
   Each of the 8 small cubes keeps a home position and an orientation matrix. A turn rotates
   that matrix, so what is drawn after a turn is exactly where the animation ended.
   Axes follow CSS: x right, y down, z towards the viewer. */
type Vec = [number, number, number];
type Mat = [Vec, Vec, Vec];
interface Move {
  axis: 0 | 1; // 0: a left/right column turns about x. 1: a top/bottom row turns about y.
  layer: -1 | 1;
  dir: -1 | 1;
}

const IDENTITY: Mat = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const apply = (m: Mat, v: Vec) => m.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]) as Vec;
const multiply = (a: Mat, b: Mat) =>
  a.map((r) => [0, 1, 2].map((c) => r[0] * b[0][c] + r[1] * b[1][c] + r[2] * b[2][c])) as Mat;
const quarter = ({ axis, dir }: Move): Mat =>
  axis === 1 ? [[0, 0, dir], [0, 1, 0], [-dir, 0, 0]] : [[1, 0, 0], [0, 0, -dir], [0, dir, 0]];
const inverse = (m: Move): Move => ({ ...m, dir: m.dir === 1 ? -1 : 1 });

const HOMES: Vec[] = [-1, 1].flatMap((z) => [-1, 1].flatMap((y) => [-1, 1].map((x): Vec => [x, y, z])));

/** Direction each face points, how it is turned, and which way is right / down when facing it. */
const FACES: Record<Face, { normal: Vec; turn: string; right: Vec; down: Vec }> = {
  front: { normal: [0, 0, 1], turn: "rotateY(0deg)", right: [1, 0, 0], down: [0, 1, 0] },
  right: { normal: [1, 0, 0], turn: "rotateY(90deg)", right: [0, 0, -1], down: [0, 1, 0] },
  back: { normal: [0, 0, -1], turn: "rotateY(180deg)", right: [-1, 0, 0], down: [0, 1, 0] },
  left: { normal: [-1, 0, 0], turn: "rotateY(-90deg)", right: [0, 0, 1], down: [0, 1, 0] },
  top: { normal: [0, -1, 0], turn: "rotateX(90deg)", right: [1, 0, 0], down: [0, 0, 1] },
  bottom: { normal: [0, 1, 0], turn: "rotateX(-90deg)", right: [1, 0, 0], down: [0, 0, -1] },
};

const groupOf = (home: Vec) => skillGroups.find((g) => g.x === home[0] && g.y === home[1]) as SkillGroup;

const genericIcons = {
  brain: BrainCircuit,
  flow: Workflow,
  chart: ChartNoAxesColumn,
  globe: Globe,
  database: Database,
  sensor: Radar,
};

function TileIcon({ name }: { name: string }) {
  const size = "h-[calc(var(--cubie)*0.27)] w-[calc(var(--cubie)*0.27)]";
  if (logos[name]) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={size}>
        <path d={logos[name]} />
      </svg>
    );
  }
  const Icon = genericIcons[name as keyof typeof genericIcons];
  return Icon ? <Icon className={size} strokeWidth={1.75} /> : null;
}

function place(m: Mat, home: Vec, turning = "") {
  const cols = [0, 1, 2].map((c) => `${m[0][c]},${m[1][c]},${m[2][c]},0`).join(",");
  const at = home.map((n) => `calc(var(--cubie) * ${n * 0.512})`).join(",");
  return `${turning} matrix3d(${cols},0,0,0,1) translate3d(${at})`;
}

/* ── Opening state: scrambled, so it can solve itself on arrival ── */
const OPENING: Move[] = [
  { axis: 1, layer: -1, dir: 1 },
  { axis: 0, layer: 1, dir: -1 },
  { axis: 1, layer: 1, dir: 1 },
  { axis: 0, layer: -1, dir: 1 },
  { axis: 1, layer: -1, dir: -1 },
  { axis: 0, layer: 1, dir: 1 },
];
function turned(orientations: Mat[], move: Move) {
  const q = quarter(move);
  return orientations.map((m, i) => (apply(m, HOMES[i])[move.axis] === move.layer ? multiply(q, m) : m));
}
const OPENING_STATE = OPENING.reduce(turned, HOMES.map(() => IDENTITY));

const REST_X = -24;
/** View angles that bring a group's edge towards the viewer. */
const viewOf = (g: SkillGroup): [number, number] => [g.y * 27, g.x * -38];

export interface SkillCubeHandle {
  /** Turns the cube until this group faces the viewer, solving it first if needed. */
  show: (group: SkillGroup) => void;
}

export default function SkillCube({
  ref,
  highlight,
}: {
  ref: React.Ref<SkillCubeHandle>;
  /** Group to keep lit while the others dim. */
  highlight: SkillGroup | null;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const spinRef = useRef<HTMLDivElement>(null);
  const cubies = useRef<(HTMLDivElement | null)[]>([]);
  const orientations = useRef<Mat[]>(OPENING_STATE);
  const history = useRef<Move[]>([...OPENING]);
  const busyRef = useRef(false);
  const [busy, setBusy] = useState(false);
  const [solved, setSolved] = useState(false);

  const onScreen = useInView(stageRef);
  const arrived = useInView(stageRef, { once: true, amount: 0.55 });

  const view = useRef({ x: REST_X, y: -40, vx: 0, vy: 0, goal: null as [number, number] | null, hold: 0 });
  const drag = useRef<{ x: number; y: number; moved: number; tile: HTMLElement | null } | null>(null);

  /* ── Turning layers ── */
  const turn = useCallback(async (move: Move, duration: number) => {
    const moving = HOMES.flatMap((h, i) => (apply(orientations.current[i], h)[move.axis] === move.layer ? [i] : []));
    const fn = move.axis === 1 ? "rotateY" : "rotateX";
    const draw = (deg: number) =>
      moving.forEach((i) => {
        const el = cubies.current[i];
        if (el) el.style.transform = place(orientations.current[i], HOMES[i], `${fn}(${deg}deg)`);
      });
    if (duration > 0) {
      await animate(0, 90 * move.dir, { duration, ease: [0.45, 0, 0.15, 1], onUpdate: draw });
    }
    orientations.current = turned(orientations.current, move);
    draw(0);
  }, []);

  /** Runs one job at a time; anything asked for while the cube is turning is ignored. */
  const run = useCallback(async (job: () => Promise<void>) => {
    if (busyRef.current) return;
    busyRef.current = true;
    setBusy(true);
    await job();
    busyRef.current = false;
    setBusy(false);
    setSolved(history.current.length === 0);
  }, []);

  const unwind = useCallback(
    async (duration: number) => {
      while (history.current.length > 0) {
        const last = history.current.pop() as Move;
        await turn(inverse(last), duration);
      }
    },
    [turn]
  );

  const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pace = (seconds: number) => (reducedMotion() ? 0 : seconds);

  const solve = () => run(() => unwind(pace(0.42)));
  const shuffle = () =>
    run(async () => {
      let previous = "";
      for (let n = 0; n < 7; n++) {
        let move: Move;
        do {
          move = {
            axis: Math.random() < 0.5 ? 0 : 1,
            layer: Math.random() < 0.5 ? -1 : 1,
            dir: Math.random() < 0.5 ? -1 : 1,
          };
        } while (`${move.axis}${move.layer}` === previous);
        previous = `${move.axis}${move.layer}`;
        history.current.push(move);
        await turn(move, pace(0.34));
      }
    });

  useEffect(() => {
    if (!arrived) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => run(() => unwind(still ? 0 : 0.5)), still ? 0 : 500);
    return () => clearTimeout(timer);
  }, [arrived, run, unwind]);

  useImperativeHandle(ref, () => ({
    show: (group) => {
      const v = view.current;
      const [x, y] = viewOf(group);
      // Nearest way round to that side
      v.goal = [x, y + Math.round((v.y - y) / 360) * 360];
      v.vx = v.vy = 0;
      v.hold = 420;
      if (history.current.length > 0) run(() => unwind(pace(0.3)));
    },
  }));

  /* ── Turning the whole cube: drift, drag with momentum, glide to a chosen side ── */
  useEffect(() => {
    if (!onScreen) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const step = Math.min(3, (now - last) / 16.7); // same speed on 60Hz and 120Hz screens
      last = now;
      const v = view.current;
      if (!drag.current) {
        if (v.goal) {
          const k = 1 - Math.pow(0.93, step);
          v.x += (v.goal[0] - v.x) * k;
          v.y += (v.goal[1] - v.y) * k;
          v.hold -= step;
          if (v.hold <= 0) v.goal = null;
        } else {
          const decay = Math.pow(0.95, step);
          v.vx *= decay;
          v.vy *= decay;
          v.x += v.vx * step + (REST_X - v.x) * 0.012 * step;
          v.y += (v.vy - (still ? 0 : 0.16)) * step;
        }
      }
      v.x = Math.max(-75, Math.min(75, v.x));
      if (spinRef.current) spinRef.current.style.transform = `rotateX(${v.x}deg) rotateY(${v.y}deg)`;

      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [onScreen]);

  const handleDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const tile = (e.target as HTMLElement).closest<HTMLElement>("[data-cubie]");
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, moved: 0, tile };
    view.current.goal = null;
    view.current.vx = view.current.vy = 0;
  };
  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    const dy = e.clientY - d.y;
    d.x = e.clientX;
    d.y = e.clientY;
    d.moved += Math.abs(dx) + Math.abs(dy);
    const v = view.current;
    v.y += dx * 0.45;
    v.x -= dy * 0.45;
    v.vy = dx * 0.45;
    v.vx = -dy * 0.45;
  };
  const handleUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || e.type === "pointercancel" || d.moved > 6 || !d.tile) return;
    // A tap turns the row of that tile, or its column when tapped on the top or bottom
    const i = Number(d.tile.dataset.cubie);
    const normal = apply(orientations.current[i], FACES[d.tile.dataset.face as Face].normal);
    const at = apply(orientations.current[i], HOMES[i]);
    const axis = normal[1] !== 0 ? 0 : 1;
    const move: Move = { axis, layer: at[axis] as -1 | 1, dir: 1 };
    run(async () => {
      history.current.push(move);
      await turn(move, pace(0.5));
    });
  };

  return (
    <div className="flex flex-col items-center">
      <div
        ref={stageRef}
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleUp}
        aria-hidden="true"
        className="relative flex h-[calc(var(--cubie)*3.7)] w-full max-w-[560px] cursor-grab touch-pan-y select-none items-center justify-center [--cubie:clamp(88px,25vw,140px)] [perspective:1300px] active:cursor-grabbing"
      >
        {/* Light behind, shadow below */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,rgba(241,237,228,0.10),transparent)]" />
        <div className="pointer-events-none absolute bottom-[1%] h-[14%] w-[62%] bg-[radial-gradient(closest-side,rgba(0,0,0,0.85),transparent)]" />

        <div
          ref={spinRef}
          className="relative h-0 w-0 will-change-transform [transform-style:preserve-3d]"
          style={{ transform: `rotateX(${REST_X}deg) rotateY(-40deg)` }}
        >
          {HOMES.map((home, i) => {
            const group = groupOf(home);
            const tiles = home[2] > 0 ? group.near : group.far;
            const dimmed = highlight !== null && highlight !== group;
            return (
            <div
              key={i}
              ref={(el) => {
                cubies.current[i] = el;
              }}
              className="absolute h-0 w-0 [transform-style:preserve-3d]"
              style={{ transform: place(OPENING_STATE[i], home) }}
            >
              {(Object.keys(FACES) as Face[]).map((face) => {
                const tile = tiles[face];
                return (
                  <div
                    key={face}
                    data-cubie={i}
                    data-face={face}
                    className="absolute -left-[calc(var(--cubie)/2)] -top-[calc(var(--cubie)/2)] flex h-[var(--cubie)] w-[var(--cubie)] flex-col items-center justify-center gap-[calc(var(--cubie)*0.1)] rounded-[12%] bg-[#0a0a0c] text-white transition-[filter] duration-700 [backface-visibility:hidden]"
                    style={{
                      transform: `${FACES[face].turn} translateZ(calc(var(--cubie) / 2))`,
                      border: `1.5px solid ${tile ? `${group.color}b3` : "#1c1c20"}`,
                      boxShadow: tile
                        ? `inset 0 0 calc(var(--cubie) * 0.2) ${group.color}40, 0 0 calc(var(--cubie) * 0.09) ${group.color}4d`
                        : undefined,
                      filter: dimmed ? "brightness(0.3)" : undefined,
                    }}
                  >
                    {tile && (
                      <>
                        <span className="flex h-[calc(var(--cubie)*0.42)] w-[calc(var(--cubie)*0.42)] items-center justify-center rounded-[18%] border border-white/10 bg-white/[0.05]">
                          <TileIcon name={tile.icon} />
                        </span>
                        <span className="text-center font-display leading-none">
                          <span className="block text-[calc(var(--cubie)*0.112)] font-semibold">{tile.name}</span>
                          <span
                            className="mt-[calc(var(--cubie)*0.045)] block text-[calc(var(--cubie)*0.1)] font-semibold tabular-nums"
                            style={{ color: group.color }}
                          >
                            {tile.level}
                          </span>
                        </span>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 flex gap-3">
        <button
          type="button"
          onClick={shuffle}
          disabled={busy}
          className="cursor-pointer rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white hover:text-black disabled:pointer-events-none disabled:opacity-40"
        >
          Shuffle
        </button>
        <button
          type="button"
          onClick={solve}
          disabled={busy || solved}
          className="cursor-pointer rounded-full bg-[#f1ede4] px-6 py-3 text-sm font-semibold text-black transition-opacity duration-300 hover:opacity-85 disabled:pointer-events-none disabled:opacity-40"
        >
          Solve
        </button>
      </div>
      <p className="mt-4 text-center text-sm text-neutral-400">Drag to spin it. Tap a tile to turn its row.</p>
    </div>
  );
}
