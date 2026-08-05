import { Component, Input } from '@angular/core';
import { ContainerComponent } from '../../../../shared/ui/container/container.component';
import { SectionHeadingComponent } from '../../../../shared/ui/section-heading/section-heading.component';

@Component({
  selector: 'app-connect-section',
  standalone: true,
  imports: [ContainerComponent, SectionHeadingComponent],
  template: `
    <section id="connect" class="border-t border-light bg-light py-12 sm:py-16 md:py-24" aria-labelledby="connect-heading">
      <app-container>
        <app-section-heading headingId="connect-heading" [title]="title" />
        <ul class="grid grid-cols-1 gap-2 xs:grid-cols-2 sm:flex sm:flex-wrap sm:gap-4 md:gap-6">
          @for (link of socialLinks; track link.label) {
            <li>
              <a
                [href]="link.href"
                class="inline-flex min-h-[44px] items-center text-sm font-medium text-mid transition-colors hover:text-deep sm:text-base"
              >
                {{ link.label }}
              </a>
            </li>
          }
        </ul>
      </app-container>
    </section>
  `,
})
export class ConnectSectionComponent {
  @Input({ required: true }) title!: string;
  @Input({ required: true }) socialLinks!: { label: string; href: string }[];
}
