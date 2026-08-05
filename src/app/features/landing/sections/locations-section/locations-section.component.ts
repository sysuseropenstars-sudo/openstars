import { Component, Input } from '@angular/core';
import { ContainerComponent } from '../../../../shared/ui/container/container.component';
import { SectionHeadingComponent } from '../../../../shared/ui/section-heading/section-heading.component';

@Component({
  selector: 'app-locations-section',
  standalone: true,
  imports: [ContainerComponent, SectionHeadingComponent],
  template: `
    <section id="about" class="bg-white py-12 sm:py-16 md:py-24 lg:py-32" aria-labelledby="locations-heading">
      <app-container>
        <app-section-heading
          headingId="locations-heading"
          title="Our Labs"
          subtitle="Research teams across five global hubs."
        />
        <ul class="grid grid-cols-1 gap-3 xs:grid-cols-2 sm:gap-4 md:grid-cols-3 lg:grid-cols-5">
          @for (location of locations; track location) {
            <li>
              <a
                href="#"
                class="flex min-h-[52px] items-center justify-center border border-light px-4 py-3 text-center text-base font-medium text-deep transition-colors hover:border-mid hover:text-mid sm:px-6 sm:py-4 sm:text-lg"
              >
                {{ location }}
              </a>
            </li>
          }
        </ul>
      </app-container>
    </section>
  `,
})
export class LocationsSectionComponent {
  @Input({ required: true }) locations!: string[];
}
