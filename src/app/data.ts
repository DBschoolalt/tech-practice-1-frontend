/* eslint-disable @typescript-eslint/no-explicit-any */
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { Item } from './item'
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Data {
  private readonly http: HttpClient = inject(HttpClient)
  private readonly API_URL = environment.apiUrl;


  async getItems(): Promise<any> {
    console.log('data', 'retrieving item data');
    return firstValueFrom(this.http.get(`${this.API_URL}/items`));
  }

  async newItem(item: Item): Promise<any> {
    console.log('data', `adding item [${item.id}] to items`);
    return firstValueFrom(this.http.post(`${this.API_URL}/items`, item));
  }

  async removeItem(id: number): Promise<any> {
    console.log('data', `removing item [${id}] from items`);
    return firstValueFrom(this.http.delete(`${this.API_URL}/items/${id}`));
  }

  getImagePath(image_path: string): string {
    return `${this.API_URL}/images/${image_path}`;
  }

  async getCustomers(): Promise<any> {
    console.log('data', 'retrieving customer data');
    return firstValueFrom(this.http.get(`${this.API_URL}/customers`));
  }

  async getCustomer(id: number): Promise<any> {
    console.log('data', `retrieving customer data with id of ${id}`);
    return firstValueFrom(this.http.get(`${this.API_URL}/customers/${id}`));
  }

  async addToCart(id: number, product_id: number): Promise<any> {
    console.log('data', `adding item [${product_id}] to cart [${id}]`);
    return firstValueFrom(
      this.http.post(`${this.API_URL}/customers/${id}/cart/${product_id}`, { id: 1 })
    );
  }

  async removeFromCart(id: number, product_id: number): Promise<any> {
    console.log('data', `removing item [${product_id}] from cart [${id}]`);
    return firstValueFrom(
      this.http.delete(`${this.API_URL}/customers/${id}/cart/${product_id}`)
    );
  }

  async clearCart(id: number): Promise<any> {
    console.log('data', `clearing all items in cart [${id}]`);
    return firstValueFrom(
      this.http.delete(`${this.API_URL}/customers/${id}/cart`)
    );
  }
}
