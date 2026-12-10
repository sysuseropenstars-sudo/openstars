import { Component, Input } from '@angular/core';
import { TextLinkComponent } from '../text-link/text-link.component';

@Component({
  selector: 'app-article-card',
  standalone: true,
  imports: [TextLinkComponent],
  template: `
    <article class="group flex h-full flex-col">
      <a [href]="href" class="mb-3 block overflow-hidden sm:mb-4">
        <img
          [src]="imageUrl"
          [alt]="title"
          loading="lazy"
          class="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </a>
      <p class="mb-2 text-[11px] font-medium uppercase tracking-widest text-mid sm:text-xs">{{ category }}</p>
      <h3 class="mb-3 font-serif text-lg leading-snug text-deep sm:text-xl md:text-2xl">
        <a [href]="href" class="hover:text-brand">{{ title }}</a>
      </h3>
      <div class="mt-auto">
        <app-text-link [href]="href" label="Read more" />
      </div>
    </article>
  `,
})
export class ArticleCardComponent {
  @Input({ required: true }) category!: string;
  @Input({ required: true }) title!: string;
  @Input({ required: true }) href!: string;
  @Input({ required: true }) imageUrl!: string;
}
