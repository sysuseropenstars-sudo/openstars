import { AfterViewInit, Component, effect, inject, OnDestroy, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { COMPANY, ContentBlock, PAGES } from '../../data/site-content';

interface ProgramSection {
  id: string;
  label: string;
  title: string;
  lede?: string;
  blocks: ContentBlock[];
}

const SECTION_ALIASES: Record<string, string> = {
  organizations: 'organisations',
  organization: 'organisations',
  highschools: 'high-schools',
  'high-school': 'high-schools',
};

function buildSections(): ProgramSection[] {
  return (['venture-studio', 'organisations', 'high-schools'] as const).map((id) => {
    const page = PAGES[id];
    return {
      id,
      label: page.title,
      title: page.title,
      lede: page.lede,
      blocks: page.blocks,
    };
  });
}

@Component({
  selector: 'app-programs-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="bg-white text-black">
      <div class="mx-auto grid max-w-5xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-x-16 lg:px-8 lg:py-16">
        <div class="lg:col-start-2">
          <h1 class="text-center text-4xl font-semibold tracking-tight text-black sm:text-5xl">Programs</h1>
          <p class="mx-auto mt-6 max-w-xl text-center text-base leading-7 text-black sm:text-lg">
            {{ intro }}
          </p>
        </div>

        <nav class="flex gap-x-5 gap-y-2 overflow-x-auto lg:sticky lg:top-28 lg:row-start-2 lg:flex-col lg:gap-3 lg:self-start lg:overflow-visible" aria-label="Programs">
          @for (section of sections; track section.id) {
            <a
              [href]="'#section-' + section.id"
              (click)="select(section.id, $event)"
              class="shrink-0 text-sm leading-6 text-black hover:text-brand"
              [class.font-semibold]="activeId() === section.id"
              [class.text-brand]="activeId() === section.id"
              [attr.aria-current]="activeId() === section.id ? 'true' : null"
            >
              {{ section.label }}
            </a>
          }
        </nav>

        <div class="space-y-16 lg:row-start-2">
          @for (section of sections; track section.id) {
            <section [id]="'section-' + section.id" class="scroll-mt-28">
              <h2 class="text-3xl font-semibold text-black">{{ section.title }}</h2>
              @if (section.lede) {
                <p class="mt-5 max-w-xl text-base leading-7 text-black sm:text-lg">{{ section.lede }}</p>
              }
              <div class="mt-6 max-w-xl space-y-8">
                @for (block of section.blocks; track $index) {
                  <div class="space-y-4">
                    @if (block.heading) {
                      <h3 class="text-xl font-semibold text-black">{{ block.heading }}</h3>
                    }
                    @for (paragraph of block.paragraphs ?? []; track paragraph) {
                      <p class="text-base leading-7 text-black">{{ paragraph }}</p>
                    }
                    @if (block.list?.length) {
                      <ul class="list-disc space-y-2 pl-5 text-base leading-7 text-black">
                        @for (item of block.list; track item) {
                          <li>{{ item }}</li>
                        }
                      </ul>
                    }
                    @if (block.links?.length) {
                      <div class="flex flex-wrap gap-x-5 gap-y-2">
                        @for (link of block.links; track link.label) {
                          @if (link.routerLink) {
                            <a [routerLink]="link.routerLink" class="text-sm font-medium text-brand">{{ link.label }}</a>
                          } @else if (link.href) {
                            <a [href]="link.href" target="_blank" rel="noopener noreferrer" class="text-sm font-medium text-brand">{{ link.label }}</a>
                          }
                        }
                      </div>
                    }
                  </div>
                }
              </div>
            </section>
          }
        </div>
      </div>
    </div>
  `,
})
export class ProgramsPageComponent implements AfterViewInit, OnDestroy {
  readonly intro = PAGES['programs'].lede;
  readonly sections = buildSections();
  readonly activeId = signal(this.sections[0].id);
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);
  private readonly sectionParam = toSignal(
    this.route.paramMap.pipe(
      map((params) => {
        const section = params.get('section');
        if (!section) {
          return null;
        }
        return SECTION_ALIASES[section] ?? section;
      }),
    ),
    { initialValue: null as string | null },
  );
  private observer?: IntersectionObserver;

  constructor() {
    this.titleService.setTitle(`Programs | ${COMPANY.legalName}`);
    effect(() => {
      const section = this.sectionParam();
      if (!section || !this.sections.some((item) => item.id === section)) {
        return;
      }
      this.activeId.set(section);
      setTimeout(() => document.getElementById(`section-${section}`)?.scrollIntoView({ block: 'start' }), 50);
    });
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        const id = visible?.target.id.replace('section-', '');
        if (id) {
          this.activeId.set(id);
        }
      },
      { rootMargin: '-15% 0px -65% 0px', threshold: [0.15, 0.4] },
    );

    for (const section of this.sections) {
      const element = document.getElementById(`section-${section.id}`);
      if (element) {
        this.observer.observe(element);
      }
    }
  }

  select(id: string, event: Event): void {
    event.preventDefault();
    this.activeId.set(id);
    document.getElementById(`section-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    history.replaceState(null, '', `/programs/${id}`);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
