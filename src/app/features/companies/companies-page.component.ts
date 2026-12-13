import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { COMPANY } from '../../data/site-content';
import { PORTFOLIO } from './company-data';

@Component({
  selector: 'app-companies-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="bg-white text-black">
      <div class="mx-auto max-w-content px-4 py-8 sm:px-6 lg:px-8">
        <h1 class="text-3xl font-semibold tracking-tight text-black sm:text-4xl">Companies</h1>
        <p class="mt-3 text-sm text-black">Showing {{ companies.length }} of {{ companies.length }}</p>

        <ul class="mt-6 divide-y divide-light border-y border-light">
          @for (company of companies; track company.name) {
            <li>
              <a
                [routerLink]="['/companies', company.slug]"
                class="flex items-start gap-4 bg-white px-2 py-5 hover:bg-light sm:gap-5 sm:px-4"
              >
                <img [src]="company.logo" [alt]="company.name" class="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16" />
                <div class="min-w-0">
                  <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h2 class="text-lg font-semibold text-black">{{ company.name }}</h2>
                    <p class="text-sm text-black">{{ company.location }}</p>
                  </div>
                  <p class="mt-1 text-sm leading-6 text-black">{{ company.tagline }}</p>
                  <ul class="mt-3 flex flex-wrap gap-2">
                    @for (tag of company.tags; track tag) {
                      <li class="rounded-full bg-light px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-black">
                        {{ tag }}
                      </li>
                    }
                  </ul>
                </div>
              </a>
            </li>
          }
        </ul>
      </div>
    </div>
  `,
})
export class CompaniesPageComponent {
  readonly companies = PORTFOLIO;

  constructor() {
    inject(Title).setTitle(`Companies | ${COMPANY.legalName}`);
  }
}
