import { AsyncPipe } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FileIconComponent } from '@shared/components/file-icon/file-icon.component';
import { GithubIconComponent } from '@shared/components/github-icon/github-icon.component';
import { LinkButtonComponent } from '@shared/components/link-button/link-button.component';
import { LinkedinIconComponent } from '@shared/components/linkedin-icon/linkedin-icon.component';
import { XIconComponent } from '@shared/components/x-icon/x-icon.component';
import { PortfolioDataService } from '@shared/services/portfolio-data.service';
import { Observable } from 'rxjs';
import { User } from 'src/app/models/portfolio.interface';
import Typed from 'typed.js';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    XIconComponent,
    LinkedinIconComponent,
    GithubIconComponent,
    LinkButtonComponent,
    FileIconComponent,
    AsyncPipe,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent implements OnInit {
  private portfolioService = inject(PortfolioDataService);

  user!: User;

  ngOnInit() {
    this.portfolioService.getUser().subscribe((data) => {
      this.user = data;
      console.log(this.user);
    });
  }
  ngAfterViewInit() {
    new Typed('#roleText', {
      strings: ['Frontend Developer', 'Angular Developer', 'React Devloper'],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 1000,
      loop: true,
      showCursor: true,
      cursorChar: '|',
    });
  }
}
