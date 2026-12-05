import { Component, signal } from '@angular/core';
// debugger;
@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('example');
  title1 = 'example';
}
