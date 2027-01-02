import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PaAttrDirective } from './common/attr.directive';
import { PaModel } from './common/twoway.directive';
import { PaStructureDirective } from './common/structure.directive';
import { PaIteratorDirective } from './common/iterator.directive';
import { PaCellColor } from './common/cellColor.directive';
import { PaCellColorSwitcher } from './common/cellColorSwitcher.directive';
import { ProductFormComponent } from './components/productForm.component';
import { ProductTableComponent } from './components/productTable.component';
import { PaToggleView } from './components/toggleView.component';
import { PaDisplayValueDirective } from './common/valueDisplay.directive';
import { ModelModule } from './model';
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
    ModelModule,
    CommonModule,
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
