import { Component, Input } from '@angular/core';
import { BadgeComponent } from '@shared/components/badge/badge.component';
import { ButtonComponent } from '@shared/components/button/button.component';
import { GithubIconComponent } from '@shared/components/github-icon/github-icon.component';
import { InfoIconComponent } from '@shared/components/info-icon/info-icon.component';
import { LinkButtonComponent } from '@shared/components/link-button/link-button.component';
import { LinkIconComponent } from '@shared/components/link-icon/link-icon.component';
import { PersonalProject } from 'src/app/models/portfolio.interface';

@Component({
  selector: 'app-project',
  standalone: true,
  imports: [
    ButtonComponent,
    LinkButtonComponent,
    GithubIconComponent,
    LinkIconComponent,
    InfoIconComponent,
    BadgeComponent,
  ],
  templateUrl: './project.component.html',
})
export class ProjectComponent {
  @Input({ required: true }) project!: PersonalProject;
}
