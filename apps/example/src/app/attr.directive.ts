import { Attribute, Directive, ElementRef, Input, SimpleChange } from '@angular/core';

@Directive({ selector: '[pa-attr]' })
export class PaAttrDirective {
  constructor(
    private ref: ElementRef,
    // @Attribute('pa-attr') bgClass: string,
  ) {
    // ref.nativeElement.classList.add(bgClass || 'bg-success', 'text-white');
  }
  @Input('pa-attr')
  bgClass?: string | null;

  ngOnInit() {
    this.ref.nativeElement.classList.add(this.bgClass || 'bg-success', 'text-white');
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
}
