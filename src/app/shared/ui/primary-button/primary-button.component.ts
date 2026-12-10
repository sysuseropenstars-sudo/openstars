import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-primary-button',
  standalone: true,
  template: `
    <a
      [href]="href"
      [class]="variant === 'inverse'
        ? 'inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-paper px-6 py-3 text-sm font-medium text-brand transition-colors hover:bg-brand hover:text-paper sm:w-auto'
        : 'inline-flex min-h-[44px] w-full items-center justify-center rounded-sm bg-brand px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-deep sm:w-auto'"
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
