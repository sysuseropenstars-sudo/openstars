import { Component, HostListener, OnDestroy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NAV_ITEMS } from '../../../data/site-content';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [RouterLink],
  template: `
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-white focus:px-4 focus:py-2 focus:text-deep"
    >
      Skip to main content
    </a>

    <header
      class="relative sticky top-0 z-50 border-b-2 border-transparent transition-colors duration-300"
      [class.bg-brand]="scrolled()"
      [class.text-white]="scrolled()"
      [class.bg-white]="!scrolled()"
      [class.text-black]="!scrolled()"
    >
      <div class="mx-auto flex max-w-content-wide items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <nav class="hidden items-center gap-5 lg:flex" aria-label="Primary">
          @for (item of leftNav; track item.label) {
            <div class="relative" (mouseenter)="openDropdown(item.label)" (mouseleave)="closeDropdown()">
              <a
                [routerLink]="item.routerLink"
                (click)="closeDropdown()"
                class="text-sm font-medium"
                [class.text-white]="scrolled()"
                [class.hover:underline]="scrolled()"
                [class.text-black]="!scrolled()"
                [class.hover:text-brand]="!scrolled()"
              >
                {{ item.label }}
              </a>
              @if (item.children?.length && openDropdownLabel() === item.label) {
                <div class="absolute left-0 top-full z-50 min-w-56 pt-3">
                  <div class="border border-light bg-white p-2 shadow-lg">
                    @for (child of item.children; track child.label) {
                      <a [routerLink]="child.routerLink" (click)="closeDropdown()" class="block px-3 py-2 text-sm text-ink hover:bg-light hover:text-brand">
                        {{ child.label }}
                      </a>
                    }
                  </div>
                </div>
              }
            </div>
          }
        </nav>

        <a routerLink="/" (click)="closeMenu()" class="inline-flex shrink-0" aria-label="Openstars home">
          <img
            [src]="scrolled() ? '/images/openstars_light.png' : '/images/openstars_dark.png'"
            alt="Openstars"
            class="h-10 w-auto sm:h-12"
          />
        </a>

        <div class="hidden items-center gap-5 lg:flex">
          <nav class="flex items-center gap-5" aria-label="Secondary">
            @for (item of rightNav; track item.label) {
              <div class="relative" (mouseenter)="openDropdown(item.label)" (mouseleave)="closeDropdown()">
                <a
                  [routerLink]="item.routerLink"
                  (click)="closeDropdown()"
                  class="text-sm font-medium"
                  [class.text-white]="scrolled()"
                  [class.hover:underline]="scrolled()"
                  [class.text-black]="!scrolled()"
                  [class.hover:text-brand]="!scrolled()"
                >
                  {{ item.label }}
                </a>
                @if (item.children?.length && openDropdownLabel() === item.label) {
                  <div class="absolute right-0 top-full z-50 min-w-56 pt-3">
                    <div class="border border-light bg-white p-2 shadow-lg">
                      @for (child of item.children; track child.label) {
                        <a [routerLink]="child.routerLink" (click)="closeDropdown()" class="block px-3 py-2 text-sm text-ink hover:bg-light hover:text-brand">
                          {{ child.label }}
                        </a>
                      }
                    </div>
                  </div>
                }
              </div>
            }
          </nav>
          <a
            routerLink="/contact"
            class="inline-flex min-h-[40px] items-center rounded-sm px-4 text-sm font-medium hover:bg-black"
            [class.bg-white]="scrolled()"
            [class.text-brand]="scrolled()"
            [class.hover:text-white]="scrolled()"
            [class.bg-brand]="!scrolled()"
            [class.text-white]="!scrolled()"
          >
            Get in Touch
          </a>
        </div>

        <button
          type="button"
          class="touch-target inline-flex items-center justify-center rounded-sm p-2 lg:hidden"
          [class.text-white]="scrolled()"
          [class.text-black]="!scrolled()"
          (click)="toggleMenu()"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
        >
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            @if (menuOpen()) {
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            } @else {
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            }
          </svg>
        </button>
      </div>

      @if (menuOpen()) {
        <nav id="mobile-nav" class="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-light bg-white px-4 py-4 lg:hidden" aria-label="Mobile">
          @for (item of navItems; track item.label) {
            <a [routerLink]="item.routerLink" (click)="closeMenu()" class="flex min-h-[44px] items-center text-base font-medium text-ink">
              {{ item.label }}
            </a>
            @for (child of item.children ?? []; track child.label) {
              <a [routerLink]="child.routerLink" (click)="closeMenu()" class="flex min-h-[40px] items-center pl-4 text-sm text-muted">
                {{ child.label }}
              </a>
            }
          }
          <a routerLink="/contact" (click)="closeMenu()" class="mt-3 inline-flex min-h-[44px] items-center rounded-sm bg-brand px-4 text-sm font-medium text-white">
            Get in Touch
          </a>
        </nav>
      }
    </header>
  `,
})
export class SiteHeaderComponent implements OnDestroy {
  readonly navItems = NAV_ITEMS;
  readonly leftNav = NAV_ITEMS.slice(0, 4);
  readonly rightNav = NAV_ITEMS.slice(4);
  readonly menuOpen = signal(false);
  readonly openDropdownLabel = signal<string | null>(null);
  readonly scrolled = signal(false);

  constructor() {
    this.onWindowScroll();
  }

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.scrolled.set(window.scrollY > 8);
  }

  openDropdown(label: string): void {
    this.openDropdownLabel.set(label);
  }

  closeDropdown(): void {
    this.openDropdownLabel.set(null);
    const active = document.activeElement;
    if (active instanceof HTMLElement) {
      active.blur();
    }
  }

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
    document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeDropdown();
    if (this.menuOpen()) {
      this.closeMenu();
    }
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }
}
