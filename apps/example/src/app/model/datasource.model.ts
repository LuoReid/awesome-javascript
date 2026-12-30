import { Injectable } from '@angular/core';
import { Product } from './product.model';

@Injectable()
export class SimpleDataSource {
  private data: Product[];
  constructor() {
    this.data = new Array<Product>(
      new Product(1, 'Kayak', 'Watersports', 275),
      new Product(2, 'Lifejacket', 'Watersports', 48.95),
      new Product(3, 'Soccer Ball', 'Soccer', 19.5),
      new Product(4, 'Corner Flags', 'Soccer', 34.95),
      new Product(5, 'Stadium', 'Soccer', 79500),
    );
  }
  getData(): Product[] {
    return this.data;
  }
}
