import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

interface SkillCategory {
  name: string;
  icon: string;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    name: 'LLMs & AI Models',
    icon: 'sparkles',
    skills: ['OpenAI GPT-4o', 'Claude (Anthropic)', 'Groq LLM', 'Prompt Engineering', 'Tool Use / Function Calling'],
  },
  {
    name: 'AI Frameworks',
    icon: 'layers',
    skills: ['Python', 'LangChain', 'LangGraph', 'RAG Systems', 'Agentic AI', 'HuggingFace', 'Sentence Transformers'],
  },
  {
    name: 'Vector & Data',
    icon: 'database',
    skills: ['Pinecone', 'ChromaDB', 'Vector Embeddings', 'SQLite', 'PostgreSQL', 'Mongoose'],
  },
  {
    name: 'Dev Tools',
    icon: 'terminal',
    skills: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'Docker', 'Git', 'GitHub Actions'],
  },
];

@Component({
  selector: 'app-skills-proficiency',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="border-t border-b border-border divide-y">
      @for (cat of categories; track cat.name) {
        <div class="py-5 flex flex-col md:flex-row md:items-start gap-3 md:gap-8">
          <div class="flex items-center gap-2 md:w-44 shrink-0">
            <lucide-icon [name]="cat.icon" [size]="13" class="text-muted-foreground"></lucide-icon>
            <span class="font-mono text-xs text-muted-foreground tracking-wide uppercase">{{ cat.name }}</span>
          </div>
          <div class="flex flex-wrap gap-2">
            @for (skill of cat.skills; track skill) {
              <span class="font-mono text-xs px-2 py-1 bg-muted text-foreground hover:bg-foreground hover:text-background transition-colors duration-200 cursor-default">
                {{ skill }}
              </span>
            }
          </div>
        </div>
      }
    </div>
  `,
})
export class SkillsProficiencyComponent {
  categories = SKILL_CATEGORIES;
}
