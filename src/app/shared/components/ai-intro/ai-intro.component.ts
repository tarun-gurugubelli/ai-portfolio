import { Component, signal, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

interface BootLine {
  text: string;
  visible: boolean;
  done: boolean;
}

@Component({
  selector: 'app-ai-intro',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (visible()) {
      <div
        class="fixed inset-0 z-50 flex items-center justify-center bg-foreground"
        [style.opacity]="fading() ? '0' : '1'"
        style="transition: opacity 0.8s ease"
      >
        <div class="w-full max-w-md mx-6">
          <!-- Terminal window chrome -->
          <div class="flex items-center gap-2 bg-foreground px-4 py-2.5 border border-background/15 rounded-t-md">
            <div class="w-2.5 h-2.5 rounded-full bg-background/20"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-background/20"></div>
            <div class="w-2.5 h-2.5 rounded-full bg-background/20"></div>
            <span class="ml-3 font-mono text-[10px] tracking-[0.25em] text-background/40 uppercase">portfolio.init</span>
          </div>

          <!-- Terminal body -->
          <div class="bg-foreground border-x border-b border-background/15 rounded-b-md px-5 py-5 min-h-[200px]">
            <div class="font-mono text-xs space-y-2.5">
              @for (line of lines(); track line.text) {
                @if (line.visible) {
                  <div class="flex items-center justify-between gap-4 animate-in fade-in duration-200">
                    <span class="text-background/60">
                      <span class="text-background/30 mr-2 select-none">$</span>{{ line.text
                      }}<span *ngIf="!line.done" class="ml-0.5 text-background/80 animate-pulse">▋</span>
                    </span>
                    @if (line.done) {
                      <span class="shrink-0 text-background/40 animate-in fade-in duration-150">[ OK ]</span>
                    }
                  </div>
                }
              }

              @if (ready()) {
                <div class="pt-1 border-t border-background/10 animate-in fade-in duration-300">
                  <span class="text-background/30 mr-2 select-none">$</span>
                  <span class="text-background/90">All systems operational. Launching...</span>
                  <span class="ml-0.5 text-background/80 animate-pulse">▋</span>
                </div>
              }
            </div>
          </div>
        </div>
      </div>
    }
  `,
})
export class AiIntroComponent implements OnInit, OnDestroy {
  visible = signal(true);
  fading = signal(false);
  ready = signal(false);

  lines = signal<BootLine[]>([
    { text: 'Loading language model...', visible: false, done: false },
    { text: 'Indexing knowledge base...', visible: false, done: false },
    { text: 'Spawning agent runtime...', visible: false, done: false },
    { text: 'Calibrating embeddings...', visible: false, done: false },
  ]);

  private handles: ReturnType<typeof setTimeout>[] = [];

  ngOnInit(): void {
    this.schedule();
  }

  ngOnDestroy(): void {
    this.handles.forEach(clearTimeout);
  }

  private t(fn: () => void, ms: number) {
    this.handles.push(setTimeout(fn, ms));
  }

  private schedule(): void {
    const gap = 650;

    this.lines().forEach((_, i) => {
      const show = 250 + i * gap;
      const done = show + 380;

      this.t(() => this.updateLine(i, { visible: true }), show);
      this.t(() => this.updateLine(i, { done: true }), done);
    });

    const last = 250 + (this.lines().length - 1) * gap + 380;

    this.t(() => this.ready.set(true), last + 200);
    this.t(() => this.fading.set(true), last + 950);
    this.t(() => this.visible.set(false), last + 1800);
  }

  private updateLine(i: number, patch: Partial<BootLine>) {
    this.lines.update(prev =>
      prev.map((l, idx) => (idx === i ? { ...l, ...patch } : l))
    );
  }
}
