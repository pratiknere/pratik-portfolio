import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs';
import { Education, Experience, PersonalProject, Project, Skills, User } from 'src/app/models/portfolio.interface';

@Injectable({
  providedIn: 'root'
})
export class PortfolioDataService {

  constructor(private http : HttpClient) { }

  
  private dataUrl = 'assets/data/portfolio-data.json';

  // constructor(private http: HttpClient) {}
getPortfolio() {
    return this.http.get(this.dataUrl);
  }

  // Individual sections
  getUser() {
    return this.http.get<User>(this.dataUrl).pipe(map((data: any) => data.user));
  }

  getExperience() {
    return this.http.get<Experience[]>(this.dataUrl).pipe(map((data: any) => data.experience));
  }

  getProjects() {
    return this.http.get<Project[]>(this.dataUrl).pipe(map((data: any) => data.projects));
  }
  getPersonalProjects() {
    return this.http.get<PersonalProject[]>(this.dataUrl).pipe(map((data: any) => data.personalprojects));
  }

  getEducation() {
    return this.http.get<Education[]>(this.dataUrl).pipe(map((data: any) => data.education));
  }

  getSkills() {
    return this.http.get<Skills>(this.dataUrl).pipe(map((data: any) => data.skills));
  }
}
