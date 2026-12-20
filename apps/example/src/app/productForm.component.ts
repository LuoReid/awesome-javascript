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

  getValidationMessages(state: any, thingName?: string): string[] {
    let thing: string = state.path || thingName;
    let messages: string[] = [];
    if (state.errors) {
      for (let errorName in state.errors) {
        switch (errorName) {
          case 'required':
            messages.push(`You must enter a ${thing}`);
            break;
          case 'minlength':
            messages.push(
              `A ${thing} must be at least ${state.errors['minlength'].requiredLength}`,
            );
            break;
          case 'pattern':
            messages.push(`The ${thing} contains illegal characters`);
            break;
        }
      }
    }
    return messages;
  }
  formSubmitted: boolean = false;
}
