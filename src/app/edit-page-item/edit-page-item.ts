import { Component, Input, OnInit, Output, EventEmitter, inject} from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Item } from '../item'
import { Data } from '../data'

@Component({
  selector: 'app-edit-page-item',
  imports: [CurrencyPipe],
  templateUrl: './edit-page-item.html',
  styleUrl: './edit-page-item.scss',
})
export class EditPageItem implements OnInit {
  @Input()
  item: Item = {
      id: 1,
      name: 'coffee',
      image_path: 'coffee',
      price: 9.99,
      desc: 'beverage brewed from roasted, ground coffee beans. Dark-colored and bitter, coffee has a stimulating effect on humans due to its caffeine content',
      amount: 1,
    };

  @Output() removedItem = new EventEmitter();


  private readonly data: Data = inject(Data);
  image_path = ''

  ngOnInit() {
    this.image_path= this.data.getImagePath(this.item.image_path)
  }

  async removeItem() {
    try {
      await this.data.removeItem(this.item.id);
      console.log('cart-item', 'removed item with name "'+this.item.name+'" and id "'+this.item.id+'" from catalog');
      this.removedItem.emit();
    } catch (error) {
      console.error('cart-item', 'failed to remove item', error);
    }
  }
}
