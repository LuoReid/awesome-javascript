import { NgModule } from '@angular/core';
import { ModelModule } from '../model';
import { LogService } from './log.service';
import { DiscountService } from './discount.service';
import { PaDisplayValueDirective, VALUE_SERVICE } from './valueDisplay.directive';
import { PaAddTaxPipe } from './addTax.pipe';
import { PaAttrDirective } from './attr.directive';
import { PaCategoryFilterPipe } from './categoryFilter.pipe';
import { PaCellColorSwitcher } from './cellColorSwitcher.directive';
import { PaDiscountPipe } from './discount.pipe';
import { PaDiscountAmountDirective } from './discountAmount.directive';
import { PaCellColor } from './cellColor.directive';
import { PaIteratorDirective } from './iterator.directive';
import { PaStructureDirective } from './structure.directive';
import { PaModel } from './twoway.directive';

@NgModule({
  imports: [
    ModelModule,
    PaAddTaxPipe,
    PaAttrDirective,
    PaCategoryFilterPipe,
    PaCellColor,
    PaCellColorSwitcher,
    PaDiscountPipe,
    PaDiscountPipe,
    PaDiscountAmountDirective,
    PaIteratorDirective,
    PaStructureDirective,
    PaModel,
    PaDisplayValueDirective,
  ],
  providers: [LogService, DiscountService, { provide: VALUE_SERVICE, useValue: 'Apples' }],
  exports: [
    PaAddTaxPipe,
    PaAttrDirective,
    PaCategoryFilterPipe,
    PaCellColor,
    PaCellColorSwitcher,
    PaDiscountPipe,
    PaDiscountPipe,
    PaDiscountAmountDirective,
    PaIteratorDirective,
    PaStructureDirective,
    PaModel,
    PaDisplayValueDirective,
  ],
})
export class CommonModule {}
