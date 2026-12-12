import { Component } from '@angular/core';
import { ProductRepository } from '../model/product.repository';
import { Product } from '../model/product.model';

@Component({
  standalone: false,
  templateUrl: `./productTable.component.html`,
})
export class ProductTableComponent {
  constructor(private readonly repository: ProductRepository) {}

  getProducts(): Product[] {
    return this.repository.getProducts();
  }
  deleteProduct(id: number) {
    this.repository.deleteProduct(id);
  }
}
