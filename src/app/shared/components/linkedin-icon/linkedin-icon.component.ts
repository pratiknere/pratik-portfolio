import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-linkedin-icon',
  standalone: true,
  templateUrl: './linkedin-icon.component.html',
})
export class LinkedinIconComponent {
  @Input() class = '';
}
