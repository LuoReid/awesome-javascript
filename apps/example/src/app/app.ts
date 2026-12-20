import { ApplicationRef, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Model } from './repository.model';
import { Product } from './product.model';
import {
  FormControl,
  FormGroup,
  FormsModule,
  NgForm,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { LimitValidator } from './limit.validator';
import { PaAttrDirective } from './attr.directive';
import { PaModel } from './twoway.directive';
import { PaStructureDirective } from './structure.directive';
import { PaIteratorDirective } from './iterator.directive';
import { PaCellColor } from './cellColor.directive';
import { PaCellColorSwitcher } from './cellColorSwitcher.directive';
import { ProductFormComponent } from './productForm.component';
import { ProductTableComponent } from './productTable.component';
import { PaToggleView } from './toggleView.component';
// debugger;
@Component({
  selector: 'app',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    PaAttrDirective,
    PaModel,
    PaStructureDirective,
    PaIteratorDirective,
    PaCellColor,
    PaCellColorSwitcher,
    ProductFormComponent,
    ProductTableComponent,
    PaToggleView,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('example');
  title1 = 'example';
  model: Model = new Model();
  formGroup: ProductFormGroup = new ProductFormGroup();
  showTable: boolean = false;
  darkColor: boolean = false;

  getProduct(key: number): Product | undefined {
    return this.model.getProduct(key);
  }
  getProducts(): Product[] {
    return this.model.getProducts();
  }
  selectedProduct: string | undefined = undefined;
  getSelected(p: Product): boolean {
    return this.selectedProduct === p.name;
  }
  newProduct: Product = new Product();
  get jsonProduct(): string {
    return JSON.stringify(this.newProduct);
  }
  addProduct(p: Product): void {
    this.model.saveProduct(p);
  }
  deleteProduct(key: number) {
    this.model.deleteProduct(key);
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
  submitForm(form: NgForm) {
    (Object.keys(this.formGroup.controls) as (keyof Product)[]).forEach((key) => {
      this.newProduct[key] = this.formGroup.controls[key].value;
    });
    this.formSubmitted = true;
    if (form.valid) {
      this.addProduct(this.newProduct);
      this.newProduct = new Product();
      form.resetForm();
      this.formSubmitted = false;
    }
  }
  submitForm1() {
    (Object.keys(this.formGroup.controls) as (keyof Product)[]).forEach((key) => {
      this.newProduct[key] = this.formGroup.controls[key].value;
    });
    this.formSubmitted = true;
    if (this.formGroup.valid) {
      this.addProduct(this.newProduct);
      this.newProduct = new Product();
      this.formGroup.reset();
      this.formSubmitted = false;
    }
  }
  getFormValidationMessages(form: NgForm): string[] {
    let messages: string[] = [];
    Object.keys(form.controls).forEach((k) => {
      this.getValidationMessages(form.controls[k], k).forEach((m) => messages.push(m));
    });
    return messages;
  }

  getProductCount(): number {
    console.log('getProductCount called');
    return this.model.getProducts().length;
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

  targetName: string = 'Kayak';
  removeFirstProduct(): void {
    this.model.getProducts().shift();
  }
  swapProduct(): void {
    this.model.swapProduct();
  }
  getKey(index: number, product: Product): number {
    return product.id!;
  }
  counter: number = 1;
  get nextProduct(): Product | undefined {
    return this.model.getProducts()[this.counter - 1];
  }
  showNextProduct(): void {
    const productCount = this.model.getProducts().length;
    if (productCount > 0) {
      this.counter = (this.counter % productCount) + 1;
    }
  }
  getProductPrice(id: number | undefined): number | undefined {
    if (id === undefined) {
      return undefined;
    }
    const price = this.model.getProduct(id)?.price;
    return price === undefined ? undefined : Math.floor(price);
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
