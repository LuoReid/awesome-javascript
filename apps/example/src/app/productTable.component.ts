import { Component, Input } from '@angular/core';
import { Model } from './repository.model';
import { Product } from './product.model';
import { PaIteratorDirective } from './iterator.directive';

@Component({
  selector: 'paProductTable',
  templateUrl: 'productTable.component.html',
  imports: [PaIteratorDirective],
})
export class ProductTableComponent {
  @Input('model')
  dataModel!: Model;
  getProduct(key: number): Product | undefined {
    return this.dataModel.getProduct(key);
  }
  getProducts(): Product[] {
    return this.dataModel.getProducts();
  }
  deleteProduct(key: number) {
    this.dataModel.deleteProduct(key);
  }
  showTable: boolean = true;
}
