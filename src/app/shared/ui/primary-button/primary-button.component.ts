import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  standalone: true,
  template: `
    <a
      [href]="href"
      [class]="variant === 'inverse'
        ? 'inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-white px-6 py-3 text-sm font-medium text-deep transition-colors hover:bg-light sm:w-auto'
        : 'inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-deep px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-mid sm:w-auto'"
    >
      {{ label }}
    </a>
  `,
})
export class PrimaryButtonComponent {
  @Input({ required: true }) href!: string;
  @Input({ required: true }) label!: string;
  @Input() variant: 'default' | 'inverse' = 'default';
}
