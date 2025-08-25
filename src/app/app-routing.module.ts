import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductDetailsComponent } from './product-details/product-details.component';
import { ProductListComponent } from './product-list/product-list.component';
import { CartViewComponent } from './cart-view/cart-view.component';
import { ShippingComponent } from './shipping/shipping.component';
import { AuthenticationComponent } from './authentication/authentication.component';
import { AuthGuard } from './AuthGuard';

const routes: Routes = [{ path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'products', component: ProductListComponent, canActivate: [AuthGuard]},
  { path: 'products/:productId', component: ProductDetailsComponent, canActivate: [AuthGuard]},
  { path: 'cart', component: CartViewComponent, canActivate: [AuthGuard]},
  { path: 'shipping', component: ShippingComponent, canActivate: [AuthGuard]},
  { path: 'login', component: AuthenticationComponent }];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
