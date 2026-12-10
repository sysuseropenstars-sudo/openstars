import { Component, Input } from '@angular/core';
import { ContainerComponent } from '../../../../shared/ui/container/container.component';

@Component({
  selector: 'app-regional-hero',
  standalone: true,
  imports: [ContainerComponent],
  template: `
    <section
      class="hero-full-viewport relative flex items-center overflow-hidden bg-deep"
      aria-labelledby="hero-title"
    >
      <!-- Gradient base -->
      <div
        class="absolute inset-0 bg-gradient-to-br from-deep via-zinc-900 to-zinc-800"
        aria-hidden="true"
      ></div>

      <!-- Decorative curved lines -->
      <svg
        class="pointer-events-none absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path d="M0,80 Q360,200 720,120 T1440,80" fill="none" stroke="white" stroke-width="1" />
        <path d="M0,140 Q360,260 720,180 T1440,140" fill="none" stroke="white" stroke-width="1" />
        <path d="M0,200 Q360,320 720,240 T1440,200" fill="none" stroke="white" stroke-width="1" />
        <path d="M0,260 Q360,380 720,300 T1440,260" fill="none" stroke="white" stroke-width="1" />
        <path d="M0,320 Q360,440 720,360 T1440,320" fill="none" stroke="white" stroke-width="1" />
        <path d="M0,380 Q360,500 720,420 T1440,380" fill="none" stroke="white" stroke-width="0.75" />
      </svg>

      <!-- Background image (faded on right) -->
      <div class="absolute inset-0" aria-hidden="true">
        <img
          [src]="backgroundImageUrl"
          alt=""
          class="hero-bg-image absolute right-0 top-0 h-full w-full object-cover sm:w-3/4 md:w-2/3 lg:w-1/2"
        />
      </div>

      <!-- Content -->
      <app-container className="relative z-10 w-full">
        <div class="py-8 sm:py-10">
          <p class="mb-2 text-sm font-medium uppercase tracking-widest text-brand sm:mb-3">{{ eyebrow }}</p>
          <h1
            id="hero-title"
            class="font-serif text-3xl leading-tight text-white xs:text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {{ title }}
          </h1>
          <div class="mt-6 max-w-2xl space-y-4 sm:mt-8 sm:space-y-5">
            @for (paragraph of lead; track paragraph) {
              <p class="text-base leading-relaxed text-white/90 sm:text-lg md:text-xl">
                {{ paragraph }}
              </p>
            }
          </div>
        </div>
      </app-container>
    </section>
  `,
})
export class RegionalHeroComponent {
  @Input({ required: true }) eyebrow!: string;
  @Input({ required: true }) title!: string;
  @Input({ required: true }) lead!: string[];
  @Input({ required: true }) backgroundImageUrl!: string;
}
