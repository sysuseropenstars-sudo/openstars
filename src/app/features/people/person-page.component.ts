import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { map } from 'rxjs';
import { COMPANY, personBySlug } from '../../data/site-content';

@Component({
  selector: 'app-person-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (person(); as person) {
      <div class="bg-white text-black">
        <div class="mx-auto max-w-xl px-4 py-12 text-center sm:px-6">
          <div
            class="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-light text-xl font-semibold text-black"
            role="img"
            [attr.aria-label]="'Photo of ' + person.name"
          >
            {{ initials(person.name) }}
          </div>
          <h1 class="mt-5 text-3xl font-semibold text-black">{{ person.name }}</h1>
          <p class="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-black">{{ person.title }}</p>
          @if (linked(person.links); as links) {
            @if (links.length) {
              <div class="mt-4 flex items-center justify-center gap-3">
                @for (link of links; track link.label) {
                  <a
                    [href]="link.href"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-black px-2 text-xs font-semibold text-black hover:border-brand hover:text-brand"
                    [attr.aria-label]="link.label"
                  >
                    {{ mark(link.label) }}
                  </a>
                }
              </div>
            }
          }
          <div class="mt-6 space-y-4 text-left">
            @for (paragraph of person.bio; track paragraph) {
              <p class="text-sm leading-7 text-black sm:text-base">{{ paragraph }}</p>
            }
          </div>
        </div>
      </div>
    } @else {
      <div class="mx-auto max-w-content px-4 py-20">
        <h1 class="text-3xl font-semibold text-black">This profile is not in the brief.</h1>
        <a routerLink="/people" class="mt-6 inline-flex text-brand">Back to people</a>
      </div>
    }
  `,
})
export class PersonPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')), {
    initialValue: '',
  });
  readonly person = computed(() => personBySlug(this.slug()));

  constructor() {
    effect(() => {
      const person = this.person();
      this.title.setTitle(person ? `${person.name} | ${COMPANY.legalName}` : COMPANY.legalName);
    });
  }

  initials(name: string): string {
    return name
      .split(' ')
      .slice(0, 2)
      .map((part) => part[0])
      .join('');
  }

  linked(links: { label: string; href?: string }[] | undefined): { label: string; href: string }[] {
    return (links ?? []).filter((link): link is { label: string; href: string } => !!link.href);
  }

  mark(label: string): string {
    const word = label.replace(/^https?:\/\//, '').split('.')[0];
    return word.slice(0, 2).toUpperCase();
  }
}
