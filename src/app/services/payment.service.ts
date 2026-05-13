import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface PaymentRequest {
  orderId: string;
  amount: number;
  currency: string;
  itemId: string;
}

export interface PaymentHistory {
  id: string;
  orderId: string;
  amount: number;
  currency: string;
  status: number;
  provider: string;
  externalId: string;
  createdAt: string;
  itemId: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  createPayment(payment: PaymentRequest): Observable<string> {

    return this.http.post<string>(
      `${this.apiUrl}/payments`,
      payment,
      {
        responseType: 'text' as 'json'
      }
    );
  }

  capturePayment(token: string, payerId: string): Observable<any> {

    return this.http.get(
      `${this.apiUrl}/payment/success`,
      {
        params: {
          token,
          PayerID: payerId
        }
      }
    );
  }

  getPayments(): Observable<PaymentHistory[]> {

    return this.http.get<PaymentHistory[]>(
      `${this.apiUrl}/payments`
    );
  }

  refundPayment(externalId: string): Observable<any> {

    return this.http.post(
      `${this.apiUrl}/payments/refund/${externalId}`,
      {}
    );
  }
}