import {
  Component,
  EventEmitter,
  Inject,
  Output,
  SkipSelf,
  ViewEncapsulation,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  FormsModule,
  NgForm,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PaDiscountDisplayComponent } from './discountDisplay.component';
import { PaDiscountEditorComponent } from './discountEditor.component';
import { VALUE_SERVICE } from '../common/valueDisplay.directive';
import { PaDisplayValueDirective } from '../common/valueDisplay.directive';
import { ProductFormGroup, Product, Model } from '../model';

@Component({
  selector: 'paProductForm',
  templateUrl: 'productForm.component.html',
  // styleUrls: ['productForm.component.css'],
  // encapsulation: ViewEncapsulation.Emulated,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    PaDiscountDisplayComponent,
    PaDiscountEditorComponent,
    PaDisplayValueDirective,
  ],
  // providers: [{ provide: VALUE_SERVICE, useValue: 'Oranges' }],
  viewProviders: [{ provide: VALUE_SERVICE, useValue: 'Oranges' }],
})
export class ProductFormComponent {
  newProduct: Product = new Product();
  // @Output('paNewProduct')
  // newProductEvent = new EventEmitter<Product>();
  formGroup: ProductFormGroup = new ProductFormGroup();
  constructor(
    private model: Model,
    @Inject(VALUE_SERVICE) @SkipSelf() private serviceValue: string,
  ) {
    console.log('Service Value: ' + serviceValue);
  }

  submitForm1() {
    (Object.keys(this.formGroup.controls) as (keyof Product)[]).forEach((key) => {
      this.newProduct[key] = this.formGroup.controls[key].value;
    });
    this.formSubmitted = true;
    if (this.formGroup.valid) {
      // this.addProduct(this.newProduct);
      // this.newProductEvent.emit(this.newProduct);
      this.model.saveProduct(this.newProduct);
      this.newProduct = new Product();
      this.formGroup.reset();
      this.formSubmitted = false;
    }
  }

  submitForm(form: any) {
    // this.newProductEvent.emit(this.newProduct);
    this.model.saveProduct(this.newProduct);
    this.newProduct = new Product();
    form.reset();
  }
  // submitForm(form: NgForm) {
  //   (Object.keys(this.formGroup.controls) as (keyof Product)[]).forEach((key) => {
  //     this.newProduct[key] = this.formGroup.controls[key].value;
  //   });
  //   this.formSubmitted = true;
  //   if (form.valid) {
  //     this.addProduct(this.newProduct);
  //     this.newProduct = new Product();
  //     form.resetForm();
  //     this.formSubmitted = false;
  //   }
  // }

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

  getFormValidationMessages(form: NgForm): string[] {
    let messages: string[] = [];
    Object.keys(form.controls).forEach((k) => {
      this.getValidationMessages(form.controls[k], k).forEach((m) => messages.push(m));
    });
    return messages;
  }
}
