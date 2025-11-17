import { Component, OnInit, inject } from '@angular/core';

import { ProjectComponent } from '../project/project.component';
import { TitleComponent } from '@shared/components/title/title.component';
import { PersonalProject } from 'src/app/models/portfolio.interface';
import { PortfolioDataService } from '@shared/services/portfolio-data.service';


@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectComponent, TitleComponent],
  templateUrl: './projects.component.html',
})
export class ProjectsComponent implements OnInit {
  private portfolioService = inject(PortfolioDataService);
  projects: PersonalProject[] = [];

  ngOnInit() {
    this.portfolioService.getPersonalProjects().subscribe( data => this.projects = data);
    console.log("projects",this.projects)
  }
}
