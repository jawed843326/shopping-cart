import { Injectable } from '@angular/core';
import { Product } from './product/product';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  items: Product[] = [];
  cartCount: BehaviorSubject<number> = new BehaviorSubject(0);
  cartCount$ = this.cartCount.asObservable();
  constructor(private httpClient: HttpClient) { }

  addToCart(product: Product) {
    this.items.push(product);
    this.cartCount.next(this.items.length);
  }

  getItems() {
    return this.items;
  }

  clearCart() {
    this.items = [];
    this.cartCount.next(0);
    return this.items;
  }

  removeItem(productId: number) {
    // this.items = this.items.filter(item => item.id !== productId);
    // this.cartCount.next(this.items.length);
    // return this.items;

  const index = this.items.findIndex(item => item.id === productId);
  if (index !== -1) {
    this.items.splice(index, 1);
    this.cartCount.next(this.items.length);
  }
  }

  getShippingPrices(): Observable<{type: string, price: number}[]> {
    return of([
      {
        type: 'Overnight',
        price: 25.00
      },
      {
        type: '2-Day',
        price: 15.00
      },
      {
        type: 'Postal',
        price: 10.00
      }
    ]);
  }
}
