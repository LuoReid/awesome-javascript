import {
  ContentChild,
  ContentChildren,
  Directive,
  Input,
  QueryList,
  SimpleChange,
} from '@angular/core';
import { PaCellColor } from './cellColor.directive';

@Directive({ selector: 'table' })
export class PaCellColorSwitcher {
  @Input('paCellDarkColor')
  modelProperty!: boolean;

  @ContentChild(PaCellColor)
  contentChild!: PaCellColor;

  @ContentChildren(PaCellColor, { descendants: true })
  contentChildren!: QueryList<PaCellColor>;

  ngOnChanges(changes: { [property: string]: SimpleChange }) {
    // if (this.contentChild != null) {
    //   this.contentChild.setColor(changes['modelProperty'].currentValue);
    // }
    this.updateContentChildren(changes['modelProperty'].currentValue);
  }
  ngAfterContentInit() {
    this.contentChildren.changes.subscribe(() => {
      setTimeout(() => this.updateContentChildren(this.modelProperty), 0);
    });
  }
  private updateContentChildren(dark: boolean) {
    if (this.contentChildren != null && dark != undefined) {
      this.contentChildren.forEach((child, index) => child.setColor(index % 2 ? dark : !dark));
    }
  }
}
