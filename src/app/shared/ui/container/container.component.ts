import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-container',
  standalone: true,
  template: `
    <div
      class="mx-auto w-full max-w-content px-4 sm:px-6 lg:px-8 xl:max-w-content-wide xl:px-10 2xl:px-12"
      [class]="className"
    >
      <ng-content />
    </div>
  `,
})
export class ContainerComponent {
  @Input() className = '';
}
