import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { COMPANY, NAV_ITEMS, TextLink } from '../../../data/site-content';

interface FooterColumn {
  label: string;
  routerLink?: string;
  children?: TextLink[];
}

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [RouterLink],
  template: `
    <footer class="border-t-2 border-brand bg-paper">
      <div class="mx-auto max-w-content-wide px-4 py-8 sm:px-6 lg:px-8">
        <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          <div class="sm:col-span-2 xl:col-span-1">
            <a routerLink="/" aria-label="Openstars home">
              <img src="/images/openstars_dark.png" alt="Openstars" class="h-12 w-auto" />
            </a>
            <p class="mt-4 text-sm font-semibold text-deep">{{ company.legalName }}</p>
            <p class="mt-1 text-sm text-muted">{{ company.alternateLegalName }}</p>
          </div>
          @for (column of columns; track column.label) {
            <div>
              @if (column.routerLink) {
                <a [routerLink]="column.routerLink" class="text-sm font-semibold uppercase tracking-wider text-deep">
                  {{ column.label }}
                </a>
              } @else {
                <p class="text-sm font-semibold uppercase tracking-wider text-deep">{{ column.label }}</p>
              }
              @if (column.children?.length) {
                <ul class="mt-3 space-y-2">
                  @for (child of column.children; track child.label) {
                    <li>
                      @if (child.href) {
                        <a [href]="child.href" target="_blank" rel="noopener noreferrer" class="text-sm text-muted hover:text-brand">
                          {{ child.label }}
                        </a>
                      } @else {
                        <a [routerLink]="child.routerLink" class="text-sm text-muted hover:text-brand">{{ child.label }}</a>
                      }
                    </li>
                  }
                </ul>
              }
            </div>
          }
        </div>
        <p class="mt-6 border-t border-light pt-4 text-sm text-muted">
          &copy; {{ year }} {{ company.legalName }}. All rights reserved.
        </p>
      </div>
    </footer>
  `,
})
export class SiteFooterComponent {
  readonly company = COMPANY;
  readonly year = new Date().getFullYear();
  readonly columns: FooterColumn[] = [
    this.navColumn('About'),
    this.navColumn('Programs'),
    {
      label: 'PRODUCTS',
      children: [
        { label: 'Propsell', routerLink: '/companies' },
        { label: 'propsell.si', href: 'https://propsell.si' },
      ],
    },
    this.navColumn('Resources'),
    this.navColumn('Careers'),
  ];

  private navColumn(label: string): FooterColumn {
    const item = NAV_ITEMS.find((entry) => entry.label === label);
    return {
      label,
      routerLink: item?.routerLink,
      children: item?.children ? [...item.children] : undefined,
    };
  }
}
