import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-file-icon',
  standalone: true,
  imports: [],
  templateUrl: './file-icon.component.html',
  styles: ``,
})
export class FileIconComponent {
  @Input() class = '';
}
