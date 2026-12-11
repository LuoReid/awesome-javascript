import { Component } from '@angular/core';
import { Model } from './repository.model';

@Component({
  selector: 'app',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class ProductComponent {
  model: Model = new Model();
}
