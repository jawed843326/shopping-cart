import { Component, OnInit } from '@angular/core';
import { Product } from '../product/product';
import { ProductService } from '../product.service';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-product-list',
  standalone: false,
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit{

  private products: Product[] = [];

  constructor(private productService: ProductService, private router: Router) {

  }
  ngOnInit(): void {
    this.productService.fetchProducts();
    this.productService.products$.subscribe((data: Product[]) => {
      this.products = data;
    });
  }

  getProducts() {
    return this.products;
  }

  share(product: Product) {
    window.alert('The product has been shared! Product: ' + product.name);
  }

  onNotify(product: Product) {
    window.alert('You will be notified when the product goes on sale! Product: ' + product.name);
  }

}
