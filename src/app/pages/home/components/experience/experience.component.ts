import { Component, OnInit, inject } from '@angular/core';
import { ExperienceCardComponent } from '../experience-card/experience-card.component';
import { TitleComponent } from '@shared/components/title/title.component';
import { LinkButtonComponent } from '@shared/components/link-button/link-button.component';
import { Experience } from 'src/app/models/portfolio.interface';
import { PortfolioDataService } from '@shared/services/portfolio-data.service';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [ExperienceCardComponent, TitleComponent, LinkButtonComponent],
  templateUrl: './experience.component.html',
})
export class ExperienceComponent implements OnInit {
  private portfolioService = inject(PortfolioDataService);
  experiences: Experience[] = [];
  ngOnInit() {
    this.portfolioService
      .getExperience()
      .subscribe((data) => (this.experiences = data));
  }
}
