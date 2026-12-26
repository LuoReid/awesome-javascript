import { Injectable } from '@angular/core';
import { SimpleDataSource } from './datasource.model';
import { Product } from './product.model';

@Injectable()
export class Model {
  // private dataSource: SimpleDataSource;
  private products: Product[];
  private locator = (p: Product, id: number) => p.id === id;

  constructor(private dataSource: SimpleDataSource) {
    // this.dataSource = new SimpleDataSource();
    this.products = new Array<Product>();
    this.dataSource.getData().forEach((p) => this.products.push(p));
  }

  getProducts(): Product[] {
    return this.products;
  }
  getProduct(id: number): Product | undefined {
    return this.products.find((p) => this.locator(p, id))!;
  }
  saveProduct(product: Product) {
    if (product.id === undefined || product.id === 0) {
      product.id = this.generateId();
      this.products.push(product);
    } else {
      const index = this.products.findIndex((p) => this.locator(p, product.id!));
      this.products.splice(index, 1, product);
    }
  }

  deleteProduct(id: number) {
    const index = this.products.findIndex((p) => this.locator(p, id));
    if (index > -1) {
      this.products.splice(index, 1);
    }
  }

  swapProduct() {
    let p = this.products.shift();
    if (p) {
      this.products.push(new Product(p.id, p.name, p.category, p.price));
    }
  }

  private generateId(): number {
    let candidate = 100;
    while (this.getProduct(candidate) !== undefined) {
      candidate++;
    }
    return candidate;
  }
}
