import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../product/product';

@Component({
  selector: 'app-procuct-alert',
  standalone: false,
  templateUrl: './procuct-alert.component.html',
  styleUrl: './procuct-alert.component.css'
})
export class ProcuctAlertComponent {

  @Input() product: Product | undefined;
  @Output() notify: EventEmitter<Product> = new EventEmitter();

}
