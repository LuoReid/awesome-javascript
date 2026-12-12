import { Component } from '@angular/core';
import { Product } from '../model/product.model';
import { ProductRepository } from '../model/product.repository';
import { ActivatedRoute, Router } from '@angular/router';
import { NgForm } from '@angular/forms';

@Component({
  standalone: false,
  templateUrl: `./productEditor.component.html`,
})
export class ProductEditorComponent {
  editing: boolean = false;
  product: Product = new Product();

  constructor(
    private readonly repository: ProductRepository,
    private readonly router: Router,
    activeRoute: ActivatedRoute,
  ) {
    this.editing = activeRoute.snapshot.params['mode'] === 'edit';
    if (this.editing) {
      const id = Number(activeRoute.snapshot.params['id']);
      const existingProduct = repository.getProduct(id);
      if (existingProduct) {
        Object.assign(this.product, existingProduct);
      }
    }
  }

  save(form: NgForm) {
    this.repository.saveProduct(this.product);
    void this.router.navigateByUrl('/admin/main/products');
  }
}
