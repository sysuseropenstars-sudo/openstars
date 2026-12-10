import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-eyebrow-label',
  standalone: true,
  template: `
    <p class="mb-3 text-xs font-medium uppercase tracking-widest text-brand">{{ label }}</p>
  `,
})
export class EyebrowLabelComponent {
  @Input({ required: true }) label!: string;
}
