import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { map } from 'rxjs';
import { COMPANY, storyBySlug } from '../../data/site-content';
import { ContainerComponent } from '../../shared/ui/container/container.component';

@Component({
  selector: 'app-story-page',
  standalone: true,
  imports: [RouterLink, ContainerComponent],
  template: `
    @if (story(); as story) {
      <article>
        <header class="relative min-h-[18rem] overflow-hidden bg-deep text-white sm:min-h-[22rem]">
          <img
            [src]="story.image"
            [alt]="story.title"
            class="absolute inset-0 z-0 h-full w-full object-cover"
          />
          <div class="absolute inset-0 z-10 bg-gradient-to-t from-black/80 via-black/45 to-black/25"></div>
          <app-container className="relative z-20 flex min-h-[18rem] items-end sm:min-h-[22rem]">
            <div class="max-w-3xl py-8 sm:py-10">
              <a routerLink="/" class="text-xs font-semibold uppercase tracking-widest text-brand">{{ story.kind }}</a>
              <h1 class="mt-2 font-serif text-3xl leading-tight sm:text-4xl">{{ story.title }}</h1>
              <p class="mt-3 text-base leading-7 text-white/85 sm:text-lg">{{ story.imageLine }}</p>
            </div>
          </app-container>
        </header>
        <app-container>
          <div class="max-w-3xl pb-10 pt-5 sm:pt-6">
            @for (block of story.blocks; track $index) {
              <section class="mt-6 space-y-3 first:mt-0">
                @if (block.heading) {
                  <h2 class="font-serif text-xl leading-snug text-deep sm:text-2xl">{{ block.heading }}</h2>
                }
                @for (paragraph of block.paragraphs ?? []; track paragraph) {
                  <p class="text-base leading-7 text-ink">{{ paragraph }}</p>
                }
                @if (block.list?.length) {
                  <ul class="list-disc space-y-1.5 pl-5 text-base leading-7 text-ink">
                    @for (item of block.list; track item) {
                      <li>{{ item }}</li>
                    }
                  </ul>
                }
                @if (block.links?.length) {
                  <div class="flex flex-wrap gap-4">
                    @for (link of block.links; track link.label) {
                      @if (link.routerLink) {
                        <a [routerLink]="link.routerLink" class="text-sm font-medium text-brand">{{ link.label }}</a>
                      }
                    }
                  </div>
                }
              </section>
            }
          </div>
        </app-container>
      </article>
    } @else {
      <app-container>
        <div class="py-20">
          <h1 class="font-serif text-3xl">This story is not in the brief.</h1>
          <a routerLink="/" class="mt-6 inline-flex text-brand">Back home</a>
        </div>
      </app-container>
    }
  `,
})
export class StoryPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')), {
    initialValue: '',
  });
  readonly story = computed(() => storyBySlug(this.slug()));

  constructor() {
    effect(() => {
      const story = this.story();
      this.title.setTitle(story ? `${story.title} | ${COMPANY.legalName}` : COMPANY.legalName);
    });
  }
}
