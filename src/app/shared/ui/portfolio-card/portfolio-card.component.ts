import { Component, Input } from '@angular/core';
import { TextLinkComponent } from '../text-link/text-link.component';

@Component({
  selector: 'app-portfolio-card',
  standalone: true,
  imports: [TextLinkComponent],
  template: `
    <article class="flex h-full flex-col rounded-sm border border-light bg-white p-6 sm:p-8">
      <a
        [href]="href"
        target="_blank"
        rel="noopener noreferrer"
        class="mb-6 flex min-h-[120px] items-center justify-center rounded-sm bg-white p-4"
      >
        <img [src]="logoUrl" [alt]="name" class="max-h-16 w-auto object-contain sm:max-h-20" />
      </a>
      <h3 class="mb-3 font-serif text-xl text-deep sm:text-2xl">
        <a [href]="href" target="_blank" rel="noopener noreferrer" class="hover:text-brand">{{ name }}</a>
      </h3>
      <p class="mb-6 flex-grow text-base leading-relaxed text-ink">{{ description }}</p>
      <app-text-link [href]="href" label="Visit website" [external]="true" />
    </article>
  `,
})
export class PortfolioCardComponent {
  @Input({ required: true }) name!: string;
  @Input({ required: true }) description!: string;
  @Input({ required: true }) href!: string;
  @Input({ required: true }) logoUrl!: string;
}
