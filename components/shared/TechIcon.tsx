import {
  Blocks,
  Braces,
  BrainCircuit,
  Circle,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Briefcase,
  Mail,
  Globe,
  Layers,
  LayoutDashboard,
  Server,
  Shield,
  Terminal,
  Workflow,
  type LucideIcon,
  type LucideProps,
} from "lucide-react";

interface TechIconProps extends LucideProps {
  /** Name of a lucide-react icon, e.g. "Cloud", "Github", "Terminal" */
  name?: string;
}

const techIcons: Record<string, LucideIcon> = {
  Blocks,
  Braces,
  BrainCircuit,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github: GitBranch,
  Linkedin: Briefcase,
  Mail,
  Globe,
  Layers,
  LayoutDashboard,
  Server,
  Shield,
  Terminal,
  Workflow,
};

/**
 * Lets data files reference icons by plain string (so data/*.ts never
 * imports React components) while still rendering a real lucide icon.
 * Falls back to a neutral dot if the name doesn't resolve, so a typo
 * in data never breaks the build.
 */
export function TechIcon({ name, ...props }: TechIconProps) {
  const Icon = name ? techIcons[name] ?? Circle : Circle;

  return <Icon aria-hidden="true" {...props} />;
}
