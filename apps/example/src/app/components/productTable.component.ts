import { Component, Input, QueryList, ViewChildren } from '@angular/core';
import { Model, Product } from '../model';
import { PaIteratorDirective } from '../common/iterator.directive';
import { PaCellColor } from '../common/cellColor.directive';
import {
  CurrencyPipe,
  DatePipe,
  DecimalPipe,
  I18nPluralPipe,
  I18nSelectPipe,
  JsonPipe,
  KeyValuePipe,
  LowerCasePipe,
  PercentPipe,
  registerLocaleData,
  SlicePipe,
  TitleCasePipe,
  UpperCasePipe,
} from '@angular/common';
import { PaAddTaxPipe } from '../common/addTax.pipe';
import { FormsModule } from '@angular/forms';
import { PaCategoryFilterPipe } from '../common/categoryFilter.pipe';
import { PaDiscountDisplayComponent } from './discountDisplay.component';
import { PaDiscountEditorComponent } from './discountEditor.component';
import { DiscountService } from '../common/discount.service';
import { PaDiscountPipe } from '../common/discount.pipe';
import { PaDiscountAmountDirective } from '../common/discountAmount.directive';
import { LogService } from '../common/log.service';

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
    DatePipe,
    UpperCasePipe,
    LowerCasePipe,
    TitleCasePipe,
    JsonPipe,
    SlicePipe,
    KeyValuePipe,
    I18nSelectPipe,
    I18nPluralPipe,
    PaDiscountDisplayComponent,
    PaDiscountEditorComponent,
    PaDiscountPipe,
    PaDiscountAmountDirective,
  ],
  providers: [LogService, DiscountService],
})
export class ProductTableComponent {
  // @Input('model')
  // dataModel!: Model;
  taxRate: number = 0;
  categoryFilter: string | undefined;
  itemCount: number = 3;
  dateObject: Date = new Date(2020, 1, 20);
  dateString: string = '2020-02-20T00:00:00.000Z';
  dateNumber: number = 1582156800000;

  selectMap = { Watersports: 'stay dry', Soccer: 'score goals', other: 'have fun' };
  numberMap = { '=1': 'one product', '=2': 'two products', other: '# products' };
  // discounter: DiscountService = new DiscountService();

  constructor(private dataModel: Model) {}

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
