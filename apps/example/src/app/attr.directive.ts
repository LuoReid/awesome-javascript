import { Attribute, Directive, ElementRef } from '@angular/core';

@Directive({ selector: '[pa-attr]' })
export class PaAttrDirective {
  constructor(
    private ref: ElementRef,
    @Attribute('pa-attr') bgClass: string,
  ) {
    ref.nativeElement.classList.add(bgClass || 'bg-success', 'text-white');
  }
}
