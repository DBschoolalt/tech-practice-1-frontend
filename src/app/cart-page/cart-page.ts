import { Component, ChangeDetectorRef, OnInit, inject} from '@angular/core';

import { Item } from '../item'
import { Data } from '../data';
import { CartPageItem } from "../cart-page-item/cart-page-item"

@Component({
  selector: 'app-cart-page',
  imports: [CartPageItem],
  templateUrl: './cart-page.html',
  styleUrl: './cart-page.scss',
})
export class CartPage implements OnInit {
  private readonly data: Data = inject(Data);
  private readonly changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);

  items: Item[] = [];

  ngOnInit() {
    this.load()
  }

  clearCart() {
    this.data.clearCart(1)
    this.load()
    this.changeDetectorRef.detectChanges();
  }

  async load() {
    try {
      const data = await this.data.getCustomer(1);
      this.items = data.cart;
      console.log('app', 'items loaded');
    } catch {
      console.log('app', 'items failed to load');
    } finally {
      this.changeDetectorRef.detectChanges();
    }
  }
}
