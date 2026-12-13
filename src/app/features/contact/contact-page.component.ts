import { Component, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { COMPANY, HOME } from '../../data/site-content';
import { ContainerComponent } from '../../shared/ui/container/container.component';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [ContainerComponent],
  template: `
    <header class="border-b border-light bg-white text-black">
      <app-container>
        <div class="max-w-3xl py-8 sm:py-10">
          <p class="text-xs font-semibold uppercase tracking-widest text-brand">Get in Touch</p>
          <h1 class="mt-3 text-4xl font-semibold text-black sm:text-5xl">Openstars</h1>
          <div class="mt-5 space-y-4">
            @for (paragraph of home.hero; track paragraph) {
              <p class="text-base leading-relaxed text-black sm:text-lg">{{ paragraph }}</p>
            }
          </div>
        </div>
      </app-container>
    </header>
  `,
})
export class ContactPageComponent {
  readonly home = HOME;

  constructor() {
    inject(Title).setTitle(`Get in Touch | ${COMPANY.legalName}`);
  }
}
