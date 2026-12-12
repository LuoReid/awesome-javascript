import { Component } from '@angular/core';
import { Cart } from '../model/cart.model';
import { Product } from '../model/product.model';
import { ConnectionService } from '../model/connection.service';

@Component({
  standalone: false,
  templateUrl: './cartDetail.component.html',
})
export class CartDetailComponent {
  public connected: boolean = true;

  constructor(
    public cart: Cart,
    private connection: ConnectionService,
  ) {
    this.connected = this.connection.connected;
    this.connection.Changes.subscribe((state) => (this.connected = state));
  }
  updateQuantityFromEvent(product: Product, event: Event) {
    this.cart.updateQuantity(product, Number((event.target as HTMLInputElement).value));
  }
}
