import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from './product/product';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private productList: BehaviorSubject<Product[]> = new BehaviorSubject<Product[]>([]);

  products$: Observable<Product[]> = this.productList.asObservable();

  constructor(private httpClient: HttpClient) { 
    this.fetchProducts();
  }

  fetchProducts() {
    return  this.httpClient.get<Product[]>('http://localhost:8082/product-management-system/products')
    .pipe(tap(products=> {this.productList.next(products); console.log('products.....',products)})).subscribe();
  }
}
