import { Component, signal, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { ThemeToggleComponent } from '../../shared/components/theme-toggle/theme-toggle.component';
import { ScrollProgressComponent } from '../../shared/components/scroll-progress/scroll-progress.component';
import { ParticleBackgroundComponent } from '../../shared/components/particle-background/particle-background.component';
import { AiIntroComponent } from '../../shared/components/ai-intro/ai-intro.component';
import { SkillsProficiencyComponent } from './components/skills-proficiency/skills-proficiency.component';
import { ContactFormComponent } from './components/contact-form/contact-form.component';

const PROJECTS: {
  title: string; index: string; description: string;
  tech: string[]; github: string; live: string | null; image: string;
}[] = [
  {
    title: 'Codebase Assistant',
    index: '01',
    description: 'An AI-powered web application enabling users to upload GitHub repositories or ZIP files and ask natural language questions about codebases. The agent performs semantic search, reads files, executes code, and generates suggestions — all grounded in the actual source code.',
    tech: ['Angular', 'Node.js', 'TypeScript', 'OpenAI GPT-4o', 'Pinecone', 'Express.js', 'Tailwind CSS'],
    github: 'https://github.com/tarun-gurugubelli/codebase-assistant',
    live: 'https://codeassist.tarun.win',
    image: '/codebase-assistant.svg',
  },
  {
    title: 'Self Healing RAG',
    index: '02',
    description: 'A RAG system that intelligently detects and corrects flawed responses by automatically rewriting queries and re-retrieving documents up to 3 times — eliminating hallucinations through continuous quality evaluation using LLM-based grading.',
    tech: ['Python', 'LangChain', 'LangGraph', 'ChromaDB', 'Groq', 'HuggingFace', 'Sentence Transformers'],
    github: 'https://github.com/tarun-gurugubelli/self-healing-rag',
    live: null,
    image: '/self-healing-rag.svg',
  },
  {
    title: 'Dev-Ops Portfolio',
    index: '03',
    description: 'A static web application collecting DevOps learning resources in one place — organized modules, interactive FAQs, OS-specific installation guides, and command cheatsheets for practical learning.',
    tech: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS', 'Radix UI', 'GitHub Actions'],
    github: 'https://github.com/tarun-gurugubelli/devops-portfolio',
    live: 'https://devops.tarun.win',
    image: '/devops-portfolio.svg',
  },
];

const EXPERIENCE = [
  {
    title: 'AI Engineer & Full-Stack Developer',
    role: 'Technology Analyst',
    company: 'Infosys Ltd.',
    period: '2025 – Present',
    description: 'Building AI-powered applications and integrating LLMs into enterprise products. Designing agentic systems with tool use, RAG pipelines, and semantic search — while leading full-stack development with Angular and Node.js.',
  },
  {
    title: 'Full Stack Developer',
    role: 'Senior Systems Engineer',
    company: 'Infosys Ltd.',
    period: '2023 – 2024',
    description: 'Led full-stack development efforts using Angular and Node.js, integrating REST APIs and ensuring responsive, accessible UI/UX across platforms. Actively contributed to Agile processes and mentoring.',
  },
  {
    title: 'Angular Developer',
    role: 'Systems Engineer',
    company: 'Infosys Ltd.',
    period: '2021 – 2023',
    description: 'Built and maintained robust web applications with a focus on frontend responsiveness and backend reliability. Ensured smooth delivery through Agile practices, API integrations, and performance optimization.',
  },
];

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [
    CommonModule,
    LucideAngularModule,
    ThemeToggleComponent,
    ScrollProgressComponent,
    ParticleBackgroundComponent,
    AiIntroComponent,
    SkillsProficiencyComponent,
    ContactFormComponent,
  ],
  templateUrl: './portfolio.component.html',
})
export class PortfolioComponent {
  isMobileMenuOpen = signal(false);
  isScrolled = signal(false);

  projects = PROJECTS;
  experience = EXPERIENCE;
  currentYear = new Date().getFullYear();

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMenu(): void {
    this.isMobileMenuOpen.update(v => !v);
  }

  closeMenu(): void {
    this.isMobileMenuOpen.set(false);
  }

  scrollTo(id: string): void {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    this.closeMenu();
  }
}
