export type Face = "front" | "right" | "back" | "left" | "top" | "bottom";

export interface Tile {
  name: string;
  level: string;
  /** A brand logo from ./logos, or one of the generic icons in SkillCube. */
  icon: string;
}

/**
 * The solved cube has one skill group per long edge: two small cubes, one behind the other,
 * sharing a colour. `x` and `y` say which edge (-1 left / top, 1 right / bottom).
 */
export interface SkillGroup {
  title: string;
  color: string;
  x: -1 | 1;
  y: -1 | 1;
  near: Partial<Record<Face, Tile>>;
  far: Partial<Record<Face, Tile>>;
}

const tile = (name: string, level: string, icon: string): Tile => ({ name, level, icon });

export const skillGroups: SkillGroup[] = [
  {
    title: "AI and data",
    color: "#f59e0b",
    x: -1,
    y: -1,
    near: {
      front: tile("Python", "92%", "python"),
      left: tile("FastAPI", "83%", "fastapi"),
      top: tile("PyTorch", "88%", "pytorch"),
    },
    far: {
      back: tile("ML Core", "86%", "brain"),
      left: tile("Algorithms", "82%", "flow"),
      top: tile("Analytics", "84%", "chart"),
    },
  },
  {
    title: "Frontend",
    color: "#22d3ee",
    x: 1,
    y: -1,
    near: {
      front: tile("React", "88%", "react"),
      right: tile("TypeScript", "84%", "typescript"),
      top: tile("JavaScript", "90%", "javascript"),
    },
    far: {
      back: tile("Next.js", "85%", "nextdotjs"),
      right: tile("Tailwind", "90%", "tailwindcss"),
      top: tile("Web API", "92%", "globe"),
    },
  },
  {
    title: "Backend and tools",
    color: "#10b981",
    x: -1,
    y: 1,
    near: {
      front: tile("Node.js", "82%", "nodedotjs"),
      left: tile("Docker", "78%", "docker"),
      bottom: tile("Linux", "80%", "linux"),
    },
    far: {
      back: tile("Git", "85%", "git"),
      left: tile("Express", "80%", "express"),
      bottom: tile("Bash", "78%", "gnubash"),
    },
  },
  {
    title: "Databases and IoT",
    color: "#8b5cf6",
    x: 1,
    y: 1,
    near: {
      front: tile("MongoDB", "80%", "mongodb"),
      right: tile("SQL", "81%", "database"),
      bottom: tile("C++", "76%", "cplusplus"),
    },
    far: {
      back: tile("ESP32", "82%", "espressif"),
      right: tile("Arduino", "80%", "arduino"),
      bottom: tile("Sensors", "85%", "sensor"),
    },
  },
];
