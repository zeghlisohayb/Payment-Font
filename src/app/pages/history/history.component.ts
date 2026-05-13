import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  PaymentService,
  PaymentHistory
} from '../../services/payment.service';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.component.html',
  styleUrls: ['./history.component.css']
})

export class HistoryComponent implements OnInit {

  payments: PaymentHistory[] = [];

  constructor(
    private paymentService: PaymentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {

    this.paymentService.getPayments().subscribe({

      next: (data) => {

        console.log(data);

        this.payments = [...data];

        this.cdr.detectChanges();
      },

      error: (err) => {

        console.error(err);
      }
    });
  }

  getStatus(status: number): string {

    switch (status) {

      case 0:
        return 'Pending';

      case 1:
        return 'Completed';

      case 2:
        return 'Failed';

      case 3:
        return 'Refunded';

      default:
        return 'Unknown';
    }
  }

  refund(externalId: string): void {

    const confirmed = confirm(
      'Are you sure you want to refund this payment?'
    );

    if (!confirmed) return;

    this.paymentService.refundPayment(externalId).subscribe({

      next: () => {

        alert('Refund successful');

        this.paymentService.getPayments().subscribe(data => {

          this.payments = [...data];

          this.cdr.detectChanges();
        });
      },

      error: (err: any) => {

        console.error(err);

        alert('Refund failed');
      }
    });
  }
}