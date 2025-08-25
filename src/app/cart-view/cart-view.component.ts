import { Component } from '@angular/core';
import { CartService } from '../cart.service';
import { Product } from '../product/product';
import { FormBuilder, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-cart-view',
  standalone: false,
  templateUrl: './cart-view.component.html',
  styleUrl: './cart-view.component.css'
})
export class CartViewComponent {
  items: Product[] = [];
  checkoutForm: any;
  constructor(private cartService: CartService, private fromBuilder: FormBuilder) { }

  ngOnInit() {
    this.items = this.cartService.getItems();
    this.checkoutForm = this.fromBuilder.group({
      name:'',
      address: ''
    });
  }

  onSubmit(checkoutForm: FormGroup) {
    this.items = this.cartService.clearCart();
    console.warn('Your order has been submitted', this.checkoutForm.value);
    this.checkoutForm.reset();
  }

  removeFromCart(productId: number) {
    const product = this.items.find(product => product.id === productId);
    if (!product) {
      return;
    }
    this.cartService.removeItem(product.id);
    this.items = this.cartService.getItems();
    //window.alert('Your product has been removed from the cart! Product: ' + product.name);
  }

  clearCart() {
    this.cartService.clearCart();
    this.items = this.cartService.getItems();
    //window.alert('Your cart has been cleared!');
  }
}
