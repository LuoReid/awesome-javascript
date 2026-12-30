import {
  ChangeDetectorRef,
  Directive,
  Input,
  KeyValueDiffer,
  KeyValueDiffers,
  SimpleChange,
} from '@angular/core';
import { DiscountService } from './discount.service';

@Directive({ selector: 'td[pa-price]', exportAs: 'discount', standalone: true })
export class PaDiscountAmountDirective {
  private differ!: KeyValueDiffer<any, any>;
  constructor(
    private keyValueDiffers: KeyValueDiffers,
    private changeDetector: ChangeDetectorRef,
    private discount: DiscountService,
  ) {}

  @Input('pa-price')
  originalPrice!: number;
  discountedPrice!: number;
  ngOnInit() {
    this.differ = this.keyValueDiffers.find(this.discount).create();
  }
  ngOnChanges(changes: { [property: string]: SimpleChange }) {
    if (changes['originalPrice'] != null) {
      this.updateValue();
    }
  }
  ngDoCheck() {
    if (this.differ.diff(this.discount) != null) {
      this.updateValue();
    }
  }
  private updateValue() {
    this.discountedPrice = this.discount.applyDiscount(this.originalPrice);
    console.log('updateValue:', this.discountedPrice, this.originalPrice);
  }
}
