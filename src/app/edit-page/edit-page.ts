import { Component, ChangeDetectorRef, OnInit, inject } from '@angular/core';
import { FormsModule } from "@angular/forms"

import { Data } from '../data';
import { Item } from '../item';
import { EditPageItem } from "../edit-page-item/edit-page-item";

@Component({
  selector: 'app-edit-page',
  imports: [FormsModule, EditPageItem],
  templateUrl: './edit-page.html',
  styleUrl: './edit-page.scss',
})
export class EditPage implements OnInit {
  items: Item[] = [];

  private readonly data: Data = inject(Data);
  private readonly changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);

  id = 0;
  name = 'noitem';
  desc = 'nodesc';
  price = 0;
  amount = 0;
  image_path = 'noimage';

  ngOnInit() {
    this.load()
  }

  onSubmit() {
    console.log(this.id, this.name, this.desc, this.price, this.amount, this.image_path)
    this.data.newItem({
      id: this.id,
      name: this.name,
      desc: this.desc, 
      price: this.price,
      amount: this.amount,
      image_path: this.image_path
    })
    this.changeDetectorRef.detectChanges();
    this.load()
  }

  removeItem(id: number) {
    this.data.removeItem(id)
    this.changeDetectorRef.detectChanges();
    this.load()
  }
  load() {
    this.data.getItems().subscribe({
      next: (data) => { 
        this.items = data; 
        console.log('app', 'items loaded'); 
        this.changeDetectorRef.detectChanges();
        },
      error: () => { 
        console.log('app', 'items failed to load');
        this.changeDetectorRef.detectChanges();
      }
    });
  }
}
