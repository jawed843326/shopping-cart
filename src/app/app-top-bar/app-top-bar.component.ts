import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-top-bar',
  standalone: false,
  templateUrl: './app-top-bar.component.html',
  styleUrl: './app-top-bar.component.css'
})
export class AppTopBarComponent implements OnInit {

  cartItemCount = 0;
  subscription: any;
  isUserLoggedIn: boolean = false;

  isProfileVisible:boolean=false;
  constructor(private cartService: CartService, private authService: AuthService) { 
  }

  ngOnInit() {
    this.authService.loggedIn$.subscribe((data:boolean)=> {
      this.isUserLoggedIn = data;
      this.cartService.cartCount.subscribe(count => {
        this.cartItemCount = count;
      });
    });
    
  }

  showProfile() {
     this.isProfileVisible = true;
  }

  hideProfile(){
    this.isProfileVisible = false;
  }
}
