import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { COMPANY, PEOPLE } from '../../data/site-content';
import { ContainerComponent } from '../../shared/ui/container/container.component';

@Component({
  selector: 'app-people-page',
  standalone: true,
  imports: [RouterLink, ContainerComponent],
  template: `
    <header class="bg-deep text-white">
      <app-container>
        <div class="py-8 sm:py-10">
          <p class="text-xs font-semibold uppercase tracking-widest text-brand">People</p>
          <h1 class="mt-3 font-serif text-4xl sm:text-5xl">People</h1>
        </div>
      </app-container>
    </header>

    <app-container>
      <div class="divide-y divide-light py-6">
        @for (person of people; track person.slug) {
          <article class="grid gap-5 py-6 md:grid-cols-[160px_1fr] md:items-start">
            <div>
              <div
                class="flex h-32 w-32 items-center justify-center bg-light text-2xl font-semibold text-deep"
                role="img"
                [attr.aria-label]="'Photo of ' + person.name"
              >
                {{ initials(person.name) }}
              </div>
              <p class="mt-3 text-xs text-muted">Photo</p>
            </div>

            <div>
              <p class="text-xs font-semibold uppercase tracking-widest text-brand">{{ person.role }}</p>
              <h2 class="mt-2 font-serif text-3xl text-deep sm:text-4xl">
                <a [routerLink]="['/people', person.slug]" class="hover:text-brand">{{ person.name }}</a>
              </h2>
              <p class="mt-2 text-base font-medium text-ink">{{ person.title }}</p>
              @for (paragraph of person.bio; track paragraph) {
                <p class="mt-3 max-w-3xl text-base leading-7 text-ink">{{ paragraph }}</p>
              }
              @if (person.links?.length) {
                <div class="mt-6 flex flex-wrap gap-4">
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
                <h3 class="mt-8 font-serif text-xl text-deep">Companies Rajveer Built</h3>
                <ul class="mt-4 grid gap-3 sm:grid-cols-2">
                  @for (company of person.companies; track company) {
                    <li class="flex min-h-20 items-center gap-3 border border-light px-4 py-3">
                      @if (logoFor(company); as logo) {
                        <img [src]="logo" [alt]="company" class="h-10 w-auto object-contain" />
                      }
                      <span class="text-sm font-medium text-deep">{{ company }}</span>
                    </li>
                  }
                </ul>
              }
            </div>
          </article>
        }
      </div>
    </app-container>
  `,
})
export class PeoplePageComponent {
  readonly people = PEOPLE;

  constructor() {
    inject(Title).setTitle(`People | ${COMPANY.legalName}`);
  }

  initials(name: string): string {
    return name
      .split(' ')
      .slice(0, 2)
      .map((part) => part[0])
      .join('');
  }

  logoFor(company: string): string | null {
    if (company === 'Openstars') return '/images/openstars_dark.png';
    if (company === 'Propsell') return '/images/PropnutlogoBlue.png';
    return null;
  }
}
