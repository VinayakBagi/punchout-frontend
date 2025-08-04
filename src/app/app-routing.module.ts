import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CatalogComponent } from './components/catalog/catalog.component';
import { CartComponent } from './components/cart/cart.component';
import { PunchoutReturnComponent } from './components/punchout-return/punchout-return.component';
import { OrderManagementComponent } from './components/order-management/order-management.component';

const routes: Routes = [
  { path: '', redirectTo: '/catalog', pathMatch: 'full' },
  { path: 'catalog', component: CatalogComponent },
  { path: 'cart', component: CartComponent },
  { path: 'orders', component: OrderManagementComponent },
  { path: 'punchout-return', component: PunchoutReturnComponent },
  { path: '**', redirectTo: '/catalog' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
