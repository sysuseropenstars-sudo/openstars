import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { COMPANY } from '../../data/site-content';
import { ContainerComponent } from '../../shared/ui/container/container.component';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [ReactiveFormsModule, ContainerComponent],
  template: `
    <header class="bg-deep text-white">
      <app-container>
        <div class="py-8 sm:py-10">
          <p class="text-xs font-semibold uppercase tracking-widest text-brand">Get in Touch</p>
          <h1 class="mt-3 font-serif text-4xl sm:text-5xl">Get in touch with Openstars</h1>
          <p class="mt-3 max-w-3xl text-base leading-7 text-white/85 sm:text-lg">
            Tell us who you are and what you’re trying to do, and we’ll reply within 48hrs.
          </p>
        </div>
      </app-container>
    </header>
    <app-container>
      <div class="max-w-xl py-6 sm:py-8">
        @if (sent()) {
          <p class="border border-brand bg-white p-6 text-base leading-relaxed text-ink">
            We’ll reply within 48hrs. This page does not have a delivery address yet, so the message stays here.
          </p>
        } @else {
          <form class="space-y-4" [formGroup]="form" (ngSubmit)="submit()">
            <label class="block text-sm font-medium text-deep">
              Name
              <input formControlName="name" type="text" autocomplete="name" class="mt-2 w-full border border-light px-3 py-3 text-base outline-none focus:border-brand" />
            </label>
            <label class="block text-sm font-medium text-deep">
              Email
              <input formControlName="email" type="email" autocomplete="email" class="mt-2 w-full border border-light px-3 py-3 text-base outline-none focus:border-brand" />
            </label>
            <label class="block text-sm font-medium text-deep">
              Who you are
              <input formControlName="who" type="text" class="mt-2 w-full border border-light px-3 py-3 text-base outline-none focus:border-brand" />
            </label>
            <label class="block text-sm font-medium text-deep">
              What you’re trying to do
              <textarea formControlName="message" rows="5" class="mt-2 w-full border border-light px-3 py-3 text-base outline-none focus:border-brand"></textarea>
            </label>
            @if (form.invalid && form.touched) {
              <p class="text-sm text-brand">Add your name, a valid email, who you are, and what you’re trying to do.</p>
            }
            <button type="submit" class="inline-flex min-h-[44px] items-center rounded-sm bg-brand px-6 text-sm font-medium text-white hover:bg-deep">
              Send
            </button>
          </form>
        }
      </div>
    </app-container>
  `,
})
export class ContactPageComponent {
  private readonly fb = inject(FormBuilder);
  readonly sent = signal(false);
  readonly form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    who: ['', Validators.required],
    message: ['', Validators.required],
  });

  constructor() {
    inject(Title).setTitle(`Get in Touch | ${COMPANY.legalName}`);
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sent.set(true);
  }
}
