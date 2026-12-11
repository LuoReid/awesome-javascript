import { Component, signal } from '@angular/core';
import { Model } from './repository.model';
// debugger;
@Component({
  selector: 'app',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('example');
  title1 = 'example';
  model: Model = new Model();
  getClasses(): string {
    return this.model.getProducts().length == 5 ? 'bg-success' : 'bg-warning';
  }
}
