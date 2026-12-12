import { ApplicationRef, Component, signal } from '@angular/core';
import { Model } from './repository.model';
import { Product } from './product.model';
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
  constructor(ref: ApplicationRef) {
    (<any>window).appRef = ref;
    (<any>window).model = this.model;
  }
  getProductByPosition(pos: number): Product {
    return this.model.getProducts()[pos];
  }
  getClassesByPosition(pos: number): string {
    let p = this.getProductByPosition(pos);
    return 'p-2 ' + (p?.price! < 50 ? 'bg-info' : 'bg-warning');
  }
  getClasses(): string {
    return this.model.getProducts().length == 5 ? 'bg-success' : 'bg-warning';
  }
  getClassesByKey(key: number): string {
    let p = this.model.getProduct(key);
    return 'p-2 ' + (p?.price! < 50 ? 'bg-info' : 'bg-warning');
  }
  getClassMap(key: number): Object {
    let p = this.model.getProduct(key);
    return {
      'text-center bg-danger': p?.name === 'Kayak',
      'bg-info': p?.price! < 50,
      'bg-warning': p?.price! >= 50,
    };
  }

  fontSizeWithUnits: string = '30px';
  fontSizeWithoutUnits: string = '30';
  getStyles(key: number): Object {
    let p = this.model.getProduct(key);
    return {
      fontSize: '30px',
      'margin.px': 100,
      color: p?.price! < 50 ? 'green' : 'red',
    };
  }
}
