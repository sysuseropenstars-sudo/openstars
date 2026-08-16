import { Component } from '@angular/core';
import { FOOTER_LINKS } from '../../../data/landing-content';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  template: `
    <footer class="border-t border-light bg-white">
      <div class="mx-auto max-w-content-wide px-4 py-12 sm:px-6 sm:py-16 lg:px-8 xl:px-10">
        <div class="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-3 lg:gap-12">
          <div>
            <a href="/" class="inline-block" aria-label="OpenStars home">
              <img
                src="/images/openstars_dark.png"
                alt="OpenStars"
                class="h-12 w-auto sm:h-14 md:h-16 lg:h-[4.5rem]"
              />
            </a>
            <p class="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              Advancing frontier AI research for a safer, more capable future.
            </p>
          </div>

          @for (group of footerLinks; track group.title) {
            <div>
              <h3 class="mb-3 text-sm font-semibold uppercase tracking-wider text-deep sm:mb-4">
                {{ group.title }}
              </h3>
              <ul class="space-y-2">
                @for (link of group.links; track link.label) {
                  <li>
                    <a
                      [href]="link.href"
                      class="inline-flex min-h-[36px] items-center text-sm text-muted transition-colors hover:text-mid"
                      [attr.target]="link.href.startsWith('http') ? '_blank' : null"
                      [attr.rel]="link.href.startsWith('http') ? 'noopener noreferrer' : null"
                    >
                      {{ link.label }}
                    </a>
                  </li>
                }
              </ul>
            </div>
          }
        </div>

        <div class="mt-10 flex flex-col gap-4 border-t border-light pt-6 text-sm text-muted sm:mt-12 sm:pt-8 md:flex-row md:items-center md:justify-between">
          <p class="text-center md:text-left">&copy; {{ year }} OpenStars. All rights reserved.</p>
          <div class="flex flex-wrap justify-center gap-x-6 gap-y-2 md:justify-end">
            <a href="#" class="hover:text-mid">Privacy Policy</a>
            <a href="#" class="hover:text-mid">Terms of Use</a>
            <a href="#" class="hover:text-mid">Cookie Preferences</a>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class SiteFooterComponent {
  readonly footerLinks = FOOTER_LINKS;
  readonly year = new Date().getFullYear();
}
