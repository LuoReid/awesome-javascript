import { Component, EventEmitter, Output } from '@angular/core';
import { Product } from './product.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'paProductForm',
  templateUrl: 'productForm.component.html',
  imports: [FormsModule],
})
export class ProductFormComponent {
  newProduct: Product = new Product();
  @Output('paNewProduct')
  newProductEvent = new EventEmitter<Product>();

  submitForm(form: any) {
    this.newProductEvent.emit(this.newProduct);
    this.newProduct = new Product();
    form.reset();
  }
}
