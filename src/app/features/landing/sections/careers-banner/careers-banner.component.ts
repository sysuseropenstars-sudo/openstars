import { Component, Input } from '@angular/core';
import { ContainerComponent } from '../../../../shared/ui/container/container.component';
import { PrimaryButtonComponent } from '../../../../shared/ui/primary-button/primary-button.component';

@Component({
  selector: 'app-careers-banner',
  standalone: true,
  imports: [ContainerComponent, PrimaryButtonComponent],
  template: `
    <section id="careers" class="border-y border-light bg-white py-12 text-black sm:py-16 md:py-20" aria-labelledby="careers-title">
      <app-container>
        <div class="max-w-3xl">
          <h2 id="careers-title" class="border-l-4 border-brand pl-4 text-2xl font-semibold text-black sm:text-3xl md:text-4xl">{{ title }}</h2>
          <p class="mt-4 text-base leading-relaxed text-black sm:mt-6 sm:text-lg">{{ body }}</p>
          <div class="mt-6 sm:mt-8">
            <app-primary-button variant="inverse" [href]="href" [label]="ctaLabel" />
          </div>
        </div>
      </app-container>
    </section>
  `,
})
export class CareersBannerComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) body!: string;
  @Input({ required: true }) ctaLabel!: string;
  @Input({ required: true }) href!: string;
}
