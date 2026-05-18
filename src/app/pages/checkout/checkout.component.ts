import { Component } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterModule } from '@angular/router';
import { PaymentService, PaymentRequest } from '../../services/payment.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, RouterModule, CurrencyPipe],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {

  isProcessing = false;

  payment: PaymentRequest = {
    orderId: '11111111-1111-1111-1111-111111111111',
    amount: 30.00,
    currency: 'USD',
    itemId: 'item999'
  };

  constructor(private paymentService: PaymentService) {}

  pay(): void {
    this.isProcessing = true;

    this.paymentService.createPayment(this.payment)
      .subscribe({
        next: (url: string) => {
          window.location.href = url;
        },
        error: (err) => {
          console.error('Payment error:', err);
          this.isProcessing = false;
          alert('Payment initialization failed. Please try again.');
        }
      });
  }
}
