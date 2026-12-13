import { AfterViewInit, Component, effect, inject, OnDestroy, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { COMPANY, ContentBlock, PAGES } from '../../data/site-content';

interface AboutSection {
  id: string;
  label: string;
  title: string;
  lede?: string;
  blocks: ContentBlock[];
}

function markerGroups(blocks: ContentBlock[]): { heading: string; blocks: ContentBlock[] }[] {
  const groups: { heading: string; blocks: ContentBlock[] }[] = [];
  let current: { heading: string; blocks: ContentBlock[] } | null = null;

  for (const block of blocks) {
    const marker = !!block.heading && !block.paragraphs?.length && !block.list?.length && !block.links?.length;
    if (marker && block.heading) {
      current = { heading: block.heading, blocks: [] };
      groups.push(current);
    } else if (current) {
      current.blocks.push(block);
    }
  }

  return groups;
}

function withoutHeading(block: ContentBlock): ContentBlock {
  const { heading: _heading, ...rest } = block;
  return rest;
}

function buildSections(): AboutSection[] {
  const charter = PAGES['charter'];
  const happens = PAGES['what-happens'];
  const faq = PAGES['faq'];
  const blocks = charter.blocks;
  const belief = blocks.findIndex((block) => block.heading === 'What we believe');
  const how = blocks.findIndex((block) => block.heading === 'How we work');
  const promise = blocks.findIndex((block) => block.heading === 'Our promise');
  const groups = markerGroups(faq.blocks);
  const group = (heading: string) => groups.find((item) => item.heading === heading)?.blocks ?? [];

  return [
    {
      id: 'charter',
      label: 'Our Charter',
      title: 'Our Charter',
      lede: charter.lede,
      blocks: blocks.slice(0, belief),
    },
    {
      id: 'what-we-believe',
      label: 'What we believe',
      title: 'What we believe',
      blocks: blocks.slice(belief + 1, how),
    },
    {
      id: 'how-we-work',
      label: 'How we work',
      title: 'How we work',
      blocks: blocks.slice(how, promise).map(withoutHeading),
    },
    {
      id: 'our-promise',
      label: 'Our promise',
      title: 'Our promise',
      blocks: blocks.slice(promise).map(withoutHeading),
    },
    {
      id: 'what-happens',
      label: 'What Happens at OpenStars?',
      title: 'What Happens at OpenStars?',
      lede: happens.lede,
      blocks: happens.blocks,
    },
    {
      id: 'about-openstars',
      label: 'About OpenStars',
      title: 'About OpenStars',
      blocks: group('About OpenStars'),
    },
    {
      id: 'programs',
      label: 'Programs',
      title: 'Programs',
      blocks: group('Programs'),
    },
    {
      id: 'working-with-us',
      label: 'Working with us',
      title: 'Working with us',
      blocks: group('Working with us'),
    },
    {
      id: 'investors-and-careers',
      label: 'Investors and careers',
      title: 'Investors and careers',
      blocks: group('Investors and careers'),
    },
  ];
}

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="bg-white text-black">
      <div class="mx-auto grid max-w-5xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-x-16 lg:px-8 lg:py-16">
        <div class="lg:col-start-2">
          <h1 class="text-center text-4xl font-semibold tracking-tight text-black sm:text-5xl">About Openstars</h1>
        </div>

        <nav class="flex gap-x-5 gap-y-2 overflow-x-auto lg:sticky lg:top-28 lg:row-start-2 lg:flex-col lg:gap-3 lg:self-start lg:overflow-visible" aria-label="About">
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
export class AboutPageComponent implements AfterViewInit, OnDestroy {
  readonly sections = buildSections();
  readonly activeId = signal('charter');
  private readonly route = inject(ActivatedRoute);
  private readonly titleService = inject(Title);
  private readonly sectionParam = toSignal(
    this.route.paramMap.pipe(map((params) => (params.get('section') === 'faq' ? 'about-openstars' : params.get('section')))),
    { initialValue: null as string | null },
  );
  private observer?: IntersectionObserver;

  constructor() {
    this.titleService.setTitle(`About Openstars | ${COMPANY.legalName}`);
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
    history.replaceState(null, '', `/about/${id}`);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
