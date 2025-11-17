import { Component, OnInit, inject } from '@angular/core';
import { TitleComponent } from '@shared/components/title/title.component';
import { PortfolioDataService } from '@shared/services/portfolio-data.service';
import { Skills } from 'src/app/models/portfolio.interface';


@Component({
  selector: 'app-skills',
  imports: [TitleComponent],
  standalone: true,
  templateUrl: './skills.component.html',
})
export class SkillsComponent implements OnInit {
  private portfolioService = inject(PortfolioDataService);

  skillCategories: { title: string; items: string[] }[] = [];

  ngOnInit() {
    this.portfolioService.getSkills().subscribe((data: Skills) => {
      this.skillCategories = [
        { title: 'Frontend Frameworks', items: data.frontendFrameworks },
        { title: 'Frontend Technologies', items: data.frontendTechnologies },
        { title: 'Backend Technologies', items: data.backendTechnologies },
        { title: 'Databases', items: data.databases },
        { title: 'Version Control', items: data.versionControl }
      ];
    });
  }
}
