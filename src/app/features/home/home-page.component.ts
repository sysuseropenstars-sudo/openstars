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
      <section class="bg-deep text-white">
        <app-container>
          <div class="max-w-3xl py-8 sm:py-10">
            <h1 class="font-serif text-4xl leading-tight text-white sm:text-5xl">Openstars</h1>
            <div class="mt-5 space-y-4">
              @for (paragraph of home.hero; track paragraph) {
                <p class="text-base leading-relaxed text-white/90 sm:text-lg">{{ paragraph }}</p>
              }
            </div>
            <div class="mt-6 flex flex-col gap-3 sm:flex-row">
              <a routerLink="/contact" class="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-brand px-6 text-sm font-medium text-white hover:bg-white hover:text-brand">
                Get in Touch
              </a>
              <a routerLink="/about/charter" class="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-white/30 px-6 text-sm font-medium text-white hover:border-brand hover:text-brand">
                Our Charter
              </a>
            </div>
          </div>
        </app-container>
      </section>

      <section class="bg-light py-8 sm:py-10" aria-labelledby="stories-heading">
        <app-container>
          <h2 id="stories-heading" class="border-l-4 border-brand pl-4 font-serif text-3xl text-deep sm:text-4xl">
            Ideas, Insight and Impact
          </h2>
          <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            @for (story of stories; track story.slug) {
              <a [routerLink]="['/stories', story.slug]" class="flex h-full flex-col overflow-hidden border border-light bg-white hover:border-brand">
                <img [src]="story.image" alt="" class="h-36 w-full object-cover" />
                <div class="flex flex-1 flex-col p-4">
                <p class="text-xs font-semibold uppercase tracking-widest text-brand">{{ story.kind }}</p>
                <h3 class="mt-2 font-serif text-xl text-deep">{{ story.title }}</h3>
                <p class="mt-2 flex-1 text-sm leading-6 text-muted">{{ story.imageLine }}</p>
                <span class="mt-3 text-sm font-medium text-brand">Read</span>
                </div>
              </a>
            }
          </div>
        </app-container>
      </section>

      <section class="bg-[#07111c] text-white" aria-labelledby="newsletter-heading">
        <p class="bg-[#0c2433] py-2.5 text-center text-xs font-semibold uppercase tracking-[0.22em]">
          {{ home.newsletter.eyebrow }}
        </p>
        <div class="grid lg:grid-cols-2">
          <div class="flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12 lg:px-14">
            <h2 id="newsletter-heading" class="max-w-md font-sans text-4xl font-light leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              <a routerLink="/resources/newsletter" class="hover:text-white/90">
                {{ home.newsletter.title }}
                <span aria-hidden="true"> ›</span>
              </a>
            </h2>
            <p class="mt-5 max-w-md text-sm leading-6 text-white/85 sm:text-base">{{ home.newsletter.body }}</p>
            @if (newsletterSent()) {
              <p class="mt-6 max-w-md text-sm leading-6 text-white/85">
                Email noted on this page. A mailing-list address was not included, so this form does not subscribe you yet.
              </p>
            } @else {
              <form class="mt-6 flex max-w-md flex-col gap-3 sm:flex-row" [formGroup]="newsletterForm" (ngSubmit)="submitNewsletter()">
                <label class="sr-only" for="home-newsletter-email">Email address</label>
                <input
                  id="home-newsletter-email"
                  formControlName="email"
                  type="email"
                  placeholder="Email address"
                  autocomplete="email"
                  class="min-h-[48px] flex-1 border border-white/80 bg-white px-3 text-sm text-deep outline-none"
                />
                <button type="submit" class="inline-flex min-h-[48px] items-center justify-center bg-white px-6 text-sm font-medium text-deep hover:bg-white/90">
                  Subscribe
                </button>
              </form>
              @if (newsletterForm.invalid && newsletterForm.touched) {
                <p class="mt-2 text-sm text-brand">Enter a valid email address.</p>
              }
            }
          </div>
          <img
            src="https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&w=1600&q=80"
            alt=""
            class="h-64 w-full object-cover object-center sm:h-80 lg:h-full lg:min-h-[360px]"
          />
        </div>
      </section>

      <section class="bg-deep text-white">
        <app-container>
          <div class="max-w-3xl py-8 sm:py-10">
            <p class="text-xs font-semibold uppercase tracking-widest text-brand">{{ home.careers.eyebrow }}</p>
            <h2 class="mt-2 font-serif text-3xl">{{ home.careers.title }}</h2>
            <p class="mt-3 text-base leading-7 text-white/85">{{ home.careers.body }}</p>
            <a routerLink="/careers" class="mt-5 inline-flex min-h-[44px] items-center rounded-sm bg-white px-5 text-sm font-medium text-brand">
              {{ home.careers.cta }}
            </a>
          </div>
        </app-container>
      </section>

      <section class="border-t border-light bg-light py-8 sm:py-10">
        <app-container>
          <p class="text-xs font-semibold uppercase tracking-widest text-brand">{{ home.impact.eyebrow }}</p>
          <h2 class="mt-3 max-w-3xl font-serif text-3xl text-deep sm:text-4xl">{{ home.impact.title }}</h2>
          <p class="mt-4 text-lg text-ink">{{ home.impact.program }}</p>
          <p class="mt-2 max-w-2xl text-base text-muted">{{ home.impact.line }}</p>
          <a routerLink="/programs/high-schools" class="mt-6 inline-flex min-h-[44px] items-center rounded-sm bg-brand px-5 text-sm font-medium text-white hover:bg-deep">
            Si for High Schools
          </a>
        </app-container>
      </section>
    </div>
  `,
})
export class HomePageComponent {
  readonly home = HOME;
  readonly stories = STORIES;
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
