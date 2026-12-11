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
}
