import {
  Attribute,
  Directive,
  ElementRef,
  EventEmitter,
  HostBinding,
  HostListener,
  Input,
  Output,
  SimpleChange,
} from '@angular/core';
import { Product } from '../app/model/product.model';

@Directive({ selector: '[pa-attr]' })
export class PaAttrDirective {
  constructor(
    private ref: ElementRef,
    // @Attribute('pa-attr') bgClass: string,
  ) {
    // ref.nativeElement.classList.add(bgClass || 'bg-success', 'text-white');
    this.ref.nativeElement.addEventListener('click', (_e: any) => {
      if (this.product != null) {
        this.click.emit(this.product.category);
      }
    });
  }
  @Input('pa-attr')
  @HostBinding('class')
  bgClass?: string | null;
  @Input('pa-product')
  product: Product | undefined;
  @Output('pa-category')
  click = new EventEmitter<string>();

  @HostListener('click')
  triggerCustomEvent() {
    if (this.product != null) {
      this.click.emit(this.product.category);
    }
  }

  ngOnChanges(changes: { [property: string]: SimpleChange }) {
    let change = changes['bgClass'];
    let classList = this.ref.nativeElement.classList;
    if (!change.isFirstChange() && classList.contains(change.previousValue)) {
      classList.remove(change.previousValue);
    }
    if (!classList.contains(change.currentValue)) {
      classList.add(change.currentValue);
    }
  }

  ngOnInit() {
    this.ref.nativeElement.classList.add(this.bgClass || 'bg-success', 'text-white');
  }
}
