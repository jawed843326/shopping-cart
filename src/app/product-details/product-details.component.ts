import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../product/product';
import { CartService } from '../cart.service';
import { ProductService } from '../product.service';
import { filter, first } from 'rxjs';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.css'
})
export class ProductDetailsComponent implements OnInit {
  product: Product | undefined;
  products: Product[] = [];

  constructor(private route: ActivatedRoute, private cartService: CartService, private productService: ProductService) { }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const productId = params.get('productId');
  
      this.productService.products$.subscribe(data => {
        this.products = data;
        this.product = this.products.find(product => product.id === Number(productId));
      });
    });
  }

  addToCart(product: Product | undefined) {
    if (product) {
      this.cartService.addToCart(product);
    }
  }

  removeFromCart(productId: number | undefined) {
    if (!productId) {
      return;
    }
    const product = this.products.find(product => product.id === productId);
    if (!product) {
      return;
    }
    this.cartService.removeItem(product.id);
  }
}
