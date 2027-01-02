import { Component, Input } from '@angular/core';
import { DiscountService } from '../common/discount.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'paDiscountEditor',
  template: `<div class="form-group">
    <label>Discount</label>
    <input [(ngModel)]="discounter.discount" class="form-control" type="number" />
  </div>`,
  imports: [FormsModule],
})
export class PaDiscountEditorComponent {
  // @Input('discounter')
  // discounter: DiscountService = new DiscountService();
  constructor(public discounter: DiscountService) {}
}
