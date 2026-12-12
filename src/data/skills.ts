import { projects } from "./projects";

export const groups = ["AI and ML", "Backend", "Frontend", "Data", "Hardware", "Tools"] as const;
export type Group = (typeof groups)[number];

export interface Skill {
  name: string;
  group: Group;
  usedIn: { label: string; href: string }[];
}

const dualLife = { label: "Dual Life Quant", href: "/experience" };
const picode = { label: "Picode Infotech", href: "/experience" };
const thisSite = { label: "This website", href: "/" };

/** Projects are found through their `tech` list; `extra` adds jobs and this site. */
function skill(name: string, group: Group, extra: Skill["usedIn"] = []): Skill {
  const inProjects = projects
    .filter((p) => p.tech.includes(name))
    .map((p) => ({ label: p.title, href: `/projects/${p.slug}` }));
  return { name, group, usedIn: [...inProjects, ...extra] };
}

export const skills: Skill[] = [
  skill("Python", "AI and ML"),
  skill("Machine learning", "AI and ML", [dualLife]),
  skill("Speech-to-text", "AI and ML", [dualLife]),
  skill("LLM", "AI and ML"),
  skill("NLP", "AI and ML"),
  skill("PyTorch", "AI and ML"),
  skill("Whisper", "AI and ML"),
  skill("MusicGen", "AI and ML"),
  skill("Librosa", "AI and ML"),
  skill("Gradio", "AI and ML"),
  skill("FastAPI", "Backend"),
  skill("Django", "Backend", [picode]),
  skill("Flask", "Backend", [picode]),
  skill("Bottle", "Backend", [picode]),
  skill("Node.js", "Backend"),
  skill("Express", "Backend"),
  skill("React", "Frontend", [thisSite]),
  skill("Next.js", "Frontend", [thisSite]),
  skill("TypeScript", "Frontend", [thisSite]),
  skill("JavaScript", "Frontend", [picode]),
  skill("Tailwind CSS", "Frontend", [thisSite]),
  skill("MongoDB", "Data"),
  skill("SQL", "Data"),
  skill("Database design", "Data", [dualLife, picode]),
  skill("ESP32", "Hardware"),
  skill("Arduino", "Hardware"),
  skill("C++", "Hardware"),
  skill("Git", "Tools"),
  skill("Docker", "Tools"),
  skill("Linux", "Tools"),
];
