import { Component } from '@angular/core';
import { Model } from '../model';

@Component({
  selector: 'app',
  imports: [],
  template: '<div [class]="getClasses()">Hello, World!</div>',
  styleUrl: './product.component.css',
})
export class ProductComponent {
  // model: Model = new Model();
  constructor(public model: Model) {}
  getClasses(): string {
    return this.model.getProducts().length == 5 ? 'bg-success' : 'bg-warning';
  }
}
