import {
  ChangeDetectorRef,
  DefaultIterableDiffer,
  Directive,
  Input,
  IterableDiffers,
  TemplateRef,
  ViewContainerRef,
  ViewRef,
} from '@angular/core';
import { DefaultValueAccessor } from '@angular/forms';

@Directive({ selector: '[paForOf]' })
export class PaIteratorDirective {
  private differ!: DefaultIterableDiffer<any>;
  private views: Map<any, PaIteratorContext> = new Map<any, PaIteratorContext>();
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
        const context = new PaIteratorContext(addition.item, addition.currentIndex ?? 0, count);
        context.view = this.container.createEmbeddedView(this.template, context);
        this.views.set(addition.trackById, context);
      });
      let removals = false;
      changes.forEachRemovedItem((removal) => {
        removals = true;
        const context = this.views.get(removal.trackById);
        if (context != null) {
          this.container.remove(this.container.indexOf(context.view));
          this.views.delete(removal.trackById);
        }
      });
      if (removals) {
        let index = 0;
        this.views.forEach((context) => context.setData(index++, this.views.size));
      }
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
  index!: number;
  odd: boolean = false;
  even: boolean = false;
  first: boolean = false;
  last: boolean = false;
  view!: ViewRef;
  constructor(
    public $implicit: any,
    public position: number,
    total: number,
  ) {
    this.setData(position, total);
    // setInterval(() => {
    //   this.odd = !this.odd;
    //   this.even = !this.even;
    //   this.$implicit.price++;
    // }, 2000);
  }
  setData(index: number, total: number) {
    this.index = index;
    this.odd = index % 2 == 1;
    this.even = !this.odd;
    this.first = index == 0;
    this.last = index == total - 1;
  }
}
