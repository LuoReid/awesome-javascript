import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Model } from './repository.model';
import { Product } from './product.model';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PaAttrDirective } from './attr.directive';
import { PaModel } from './twoway.directive';
import { PaStructureDirective } from './structure.directive';
import { PaIteratorDirective } from './iterator.directive';
import { PaCellColor } from './cellColor.directive';
import { PaCellColorSwitcher } from './cellColorSwitcher.directive';
import { ProductFormComponent } from './productForm.component';
import { ProductTableComponent } from './productTable.component';
import { PaToggleView } from './toggleView.component';
import { PaDisplayValueDirective } from './valueDisplay.directive.';
// debugger;
@Component({
  selector: 'app',
  imports: [
    // CommonModule,
    // FormsModule,
    // ReactiveFormsModule,
    // PaAttrDirective,
    // PaModel,
    // PaStructureDirective,
    // PaIteratorDirective,
    // PaCellColor,
    // PaCellColorSwitcher,
    ProductFormComponent,
    ProductTableComponent,
    PaToggleView,
    PaDisplayValueDirective,
  ],
  templateUrl: './app.html',
  // styles: ['/deep/ div {border:2px black solid; font-style:italic}'],
})
export class App {
  // protected readonly title = signal('example');
  // title1 = 'example';
  // // model: Model = new Model();
  // constructor(public model: Model) {}
  // addProduct(p: Product): void {
  //   this.model.saveProduct(p);
  // }
}
