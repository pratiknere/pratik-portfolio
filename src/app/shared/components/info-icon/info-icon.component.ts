import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-info-icon',
  standalone: true,
  templateUrl: './info-icon.component.html',
})
export class InfoIconComponent {
  @Input() class = '';
}
