import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Title } from '@angular/platform-browser';
import { COMPANY, HOME, STORIES } from '../../data/site-content';
import { ContainerComponent } from '../../shared/ui/container/container.component';

@Component({
  selector: 'app-home-page',
  standalone: true,
  imports: [RouterLink, ContainerComponent, ReactiveFormsModule],
  template: `
    <div>
      <section class="bg-white px-3 py-3 text-black sm:px-4 lg:px-5" aria-label="Stories">
        <div class="mx-auto grid max-w-content-wide gap-3 lg:grid-cols-12">
          <div class="flex flex-col gap-3 lg:col-span-7">
            <div class="grid gap-3 sm:grid-cols-2">
              @for (story of gridStories; track story.slug) {
                <a [routerLink]="['/stories', story.slug]" class="group relative flex min-h-64 overflow-hidden bg-black sm:min-h-72">
                  <img [src]="story.image" alt="" class="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105" />
                  <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent"></div>
                  <div class="relative mt-auto p-5">
                    <p class="text-xs font-semibold uppercase tracking-[0.18em] text-white">{{ story.kind }}</p>
                    <h2 class="mt-2 text-xl font-semibold leading-snug text-white sm:text-2xl">
                      {{ story.title }}
                      <span aria-hidden="true"> →</span>
                    </h2>
                  </div>
                </a>
              }
            </div>
          </div>

          <div class="flex flex-col gap-3 lg:col-span-5">
            <a [routerLink]="['/stories', featured.slug]" class="group relative flex min-h-[28rem] flex-1 overflow-hidden bg-black">
              <img [src]="featured.image" alt="" class="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105" />
              <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/10"></div>
              <div class="relative flex h-full flex-col justify-between p-6 sm:p-8">
                <p class="text-xs font-semibold uppercase tracking-[0.18em] text-white">{{ featured.kind }}</p>
                <div>
                  <h2 class="max-w-md text-3xl font-semibold leading-tight text-white sm:text-4xl">{{ featured.title }}</h2>
                  <p class="mt-3 max-w-md text-sm leading-6 text-white/90 sm:text-base">{{ featured.imageLine }}</p>
                  <span class="mt-6 inline-flex min-h-[44px] items-center bg-white px-5 text-sm font-medium text-black group-hover:bg-brand group-hover:text-white">
                    Read
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section class="bg-white text-black" aria-labelledby="careers-heading">
        <div class="mx-auto grid max-w-content-wide items-center gap-10 px-6 py-14 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:py-20">
          <div class="max-w-xl">
            <p class="text-xs font-semibold uppercase tracking-[0.22em] text-black">{{ home.careers.eyebrow }}</p>
            <h2 id="careers-heading" class="mt-6 text-4xl font-semibold leading-tight text-brand sm:text-5xl">
              {{ home.careers.title }}
            </h2>
            <p class="mt-5 max-w-md text-base leading-7 text-black">{{ home.careers.body }}</p>
            <a routerLink="/careers" class="mt-8 inline-flex min-h-[44px] items-center bg-brand px-5 text-sm font-medium text-white hover:bg-black">
              {{ home.careers.cta }}
            </a>
          </div>
          <div class="relative">
            <div class="pointer-events-none absolute -right-3 -top-3 hidden h-28 w-28 border-r-[14px] border-t-[14px] border-brand sm:block" aria-hidden="true"></div>
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1400&q=80"
              alt="A professional in an office, representing careers at Openstars"
              class="relative aspect-[4/3] w-full object-cover object-[center_15%] sm:aspect-[16/10]"
            />
          </div>
        </div>
      </section>

      <section class="bg-black text-white" aria-labelledby="newsletter-heading">
        <div class="mx-auto grid max-w-content-wide lg:grid-cols-2">
          <div class="flex flex-col justify-center px-6 py-12 sm:px-10 lg:px-14 lg:py-16">
            <h2 id="newsletter-heading" class="max-w-md text-4xl font-semibold leading-tight text-white sm:text-5xl">
              {{ home.newsletter.title }}
              <span aria-hidden="true"> ›</span>
            </h2>
            <p class="mt-5 max-w-md text-sm leading-6 text-white sm:text-base">{{ home.newsletter.body }}</p>
            @if (newsletterSent()) {
              <p class="mt-8 max-w-md text-sm leading-6 text-white">
                Email noted on this page. A mailing-list address was not included, so this form does not subscribe you yet.
              </p>
            } @else {
              <form class="mt-8 flex max-w-lg flex-col gap-3 sm:flex-row" [formGroup]="newsletterForm" (ngSubmit)="submitNewsletter()">
                <label class="sr-only" for="home-newsletter-email">Email address</label>
                <input
                  id="home-newsletter-email"
                  formControlName="email"
                  type="email"
                  placeholder="Email address"
                  autocomplete="email"
                  class="min-h-[48px] flex-1 border border-white bg-white px-4 text-sm text-black outline-none"
                />
                <button type="submit" class="inline-flex min-h-[48px] items-center justify-center bg-white px-6 text-sm font-medium text-black hover:bg-brand hover:text-white">
                  Subscribe
                </button>
              </form>
              @if (newsletterForm.invalid && newsletterForm.touched) {
                <p class="mt-2 text-sm text-white">Enter a valid email address.</p>
              }
            }
          </div>
          <img
            src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1600&q=80"
            alt="Two colleagues shaking hands across a table"
            class="h-64 w-full object-cover sm:h-80 lg:h-full lg:min-h-[22rem]"
          />
        </div>
      </section>

      <section class="border-t border-light bg-white py-8 sm:py-10">
        <app-container>
          <p class="text-xs font-semibold uppercase tracking-widest text-brand">{{ home.impact.eyebrow }}</p>
          <h2 class="mt-3 max-w-3xl text-3xl font-semibold text-black sm:text-4xl">{{ home.impact.title }}</h2>
          <p class="mt-4 text-lg text-black">{{ home.impact.program }}</p>
          <p class="mt-2 max-w-2xl text-base text-black">{{ home.impact.line }}</p>
          <a routerLink="/programs/high-schools" class="mt-6 inline-flex min-h-[44px] items-center rounded-sm bg-brand px-5 text-sm font-medium text-white hover:bg-black">
            Si for High Schools
          </a>
        </app-container>
      </section>
    </div>
  `,
})
export class HomePageComponent {
  readonly home = HOME;
  readonly featured = STORIES[0];
  readonly gridStories = STORIES.slice(1);
  private readonly fb = inject(FormBuilder);
  readonly newsletterSent = signal(false);
  readonly newsletterForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  constructor() {
    inject(Title).setTitle(COMPANY.legalName);
  }

  submitNewsletter(): void {
    if (this.newsletterForm.invalid) {
      this.newsletterForm.markAllAsTouched();
      return;
    }
    this.newsletterSent.set(true);
  }
}
