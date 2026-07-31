export interface Skill {
  name: string;
  /** lucide-react icon name, resolved by TechIcon at render time */
  icon?: string;
}

export interface SkillCategory {
  /** e.g. "Cloud Platforms", "Automation & IaC", "Languages" */
  category: string;
  skills: Skill[];
}
