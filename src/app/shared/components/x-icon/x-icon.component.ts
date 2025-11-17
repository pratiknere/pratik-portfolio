import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-x-icon',
  standalone: true,
  templateUrl: './x-icon.component.html',
})
export class XIconComponent {
  @Input() class = '';
}
