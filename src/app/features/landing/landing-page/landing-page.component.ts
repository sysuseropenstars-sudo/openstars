import { Component } from '@angular/core';
import { LANDING_CONTENT } from '../../../data/landing-content';
import { CareersBannerComponent } from '../sections/careers-banner/careers-banner.component';
import { ConnectSectionComponent } from '../sections/connect-section/connect-section.component';
import { EditorialFeatureComponent } from '../sections/editorial-feature/editorial-feature.component';
import { ImpactSectionComponent } from '../sections/impact-section/impact-section.component';
import { LocationsSectionComponent } from '../sections/locations-section/locations-section.component';
import { RegionalHeroComponent } from '../sections/regional-hero/regional-hero.component';
import { ResearchCollectionComponent } from '../sections/research-collection/research-collection.component';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [
    RegionalHeroComponent,
    ResearchCollectionComponent,
    EditorialFeatureComponent,
    ImpactSectionComponent,
    CareersBannerComponent,
    LocationsSectionComponent,
    ConnectSectionComponent,
  ],
  template: `
    <main id="main-content">
      <app-regional-hero
        [eyebrow]="content.hero.eyebrow"
        [title]="content.hero.title"
        [lead]="content.hero.lead"
        [backgroundImageUrl]="content.hero.backgroundImageUrl"
      />
      <app-research-collection [cards]="content.researchCards" />
      <app-editorial-feature
        [title]="content.featuredArticle.title"
        [excerpt]="content.featuredArticle.excerpt"
        [href]="content.featuredArticle.href"
        [imageUrl]="content.featuredArticle.imageUrl"
      />
      <app-impact-section
        [eyebrow]="content.impact.eyebrow"
        [title]="content.impact.title"
        [body]="content.impact.body"
        [href]="content.impact.href"
      />
      <app-careers-banner
        [title]="content.careers.title"
        [body]="content.careers.body"
        [ctaLabel]="content.careers.ctaLabel"
        [href]="content.careers.href"
      />
      <app-locations-section [locations]="content.locations" />
      <app-connect-section
        [title]="content.connect.title"
        [socialLinks]="content.connect.socialLinks"
      />
    </main>
  `,
})
export class LandingPageComponent {
  readonly content = LANDING_CONTENT;
}
