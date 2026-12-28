import {
  Component,
  EventEmitter,
  Inject,
  Output,
  SkipSelf,
  ViewEncapsulation,
} from '@angular/core';
import { Product } from './product.model';
import {
  FormControl,
  FormGroup,
  FormsModule,
  NgForm,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LimitValidator } from './limit.validator';
import { PaDiscountDisplayComponent } from './discountDisplay.component';
import { PaDiscountEditorComponent } from './discountEditor.component';
import { Model } from './repository.model';
import { VALUE_SERVICE } from './valueDisplay.directive.';
import { PaDisplayValueDirective } from './valueDisplay.directive.';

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

export class ProductFormControl extends FormControl {
  label: string;
  modelProperty: string = '';
  constructor(label: string, property: string, value: any, validator: any) {
    super(value, validator);

    this.label = label;
    this.modelProperty = property;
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

  getValidationMessage() {
    let messages: string[] = [];
    if (this.errors) {
      for (let errorName in this.errors) {
        switch (errorName) {
          case 'required':
            messages.push(`You must enter a ${this.label}`);
            break;
          case 'minlength':
            messages.push(
              `A ${this.label} must be at least ${this.errors['minlength'].requiredLength}`,
            );
            break;
          case 'maxlength':
            messages.push(
              `A ${this.label} must be at most ${this.errors['maxlength'].requiredLength}`,
            );
            break;
          case 'pattern':
            messages.push(`The ${this.label} contains illegal characters`);
            break;
          case 'limit':
            messages.push(
              `The ${this.label} cannot be more than ${this.errors['limit'].limit}, actual: ${this.errors['limit'].actual}`,
            );
            break;
        }
      }
    }
    return messages;
  }

  getFormValidationMessages(form: NgForm): string[] {
    let messages: string[] = [];
    Object.keys(form.controls).forEach((k) => {
      this.getValidationMessages(form.controls[k], k).forEach((m) => messages.push(m));
    });
    return messages;
  }
}
export class ProductFormGroup extends FormGroup {
  constructor() {
    super({
      name: new ProductFormControl('Name', 'name', '', Validators.required),
      category: new ProductFormControl(
        'Category',
        'category',
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(9),
          Validators.pattern('^[a-zA-Z ]+$'),
        ]),
      ),
      price: new ProductFormControl(
        'Price',
        'price',
        0,
        Validators.compose([
          Validators.required,
          LimitValidator.Limit(100),
          Validators.pattern('^[0-9\.]+$'),
        ]),
      ),
    });
  }

  get productControls(): ProductFormControl[] {
    return Object.keys(this.controls).map((key) => this.controls[key] as ProductFormControl);
  }
  getValidationMessages(name: string): string[] {
    const control = this.controls[name] as ProductFormControl;
    return control.getValidationMessage();
  }
  getFormValidationMessages(): string[] {
    let messages: string[] = [];
    Object.keys(this.controls).forEach((k) => {
      this.getValidationMessages(k).forEach((m) => messages.push(m));
    });
    return messages;
  }
}
