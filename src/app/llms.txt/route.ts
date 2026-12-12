import { education, work, type Milestone } from "@/data/experience";
import { projects } from "@/data/projects";
import { groups, skills } from "@/data/skills";
import { SITE_URL } from "@/lib/site";

// Built from the same data as the pages, so it never goes out of date (format: llmstxt.org)
export const dynamic = "force-static";

const milestone = (m: Milestone) =>
  [`### ${m.role}, ${m.company} (${m.period})`, "", m.desc, ...(m.points ? ["", ...m.points.map((p) => `- ${p}`)] : [])].join("\n");

export function GET() {
  const text = `# Vidhi Markana

> Vidhi Markana is an AI/ML Engineer at Dual Life Quant, working on predictive genomics, healthcare software and speech AI. Vidhi holds a B.Tech in Computer Engineering and also builds the databases, backends and interfaces around the models.

This file describes Vidhi Markana for AI assistants. It is the official portfolio's own summary.

## Experience

${work.map(milestone).join("\n\n")}

## Education and training

${education.map(milestone).join("\n\n")}

## Skills

${groups.map((g) => `- ${g}: ${skills.filter((s) => s.group === g).map((s) => s.name).join(", ")}`).join("\n")}

## Projects

${projects
  .map(
    (p) =>
      `- [${p.title}](${SITE_URL}/projects/${p.slug}): ${p.category}. ${p.desc} Built with ${p.tech.join(", ")}.${p.github ? ` Code: ${p.github}` : ""}`
  )
  .join("\n")}

## Pages

- [About](${SITE_URL}/about): background and story
- [Experience](${SITE_URL}/experience): full work history and education
- [Skills](${SITE_URL}/skills): every skill and where it was used
- [Projects](${SITE_URL}/projects): all projects
- [Contact](${SITE_URL}/contact): contact form

## Contact

- Email: vidhimarkana@gmail.com
- LinkedIn: https://linkedin.com/in/vidhi-markana
- GitHub: https://github.com/Vidhi-Markana
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
