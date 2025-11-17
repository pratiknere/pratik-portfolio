import { Component, inject, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PortfolioDataService } from '@shared/services/portfolio-data.service';

export interface Education {
  school: string;
  degree: string;
  startDate: string;
  endDate: string;
  description: string;
}

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './education.component.html',
})
export class EducationComponent implements OnInit{
   portfolioService = inject(PortfolioDataService)
   educationList: Education[] = []

   ngOnInit(){
    this.portfolioService.getEducation().subscribe( data => this.educationList = data)
   }
    
}
