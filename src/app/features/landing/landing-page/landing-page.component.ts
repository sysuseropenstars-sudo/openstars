import { Component } from '@angular/core';
import { LANDING_CONTENT } from '../../../data/landing-content';
import { CareersBannerComponent } from '../sections/careers-banner/careers-banner.component';
import { PortfolioSectionComponent } from '../sections/portfolio-section/portfolio-section.component';
import { RegionalHeroComponent } from '../sections/regional-hero/regional-hero.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [RegionalHeroComponent, PortfolioSectionComponent, CareersBannerComponent],
  template: `
    <main id="main-content">
      <app-regional-hero
        [eyebrow]="content.hero.eyebrow"
        [title]="content.hero.title"
        [lead]="content.hero.lead"
        [backgroundImageUrl]="content.hero.backgroundImageUrl"
      />
      <app-portfolio-section [items]="content.portfolio" />
      <app-careers-banner
        [title]="content.careers.title"
        [body]="content.careers.body"
        [ctaLabel]="content.careers.ctaLabel"
        [href]="content.careers.href"
      />
    </main>
  `,
})
export class LandingPageComponent {
  readonly content = LANDING_CONTENT;
}
