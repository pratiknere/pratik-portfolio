import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-github-icon',
  standalone: true,
  templateUrl: './github-icon.component.html',
})
export class GithubIconComponent {
  @Input() class = '';
}
