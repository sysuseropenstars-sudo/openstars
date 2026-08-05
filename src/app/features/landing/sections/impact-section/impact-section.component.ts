import { Component, Input } from '@angular/core';
import { ContainerComponent } from '../../../../shared/ui/container/container.component';
import { EyebrowLabelComponent } from '../../../../shared/ui/eyebrow-label/eyebrow-label.component';
import { TextLinkComponent } from '../../../../shared/ui/text-link/text-link.component';

@Component({
  selector: 'app-impact-section',
  standalone: true,
  imports: [ContainerComponent, EyebrowLabelComponent, TextLinkComponent],
  template: `
    <section id="safety" class="bg-light py-12 sm:py-16 md:py-24 lg:py-32" aria-labelledby="impact-title">
      <app-container>
        <app-eyebrow-label [label]="eyebrow" />
        <h2
          id="impact-title"
          class="max-w-3xl font-serif text-2xl leading-snug text-deep sm:text-3xl md:text-4xl"
        >
          {{ title }}
        </h2>
        <p class="mt-4 max-w-3xl text-base leading-relaxed text-ink sm:mt-6 sm:text-lg">{{ body }}</p>
        <div class="mt-6 sm:mt-8">
          <app-text-link [href]="href" label="Learn about our open research" />
        </div>
      </app-container>
    </section>
  `,
})
export class ImpactSectionComponent {
  @Input({ required: true }) eyebrow!: string;
  @Input({ required: true }) title!: string;
  @Input({ required: true }) body!: string;
  @Input({ required: true }) href!: string;
}
