import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-section-heading',
  standalone: true,
  template: `
    <div class="mb-8 sm:mb-10 md:mb-12">
      <h2 [id]="headingId" class="border-l-4 border-brand pl-4 font-serif text-2xl text-deep sm:text-3xl md:text-4xl lg:text-[2.5rem]">
        {{ title }}
      </h2>
      @if (subtitle) {
        <p class="mt-3 max-w-3xl pl-5 text-base leading-relaxed text-muted sm:mt-4 sm:text-lg">
          {{ subtitle }}
        </p>
      }
    </div>
  `,
})
export class SectionHeadingComponent {
  @Input({ required: true }) title!: string;
  @Input() subtitle = '';
  @Input() headingId = '';
}
