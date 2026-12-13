import { Component, computed, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { COMPANY, ContentBlock, PAGES } from '../../data/site-content';

@Component({
  selector: 'app-careers-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="overflow-x-hidden bg-white text-black">
      <section class="relative min-h-[22rem] bg-black sm:min-h-[26rem] lg:min-h-[28rem]" aria-labelledby="careers-heading">
        <img
          [src]="page.image"
          alt=""
          class="absolute inset-0 h-full w-full object-cover object-[center_30%]"
        />
        <div class="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/35"></div>
        <div class="relative mx-auto flex min-h-[22rem] max-w-content-wide flex-col justify-start px-4 pb-28 pt-12 sm:min-h-[26rem] sm:px-6 sm:pb-32 sm:pt-14 lg:min-h-[28rem] lg:px-8 lg:pb-36 lg:pt-16">
          <p class="text-xs font-semibold uppercase tracking-[0.22em] text-white">{{ page.title }}</p>
          <h1 id="careers-heading" class="mt-4 max-w-3xl text-4xl font-semibold leading-[1.05] text-white sm:text-5xl lg:text-6xl">
            @for (line of headingLines; track line) {
              <span class="block">{{ line }}</span>
            }
          </h1>
          <button
            type="button"
            class="mt-8 inline-flex min-h-[48px] w-fit items-center gap-2 bg-brand px-5 text-sm font-medium text-white hover:bg-black"
            (click)="openSearch()"
          >
            Search Jobs
            <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
              <circle cx="11" cy="11" r="7" stroke-width="2"></circle>
              <path d="M20 20l-3.5-3.5" stroke-width="2" stroke-linecap="round"></path>
            </svg>
          </button>
        </div>
      </section>

      <section class="relative z-10 -mt-16 sm:-mt-20 lg:-mt-24" aria-label="Life at Openstars">
        <div class="mx-auto grid max-w-content-wide items-start gap-6 px-4 sm:px-6 md:grid-cols-12 md:gap-8 lg:px-8">
          <div class="relative md:col-span-7">
            <div
              class="pointer-events-none absolute bottom-0 left-0 z-20 h-16 w-12 -translate-x-2 translate-y-2 border-b-[10px] border-l-[10px] border-brand sm:h-24 sm:w-16 sm:-translate-x-3 sm:translate-y-3 sm:border-b-[12px] sm:border-l-[12px] lg:h-28 lg:w-20 lg:border-b-[14px] lg:border-l-[14px]"
              aria-hidden="true"
            ></div>
            <div class="relative z-10 bg-white px-6 py-8 shadow-[0_16px_40px_rgba(0,0,0,0.08)] sm:px-10 sm:py-12 lg:px-12">
              <div class="max-w-xl space-y-5">
                @for (paragraph of intro; track paragraph) {
                  <p class="text-base leading-7 text-black sm:text-lg sm:leading-8">{{ paragraph }}</p>
                }
              </div>
            </div>
          </div>

          <div class="relative md:col-span-5 md:mt-2">
            <div
              class="pointer-events-none absolute right-0 top-0 z-0 h-[calc(100%-1rem)] w-[calc(100%-0.75rem)] -translate-y-2 translate-x-2 border-r-[10px] border-t-[10px] border-brand sm:border-r-[12px] sm:border-t-[12px]"
              aria-hidden="true"
            ></div>
            <img
              [src]="sideImage"
              alt="Openstars colleagues in conversation"
              class="relative z-10 h-52 w-full object-cover sm:h-60 md:h-64 lg:h-72"
            />
          </div>
        </div>
      </section>

      <section id="job-search" class="scroll-mt-28 bg-white pb-16 pt-12 sm:pb-20 sm:pt-16" aria-labelledby="job-search-heading">
        <div class="mx-auto max-w-content-wide px-4 sm:px-6 lg:px-8">
          <div class="max-w-3xl lg:max-w-[58%]">
            <h2 id="job-search-heading" class="text-2xl font-semibold text-black sm:text-3xl">Search jobs</h2>
            <label class="mt-5 block" for="job-search-input">
              <span class="sr-only">Search jobs</span>
              <input
                id="job-search-input"
                type="search"
                [value]="query()"
                (input)="onQuery($event)"
                placeholder="Search careers"
                class="min-h-[48px] w-full border border-light px-4 text-base text-black outline-none focus:border-brand"
              />
            </label>

            @if (visibleSections().length) {
              <div class="mt-8 divide-y divide-light border-y border-light">
                @for (block of visibleSections(); track block.heading) {
                  <section class="py-6">
                    @if (block.heading) {
                      <h3 class="text-xl font-semibold text-black">{{ block.heading }}</h3>
                    }
                    @for (paragraph of block.paragraphs ?? []; track paragraph) {
                      <p class="mt-3 text-base leading-7 text-black">{{ paragraph }}</p>
                    }
                    @if (block.links?.length) {
                      <div class="mt-4 flex flex-wrap gap-3">
                        @for (link of block.links; track link.label) {
                          @if (link.routerLink) {
                            <a
                              [routerLink]="link.routerLink"
                              class="inline-flex min-h-[44px] items-center bg-brand px-5 text-sm font-medium text-white hover:bg-black"
                            >
                              {{ link.label }}
                            </a>
                          }
                        }
                      </div>
                    }
                  </section>
                }
              </div>
            } @else {
              <p class="mt-8 text-base leading-7 text-black">No roles match that search. Tell us what you want to do and we will reply within 48hrs.</p>
              @if (page.cta?.routerLink) {
                <a
                  [routerLink]="page.cta!.routerLink"
                  class="mt-4 inline-flex min-h-[44px] items-center bg-brand px-5 text-sm font-medium text-white hover:bg-black"
                >
                  {{ page.cta!.label }}
                </a>
              }
            }
          </div>
        </div>
      </section>
    </article>
  `,
})
export class CareersPageComponent {
  readonly page = PAGES['careers'];
  readonly sideImage =
    'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1400&q=80';
  readonly headingLines = (this.page.lede ?? this.page.title).split(/(?<=\.)\s+/).filter(Boolean);
  readonly intro = this.page.blocks[0]?.paragraphs ?? [];
  private readonly sections: ContentBlock[] = this.page.blocks.slice(1);
  readonly query = signal('');
  readonly visibleSections = computed(() => {
    const term = this.query().trim().toLowerCase();
    if (!term) {
      return this.sections;
    }
    return this.sections.filter((block) => this.matches(block, term));
  });

  constructor() {
    inject(Title).setTitle(`Careers | ${COMPANY.legalName}`);
  }

  onQuery(event: Event): void {
    const value = event.target instanceof HTMLInputElement ? event.target.value : '';
    this.query.set(value);
  }

  openSearch(): void {
    document.getElementById('job-search')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    const input = document.getElementById('job-search-input');
    if (input instanceof HTMLInputElement) {
      input.focus();
    }
  }

  private matches(block: ContentBlock, term: string): boolean {
    const heading = block.heading?.toLowerCase() ?? '';
    const paragraphs = (block.paragraphs ?? []).join(' ').toLowerCase();
    const links = (block.links ?? []).map((link) => link.label).join(' ').toLowerCase();
    return heading.includes(term) || paragraphs.includes(term) || links.includes(term);
  }
}
