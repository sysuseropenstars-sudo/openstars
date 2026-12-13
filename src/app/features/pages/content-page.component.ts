import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { COMPANY, PAGES } from '../../data/site-content';
import { ContainerComponent } from '../../shared/ui/container/container.component';

@Component({
  selector: 'app-content-page',
  standalone: true,
  imports: [RouterLink, ContainerComponent],
  template: `
    @if (page(); as page) {
      <article>
        <header class="border-b border-light bg-white text-black">
          <app-container>
            <div class="py-8 sm:py-10">
              @if (page.kicker) {
                <p class="text-xs font-semibold uppercase tracking-widest text-brand">{{ page.kicker }}</p>
              }
              <h1 class="mt-2 max-w-4xl text-3xl font-semibold leading-tight text-black sm:text-4xl">{{ page.title }}</h1>
              @if (page.lede) {
                <p class="mt-3 max-w-3xl text-base leading-7 text-black sm:text-lg">{{ page.lede }}</p>
              }
              @if (page.image) {
                <img [src]="page.image" alt="" class="mt-5 h-40 w-full max-w-3xl object-cover sm:h-52" />
              }
            </div>
          </app-container>
        </header>

        <app-container>
          <div class="max-w-3xl py-6 sm:py-8">
            @for (block of page.blocks; track $index) {
              <section class="mt-6 space-y-3 first:mt-0">
                @if (block.heading) {
                  <h2 class="border-l-4 border-brand pl-4 text-xl font-semibold leading-snug text-black sm:text-2xl">
                    {{ block.heading }}
                  </h2>
                }
                @for (paragraph of block.paragraphs ?? []; track paragraph) {
                  <p class="text-base leading-7 text-black">{{ paragraph }}</p>
                }
                @if (block.list?.length) {
                  <ul class="list-disc space-y-1.5 pl-5 text-base leading-7 text-black">
                    @for (item of block.list; track item) {
                      <li>{{ item }}</li>
                    }
                  </ul>
                }
                @if (block.links?.length) {
                  <div class="flex flex-wrap gap-3">
                    @for (link of block.links; track link.label) {
                      @if (link.routerLink) {
                        <a
                          [routerLink]="link.routerLink"
                          class="inline-flex min-h-[44px] items-center rounded-sm bg-brand px-4 text-sm font-medium text-white hover:bg-deep"
                        >
                          {{ link.label }}
                        </a>
                      } @else if (link.href) {
                        <a
                          [href]="link.href"
                          target="_blank"
                          rel="noopener noreferrer"
                          class="inline-flex min-h-[44px] items-center rounded-sm border border-brand px-4 text-sm font-medium text-brand hover:bg-brand hover:text-white"
                        >
                          {{ link.label }}
                        </a>
                      }
                    }
                  </div>
                }
              </section>
            }
            @if (page.cta?.routerLink) {
              <a
                [routerLink]="page.cta!.routerLink"
                class="inline-flex min-h-[44px] items-center rounded-sm bg-brand px-6 text-sm font-medium text-white hover:bg-deep"
              >
                {{ page.cta!.label }}
              </a>
            }
          </div>
        </app-container>
      </article>
    }
  `,
})
export class ContentPageComponent {
  readonly pageId = input('');
  private readonly title = inject(Title);
  readonly page = computed(() => PAGES[this.pageId()]);

  constructor() {
    effect(() => {
      const page = this.page();
      this.title.setTitle(
        page ? `${page.title} | ${COMPANY.legalName}` : COMPANY.legalName,
      );
    });
  }
}
