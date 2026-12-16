import { Component, ChangeDetectorRef, OnInit, inject } from '@angular/core';
import { FormsModule } from "@angular/forms"

import { Data } from '../data';
import { Item } from '../item';
import { StorePageItem } from "../store-page-item/store-page-item"

@Component({
  selector: 'app-store-page',
  imports: [StorePageItem, FormsModule],
  templateUrl: './store-page.html',
  styleUrl: './store-page.scss',
})
export class StorePage implements OnInit {
  items: Item[] = [];
  filteredItems: Item[] = [];
  searchTerm = ''

  ngOnInit() {
    this.load()
  }

  private readonly data: Data = inject(Data);
  private readonly changeDetectorRef: ChangeDetectorRef = inject(ChangeDetectorRef);

  filterItems(searchTerm: string) {
    const term = searchTerm.toLowerCase()
    this.filteredItems = this.items.filter((item) => item.name.toLowerCase().includes(term))
    this.changeDetectorRef.detectChanges()
  }

  load() {
    this.data.getItems().subscribe({
      next: (data) => { 
        this.items = data; 
        this.filteredItems = this.items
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
