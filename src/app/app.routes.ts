import { Routes } from '@angular/router';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { SuccessComponent } from './pages/success/success.component';
import { CancelComponent } from './pages/cancel/cancel.component';
import { HistoryComponent } from './pages/history/history.component';


export const routes: Routes = [
  { path: '', redirectTo: 'checkout', pathMatch: 'full' },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'success',  component: SuccessComponent },
  { path: 'cancel',   component: CancelComponent },
  { path: 'history',  component: HistoryComponent },
  { path: '**',       redirectTo: 'checkout' }
];
