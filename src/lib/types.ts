export interface SkillGroup {
  label: string;
  tools: string[];
}

export interface ProjectMedia {
  kind: "screenshot" | "diagram" | "video";
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  poster?: string;
}

export interface ProjectProof {
  label: string;
  call: string;
  key: string;
  value: string;
  explanation: string;
}

export interface ProjectCardContent {
  title: string;
  lead: string;
  stack: string;
  context?: string;
  image?: { src: string; alt: string; width: number; height: number };
  proof?: ProjectProof[];
}

export interface Project {
  id: string;
  role: string;
  year?: string;
  stack: string[];
  problem: string;
  contribution: string;
  decisions: string[];
  outcome: string;
  media: ProjectMedia[];
  githubUrl?: string;
  featured?: boolean;
  card: ProjectCardContent;
}

export interface BackgroundItem {
  title: string;
  organization: string;
  period: string;
  note: string;
}

export interface ContactInfo {
  headline: string;
  details: string;
  email: string;
  linkedin: string;
  github: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  description: string;
  goal: string;
}
