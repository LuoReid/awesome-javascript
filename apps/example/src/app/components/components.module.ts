import { NgModule } from '@angular/core';
import { ProductTableComponent } from './productTable.component';
import { ProductFormComponent } from './productForm.component';

@NgModule({
  imports: [ProductFormComponent, ProductTableComponent],
  exports: [ProductFormComponent, ProductTableComponent],
})
export class ComponentsModule {}
