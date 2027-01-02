import { Pipe } from '@angular/core';
import { DiscountService } from './discount.service';
import { LogService } from './log.service';

@Pipe({ name: 'discount', pure: false, standalone: true })
export class PaDiscountPipe {
  constructor(
    private discount: DiscountService,
    private logger: LogService,
  ) {}
  transform(price: number): number {
    if (price > 100) {
      this.logger.logInfoMessage(`Large price discounted: ${price}`);
    }
    return this.discount.applyDiscount(price);
  }
}
