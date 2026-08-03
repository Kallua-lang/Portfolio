export interface Project {
  id: string;
  title: string;
  description: string;
  detailedDescription?: string;
  image: string;
  tags: string[];
  category: 'AI/ML' | 'Systems' | 'Web';
  githubUrl?: string;
  liveUrl?: string;
  codeSnippet?: string;
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: { name: string; level?: string; note?: string }[];
}

export interface Milestone {
  period: string;
  title: string;
  description: string;
  highlightColor: string;
  details?: string[];
}

export interface TerminalLog {
  type: 'input' | 'output' | 'error' | 'success' | 'system';
  content: string;
}
