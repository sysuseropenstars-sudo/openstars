import { Component, computed, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { map } from 'rxjs';
import { COMPANY, personBySlug } from '../../data/site-content';
import { ContainerComponent } from '../../shared/ui/container/container.component';

@Component({
  selector: 'app-person-page',
  standalone: true,
  imports: [RouterLink, ContainerComponent],
  template: `
    @if (person(); as person) {
      <header class="bg-deep text-white">
        <app-container>
          <div class="py-8 sm:py-10">
            <a routerLink="/people" class="text-xs font-semibold uppercase tracking-widest text-brand">People</a>
            <p class="mt-4 text-sm text-white/70">{{ person.role }}</p>
            <h1 class="mt-2 font-serif text-4xl sm:text-5xl">{{ person.name }}</h1>
            <p class="mt-3 text-lg text-white/85">{{ person.title }}</p>
          </div>
        </app-container>
      </header>
      <app-container>
        <div class="max-w-3xl py-6">
          @for (paragraph of person.bio; track paragraph) {
            <p class="mt-3 text-base leading-7 text-ink first:mt-0">{{ paragraph }}</p>
          }
          @if (person.links?.length) {
            <div class="mt-8 flex flex-wrap gap-4">
              @for (link of person.links; track link.label) {
                @if (link.href) {
                  <a [href]="link.href" target="_blank" rel="noopener noreferrer" class="text-sm font-medium text-brand">
                    {{ link.label }}
                  </a>
                } @else {
                  <span class="text-sm text-muted">{{ link.label }}</span>
                }
              }
            </div>
          }
          @if (person.companies?.length) {
            <h2 class="mt-8 font-serif text-xl text-deep">Companies Rajveer Built</h2>
            <ul class="mt-4 grid gap-3 sm:grid-cols-2">
              @for (company of person.companies; track company) {
                <li class="flex min-h-24 items-center gap-4 border border-light px-4 py-3">
                  @if (logoFor(company); as logo) {
                    <img [src]="logo" [alt]="company" class="h-10 w-auto object-contain" />
                  }
                  <span class="text-sm font-medium text-deep">{{ company }}</span>
                </li>
              }
            </ul>
          }
        </div>
      </app-container>
    } @else {
      <app-container>
        <div class="py-20">
          <h1 class="font-serif text-3xl">This profile is not in the brief.</h1>
          <a routerLink="/people" class="mt-6 inline-flex text-brand">Back to people</a>
        </div>
      </app-container>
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

  logoFor(company: string): string | null {
    if (company === 'Openstars') return '/images/openstars_dark.png';
    if (company === 'Propsell') return '/images/PropnutlogoBlue.png';
    return null;
  }

  constructor() {
    effect(() => {
      const person = this.person();
      this.title.setTitle(person ? `${person.name} | ${COMPANY.legalName}` : COMPANY.legalName);
    });
  }
}
