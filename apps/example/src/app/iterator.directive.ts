import {
  ChangeDetectorRef,
  DefaultIterableDiffer,
  Directive,
  Input,
  IterableDiffers,
  TemplateRef,
  ViewContainerRef,
} from '@angular/core';
import { DefaultValueAccessor } from '@angular/forms';

@Directive({ selector: '[paForOf]' })
export class PaIteratorDirective {
  private differ!: DefaultIterableDiffer<any>;
  constructor(
    private container: ViewContainerRef,
    private template: TemplateRef<Object>,
    private differs: IterableDiffers,
    private changeDetector: ChangeDetectorRef,
  ) {}

  @Input('paForOf')
  dataSource: any;

  ngOnInit() {
    // this.updateContent();
    this.differ = <DefaultIterableDiffer<any>>this.differs.find(this.dataSource).create();
  }
  ngDoCheck() {
    console.log('ngDoCheck Called');
    // this.updateContent();
    const changes = this.differ.diff(this.dataSource);
    if (changes != null) {
      console.log('ngDoCheck called, changes detected');
      const count = changes.length;
      changes.forEachAddedItem((addition) => {
        return this.container.createEmbeddedView(
          this.template,
          new PaIteratorContext(addition.item, addition.currentIndex ?? 0, count),
        );
      });
    }
  }
  private updateContent() {
    this.container.clear();
    for (let i = 0; i < this.dataSource.length; i++) {
      this.container.createEmbeddedView(
        this.template,
        new PaIteratorContext(this.dataSource[i], i, this.dataSource.length),
      );
    }
  }
}
class PaIteratorContext {
  odd: boolean;
  even: boolean;
  first: boolean;
  last: boolean;
  constructor(
    public $implicit: any,
    public index: number,
    total: number,
  ) {
    this.odd = index % 2 == 1;
    this.even = !this.odd;
    this.first = index == 0;
    this.last = index == total - 1;

    // setInterval(() => {
    //   this.odd = !this.odd;
    //   this.even = !this.even;
    //   this.$implicit.price++;
    // }, 2000);
  }
}
