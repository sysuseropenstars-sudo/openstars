import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { COMPANY, PEOPLE } from '../../data/site-content';

@Component({
  selector: 'app-people-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="bg-white text-black">
      <div class="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h1 class="sr-only">People</h1>
        <div class="space-y-12">
          @for (person of people; track person.slug) {
            <section>
              <h2 class="text-2xl font-medium text-black sm:text-3xl">{{ person.title }}</h2>
              <a [routerLink]="['/people', person.slug]" class="mt-6 flex items-start gap-5 hover:text-brand">
                <div
                  class="flex h-24 w-24 shrink-0 items-center justify-center bg-light text-xl font-semibold text-black sm:h-28 sm:w-28"
                  role="img"
                  [attr.aria-label]="'Photo of ' + person.name"
                >
                  {{ initials(person.name) }}
                </div>
                <div class="min-w-0">
                  <p class="text-base font-semibold text-black">{{ person.name }}</p>
                  <p class="text-base font-semibold text-black">{{ person.title }}</p>
                  @for (paragraph of person.bio; track paragraph) {
                    <p class="mt-2 text-sm leading-6 text-black">{{ paragraph }}</p>
                  }
                </div>
              </a>
            </section>
          }
        </div>
      </div>
    </div>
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
}
