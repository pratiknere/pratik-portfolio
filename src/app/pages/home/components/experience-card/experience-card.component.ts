import { Component, Input } from '@angular/core';

import { LinkIconComponent } from '@shared/components/link-icon/link-icon.component';
import { Experience } from 'src/app/models/portfolio.interface';

@Component({
  selector: 'app-experience-card',
  standalone: true,
  imports: [LinkIconComponent],
  templateUrl: './experience-card.component.html',
})
export class ExperienceCardComponent {
  @Input({ required: true }) experience!: Experience;
}
