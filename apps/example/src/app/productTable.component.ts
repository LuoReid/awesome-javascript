import { Component, Input, QueryList, ViewChildren } from '@angular/core';
import { Model } from './repository.model';
import { Product } from './product.model';
import { PaIteratorDirective } from './iterator.directive';
import { PaCellColor } from './cellColor.directive';
import { CurrencyPipe, DecimalPipe, PercentPipe, registerLocaleData } from '@angular/common';
import { PaAddTaxPipe } from './addTax.pipe';
import { FormsModule } from '@angular/forms';
import { PaCategoryFilterPipe } from './categoryFilter.pipe';

@Component({
  selector: 'paProductTable',
  templateUrl: 'productTable.component.html',
  imports: [
    FormsModule,
    PaIteratorDirective,
    PaCellColor,
    CurrencyPipe,
    PaAddTaxPipe,
    PaCategoryFilterPipe,
    DecimalPipe,
    PercentPipe,
  ],
})
export class ProductTableComponent {
  @Input('model')
  dataModel!: Model;
  taxRate: number = 0;
  categoryFilter: string | undefined;
  itemCount: number = 3;

  getProduct(key: number): Product | undefined {
    return this.dataModel.getProduct(key);
  }
  getProducts(): Product[] {
    return this.dataModel.getProducts();
  }
  deleteProduct(key: number) {
    this.dataModel.deleteProduct(key);
  }
  showTable: boolean = true;

  @ViewChildren(PaCellColor)
  viewChildren!: QueryList<PaCellColor>;
  ngAfterViewInit() {
    this.viewChildren.changes.subscribe(() => {
      this.updateViewChildren();
    });
    this.updateViewChildren();
  }
  private updateViewChildren() {
    setTimeout(() => {
      this.viewChildren.forEach((child, index) => {
        child.setColor(!!(index % 2));
      });
    }, 0);
  }
}
