import { Component, Input } from '@angular/core';
import { ContainerComponent } from '../../../../shared/ui/container/container.component';
import { SectionHeadingComponent } from '../../../../shared/ui/section-heading/section-heading.component';
import { TextLinkComponent } from '../../../../shared/ui/text-link/text-link.component';

@Component({
  selector: 'app-editorial-feature',
  standalone: true,
  imports: [ContainerComponent, SectionHeadingComponent, TextLinkComponent],
  template: `
    <section id="models" class="bg-white py-12 sm:py-16 md:py-24 lg:py-32" aria-labelledby="feature-heading">
      <app-container>
        <app-section-heading title="Our View" />
        <div class="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">
          <div class="order-1 overflow-hidden md:order-none">
            <img
              [src]="imageUrl"
              [alt]="title"
              loading="lazy"
              class="aspect-[4/3] w-full object-cover sm:aspect-[3/2]"
            />
          </div>
          <div class="order-2 md:order-none">
            <h3
              id="feature-heading"
              class="font-serif text-xl leading-snug text-deep sm:text-2xl md:text-3xl lg:text-4xl"
            >
              {{ title }}
            </h3>
            <p class="mt-4 text-base leading-relaxed text-ink sm:mt-6 sm:text-lg">{{ excerpt }}</p>
            <div class="mt-6 sm:mt-8">
              <app-text-link [href]="href" label="Read the full article" />
            </div>
          </div>
        </div>
      </app-container>
    </section>
  `,
})
export class EditorialFeatureComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) excerpt!: string;
  @Input({ required: true }) href!: string;
  @Input({ required: true }) imageUrl!: string;
}
