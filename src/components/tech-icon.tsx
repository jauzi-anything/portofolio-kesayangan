import type { IconType } from "react-icons";
import {
  SiCloudflare,
  SiCss,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiInertia,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNumba,
  SiNvidia,
  SiOnnx,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiPwa,
  SiPython,
  SiRailway,
  SiReact,
  SiTailwindcss,
  SiTraefikproxy,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
  SiYolo,
} from "react-icons/si";
import { Code2 } from "lucide-react";

const icons: Record<string, IconType> = {
  React: SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  JavaScript: SiJavascript,
  "Tailwind CSS": SiTailwindcss,
  "HTML/CSS": SiCss,
  Laravel: SiLaravel,
  "Inertia.js": SiInertia,
  PHP: SiPhp,
  Prisma: SiPrisma,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  Docker: SiDocker,
  Nginx: SiNginx,
  Traefik: SiTraefikproxy,
  Cloudflare: SiCloudflare,
  Vercel: SiVercel,
  Railway: SiRailway,
  "GitHub Actions": SiGithubactions,
  Vite: SiVite,
  Vitest: SiVitest,
  PWA: SiPwa,
  Git: SiGit,
  Python: SiPython,
  YOLO: SiYolo,
  TensorRT: SiNvidia,
  "ONNX Runtime": SiOnnx,
  Numba: SiNumba,
  "NVIDIA Jetson": SiNvidia,
};

export function TechIcon({ name, className }: { name: string; className?: string }) {
  // "Laravel 12" and "React 18" share the icon of the unversioned name.
  const Icon = icons[name] ?? icons[name.replace(/\s+v?\d+(\.\d+)*$/i, "")];
  if (!Icon) return <Code2 className={className} aria-hidden />;
  return <Icon className={className} aria-hidden />;
}
