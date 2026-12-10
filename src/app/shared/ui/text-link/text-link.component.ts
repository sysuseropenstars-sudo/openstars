import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-text-link',
  standalone: true,
  template: `
    <a
      [href]="href"
      [attr.target]="external ? '_blank' : null"
      [attr.rel]="external ? 'noopener noreferrer' : null"
      class="inline-flex min-h-[44px] items-center gap-1 text-sm font-medium text-brand transition-colors hover:text-deep sm:min-h-0"
    >
      {{ label }}
      <span aria-hidden="true">→</span>
    </a>
  `,
})
export class TextLinkComponent {
  @Input({ required: true }) href!: string;
  @Input({ required: true }) label!: string;
  @Input() external = false;
}
