import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-link-icon',
  standalone: true,
  templateUrl: './link-icon.component.html',
})
export class LinkIconComponent {
  @Input() class = '';
}
