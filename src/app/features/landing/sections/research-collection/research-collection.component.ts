import { Component, Input } from '@angular/core';
import { ArticleCard } from '../../../../data/landing-content';
import { ArticleCardComponent } from '../../../../shared/ui/article-card/article-card.component';
import { ContainerComponent } from '../../../../shared/ui/container/container.component';
import { SectionHeadingComponent } from '../../../../shared/ui/section-heading/section-heading.component';

@Component({
  selector: 'app-research-collection',
  standalone: true,
  imports: [ContainerComponent, SectionHeadingComponent, ArticleCardComponent],
  template: `
    <section id="research" class="bg-light py-12 sm:py-16 md:py-24 lg:py-32" aria-labelledby="research-heading">
      <app-container>
        <app-section-heading
          headingId="research-heading"
          title="Latest Research"
          subtitle="Explore our newest papers, model releases, and benchmark results shaping the future of AI."
        />
        <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          @for (card of cards; track card.title) {
            <app-article-card
              [category]="card.category"
              [title]="card.title"
              [href]="card.href"
              [imageUrl]="card.imageUrl"
            />
          }
        </div>
      </app-container>
    </section>
  `,
})
export class ResearchCollectionComponent {
  @Input({ required: true }) cards!: ArticleCard[];
}
