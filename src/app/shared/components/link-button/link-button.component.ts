import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-link-button',
  standalone: true,
  templateUrl: './link-button.component.html',
})
export class LinkButtonComponent {
  @Input({ required: true }) href!: string;
  @Input() title = '';
  @Input() btnStyle: 'outline' | 'base' = 'outline';
}
