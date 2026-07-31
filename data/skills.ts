import type { SkillCategory } from "@/types/skill";

/**
 * Grouped by category so the Skills section never reads as a flat
 * wall of badges. Add a new category by pushing a new object here.
 */

export const skillCategories: SkillCategory[] = [
  {
    category: "Cloud Platforms",
    skills: [
      { name: "Amazon Web Services ", icon: "Cloud" }
    ]
  },

  {
    category: "DevOps & Automation",
    skills: [
      { name: "Docker", icon: "Blocks" },
      { name: "Jenkins", icon: "Workflow" },
      { name: "GitHub Actions", icon: "GitBranch" },
      { name: "Terraform", icon: "Layers" },
      { name: "CI/CD", icon: "Workflow" }
    ]
  },

  {
    category: "Operating Systems",
    skills: [
      { name: "Ubuntu", icon: "Terminal" },
      { name: "Amazon Linux", icon: "Terminal" }
    ]
  },

  {
    category: "Programming Languages",
    skills: [
      { name: "Python", icon: "Code2" },
      { name: "JavaScript", icon: "Braces" },
      { name: "HTML", icon: "FileCode2" },
      { name: "CSS", icon: "FileCode2" }
    ]
  },

  {
    category: "Frameworks & APIs",
    skills: [
      { name: "Flask", icon: "Server" },
      { name: "REST APIs", icon: "Globe" }
    ]
  },

  {
    category: "Databases",
    skills: [
      { name: "MySQL", icon: "Database" },
      { name: "MongoDB", icon: "Database" }
    ]
  },

  {
    category: "AI & Machine Learning",
    skills: [
      { name: "Machine Learning", icon: "BrainCircuit" },
      { name: "LangChain", icon: "BrainCircuit" },
      { name: "Retrieval-Augmented Generation (RAG)", icon: "BrainCircuit" },
      { name: "Prompt Engineering", icon: "BrainCircuit" }
    ]
  },

  {
    category: "Version Control & Tools",
    skills: [
      { name: "Git", icon: "GitBranch" },
      { name: "GitHub", icon: "GitBranch" },
      { name: "VS Code", icon: "Code2" },
      { name: "Postman", icon: "Globe" }
    ]
  }
];