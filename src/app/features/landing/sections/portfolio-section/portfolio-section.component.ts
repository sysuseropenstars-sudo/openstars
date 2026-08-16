import { Component, Input } from '@angular/core';
import { PortfolioItem } from '../../../../data/landing-content';
import { ContainerComponent } from '../../../../shared/ui/container/container.component';
import { PortfolioCardComponent } from '../../../../shared/ui/portfolio-card/portfolio-card.component';
import { SectionHeadingComponent } from '../../../../shared/ui/section-heading/section-heading.component';

@Component({
  selector: 'app-portfolio-section',
  standalone: true,
  imports: [ContainerComponent, SectionHeadingComponent, PortfolioCardComponent],
  template: `
    <section id="portfolio" class="bg-light py-12 sm:py-16 md:py-24 lg:py-32" aria-labelledby="portfolio-heading">
      <app-container>
        <app-section-heading
          headingId="portfolio-heading"
          title="Our Portfolio"
          subtitle="Products and platforms built by OpenStars to deliver applied AI solutions for real-world challenges."
        />
        <div class="grid grid-cols-1 gap-8 sm:max-w-lg">
          @for (item of items; track item.name) {
            <app-portfolio-card
              [name]="item.name"
              [description]="item.description"
              [href]="item.href"
              [logoUrl]="item.logoUrl"
            />
          }
        </div>
      </app-container>
    </section>
  `,
})
export class PortfolioSectionComponent {
  @Input({ required: true }) items!: PortfolioItem[];
}
