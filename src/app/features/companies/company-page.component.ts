import { Component, computed, effect, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { COMPANY } from '../../data/site-content';
import { companyBySlug } from './company-data';

type CompanyTab = 'company' | 'jobs' | 'news';

@Component({
  selector: 'app-company-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (company(); as company) {
      <div class="bg-white text-black">
        <div class="mx-auto max-w-content px-4 py-8 sm:px-6 lg:px-8">
          <p class="text-sm text-black">
            <a routerLink="/" class="text-brand">Home</a>
            <span class="px-2 text-black/40" aria-hidden="true">›</span>
            <a routerLink="/companies" class="text-brand">Companies</a>
            <span class="px-2 text-black/40" aria-hidden="true">›</span>
            <span>{{ company.name }}</span>
          </p>

          <div class="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_280px]">
            <div>
              <div class="flex items-start gap-4">
                <img [src]="company.logo" [alt]="company.name" class="h-14 w-14 shrink-0 object-contain sm:h-16 sm:w-16" />
                <div>
                  <h1 class="text-3xl font-semibold tracking-tight text-black">{{ company.name }}</h1>
                  <p class="mt-1 text-base text-black">{{ company.tagline }}</p>
                  <ul class="mt-3 flex flex-wrap gap-2">
                    @for (tag of company.tags; track tag) {
                      <li class="rounded-full border border-light px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-black">
                        {{ tag }}
                      </li>
                    }
                  </ul>
                </div>
              </div>

              <div class="mt-8 flex flex-wrap items-end justify-between gap-3 border-b border-light">
                <div class="flex gap-6" role="tablist" aria-label="Company sections">
                  @for (tab of tabs; track tab.id) {
                    <button
                      type="button"
                      role="tab"
                      class="border-b-2 px-1 pb-3 text-sm font-medium text-black"
                      [class.border-brand]="activeTab() === tab.id"
                      [class.border-transparent]="activeTab() !== tab.id"
                      [attr.aria-selected]="activeTab() === tab.id"
                      (click)="activeTab.set(tab.id)"
                    >
                      {{ tab.label }}
                      @if (tab.count !== undefined) {
                        <span class="ml-1 text-black/50">{{ tab.count }}</span>
                      }
                    </button>
                  }
                </div>
                <a
                  [href]="company.website"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mb-3 inline-flex items-center gap-1 text-sm text-brand"
                >
                  <span aria-hidden="true">↗</span>
                  {{ company.websiteLabel }}
                </a>
              </div>

              <div class="max-w-2xl py-6" role="tabpanel">
                @if (activeTab() === 'company') {
                  <div class="space-y-4">
                    @for (paragraph of company.paragraphs; track paragraph) {
                      <p class="text-base leading-7 text-black">{{ paragraph }}</p>
                    }
                  </div>
                } @else if (activeTab() === 'jobs') {
                  <p class="text-base leading-7 text-black">No jobs are listed for {{ company.name }} yet.</p>
                  <a routerLink="/careers" class="mt-4 inline-flex text-sm font-medium text-brand">Openstars careers</a>
                } @else {
                  <ul class="space-y-3">
                    @for (item of company.news; track item.routerLink) {
                      <li>
                        <a [routerLink]="item.routerLink" class="text-base font-medium text-black hover:text-brand">{{ item.title }}</a>
                      </li>
                    }
                  </ul>
                }
              </div>
            </div>

            <aside class="border border-light bg-white p-6">
              <img [src]="company.logo" [alt]="company.name" class="mx-auto h-16 w-auto object-contain" />
              <h2 class="mt-4 text-center text-xl font-semibold text-black">{{ company.name }}</h2>
              <dl class="mt-6 space-y-3 text-sm">
                @for (fact of company.facts; track fact.label) {
                  <div class="grid grid-cols-[7rem_1fr] gap-2">
                    <dt class="text-black/70">{{ fact.label }}</dt>
                    <dd class="text-right font-medium text-black">
                      @if (fact.routerLink) {
                        <a [routerLink]="fact.routerLink" class="text-brand">{{ fact.value }}</a>
                      } @else if (fact.href) {
                        <a [href]="fact.href" target="_blank" rel="noopener noreferrer" class="text-brand">{{ fact.value }}</a>
                      } @else {
                        {{ fact.value }}
                      }
                    </dd>
                  </div>
                }
              </dl>
            </aside>
          </div>
        </div>
      </div>
    } @else {
      <div class="mx-auto max-w-content px-4 py-20 sm:px-6">
        <h1 class="text-3xl font-semibold text-black">This company is not in the brief.</h1>
        <a routerLink="/companies" class="mt-6 inline-flex text-brand">Back to companies</a>
      </div>
    }
  `,
})
export class CompanyPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly title = inject(Title);
  private readonly slug = toSignal(this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')), {
    initialValue: '',
  });
  readonly company = computed(() => companyBySlug(this.slug()));
  readonly activeTab = signal<CompanyTab>('company');
  readonly tabs: { id: CompanyTab; label: string; count?: number }[] = [
    { id: 'company', label: 'Company' },
    { id: 'jobs', label: 'Jobs', count: 0 },
    { id: 'news', label: 'News', count: 1 },
  ];

  constructor() {
    effect(() => {
      const company = this.company();
      this.title.setTitle(company ? `${company.name} | ${COMPANY.legalName}` : COMPANY.legalName);
      this.activeTab.set('company');
    });
  }
}
