import { NgClass } from '@angular/common';
import {
  Component,
  Input,
  Output,
  booleanAttribute,
  EventEmitter,
} from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [NgClass],
  templateUrl: './button.component.html',
})
export class ButtonComponent {
  @Input({ transform: booleanAttribute }) icon = false;
  @Input() title = '';
  @Output() btnClick = new EventEmitter<null>();
}
