import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { COMPANY, HOME } from '../../data/site-content';
import { ContainerComponent } from '../../shared/ui/container/container.component';

@Component({
  selector: 'app-newsletter-page',
  standalone: true,
  imports: [ReactiveFormsModule, ContainerComponent],
  template: `
    <header class="bg-[#f5f5ee] py-8 text-center sm:py-10">
      <app-container>
        <h1 class="font-serif text-4xl text-[#16140f] sm:text-5xl">Subscribe to Openstars Newsletter</h1>
        <p class="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-[#16140f]">
          Keep up with the latest news, launches, jobs, and events from the Openstars community.
        </p>
        <p class="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#16140f]/80">
          {{ featured.body }}
        </p>
        @if (sent()) {
          <p class="mx-auto mt-8 max-w-xl text-base text-[#16140f]">
            Email noted on this page. A mailing-list address was not included, so this form does not subscribe you yet.
          </p>
        } @else {
          <form class="mx-auto mt-8 flex max-w-xl flex-col gap-3 sm:flex-row" [formGroup]="form" (ngSubmit)="submit()">
            <label class="sr-only" for="newsletter-email">Email address</label>
            <input
              id="newsletter-email"
              formControlName="email"
              type="email"
              placeholder="Email address"
              autocomplete="email"
              class="min-h-[48px] flex-1 border border-[#16140f] bg-white px-4 text-base outline-none focus:border-brand"
            />
            <button type="submit" class="inline-flex min-h-[48px] items-center justify-center rounded-sm bg-brand px-6 text-sm font-medium text-white">
              Subscribe
            </button>
          </form>
          @if (form.invalid && form.touched) {
            <p class="mt-3 text-sm text-brand">Enter a valid email address.</p>
          }
        }
      </app-container>
    </header>
  `,
})
export class NewsletterPageComponent {
  readonly featured = HOME.newsletter;
  private readonly fb = inject(FormBuilder);
  readonly sent = signal(false);
  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  constructor() {
    inject(Title).setTitle(`Newsletter | ${COMPANY.legalName}`);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sent.set(true);
  }
}
