import { Component, HostListener, OnDestroy, signal } from '@angular/core';
import { NAV_LINKS } from '../../../data/landing-content';

@Component({
  selector: 'app-site-header',
  standalone: true,
  template: `
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-sm focus:bg-white focus:px-4 focus:py-2 focus:text-deep"
    >
      Skip to main content
    </a>

    <header class="relative sticky top-0 z-50 border-b border-white/10 bg-deep/95 backdrop-blur">
      <div class="mx-auto flex max-w-content-wide items-center justify-between gap-4 px-4 py-3.5 sm:px-6 sm:py-4 md:py-5 lg:px-8">
        <a href="/" class="inline-flex shrink-0 items-center" aria-label="OpenStars home">
          <img
            src="/images/openstars_light.png"
            alt="OpenStars"
            class="h-10 w-auto sm:h-12 md:h-14 lg:h-16"
          />
        </a>

        <!-- Desktop navigation -->
        <nav class="hidden items-center gap-6 xl:flex" aria-label="Primary navigation">
          @for (link of navLinks; track link.label) {
            <a
              [href]="link.href"
              class="whitespace-nowrap text-sm font-medium text-white/90 transition-colors hover:text-white"
            >
              {{ link.label }}
            </a>
          }
        </nav>

        <!-- Tablet navigation (condensed) -->
        <nav class="hidden items-center gap-3 md:flex xl:hidden" aria-label="Primary navigation">
          @for (link of navLinks; track link.label) {
            <a
              [href]="link.href"
              class="whitespace-nowrap text-xs font-medium text-white/90 transition-colors hover:text-white"
            >
              {{ link.label }}
            </a>
          }
        </nav>

        <!-- Mobile menu button -->
        <button
          type="button"
          class="touch-target inline-flex items-center justify-center rounded-sm p-2 text-white md:hidden"
          (click)="toggleMenu()"
          [attr.aria-expanded]="menuOpen()"
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
        >
          @if (menuOpen()) {
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          } @else {
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          }
        </button>
      </div>

      @if (menuOpen()) {
        <div
          class="fixed inset-0 top-[57px] z-40 bg-black/50 md:hidden"
          (click)="closeMenu()"
          aria-hidden="true"
        ></div>

        <nav
          id="mobile-nav"
          class="absolute left-0 right-0 top-full z-50 max-h-[calc(100dvh-57px)] overflow-y-auto border-t border-light bg-white px-4 py-6 shadow-lg sm:px-6 md:hidden"
          aria-label="Mobile navigation"
        >
          <ul class="flex flex-col gap-1">
            @for (link of navLinks; track link.label) {
              <li>
                <a
                  [href]="link.href"
                  class="flex min-h-[44px] items-center rounded-sm px-2 text-base font-medium text-ink transition-colors hover:bg-light hover:text-mid"
                  (click)="closeMenu()"
                >
                  {{ link.label }}
                </a>
              </li>
            }
          </ul>
        </nav>
      }
    </header>
  `,
})
export class SiteHeaderComponent implements OnDestroy {
  readonly navLinks = NAV_LINKS;
  readonly menuOpen = signal(false);

  toggleMenu(): void {
    this.menuOpen.update((open) => !open);
    this.syncBodyScroll();
  }

  closeMenu(): void {
    this.menuOpen.set(false);
    this.syncBodyScroll();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.menuOpen()) {
      this.closeMenu();
    }
  }

  ngOnDestroy(): void {
    document.body.style.overflow = '';
  }

  private syncBodyScroll(): void {
    document.body.style.overflow = this.menuOpen() ? 'hidden' : '';
  }
}
