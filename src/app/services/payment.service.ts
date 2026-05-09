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

export interface PaymentResponse {
  approvalUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentService {

  private apiUrl = environment.apiUrl; // e.g. http://localhost:5000/api

  constructor(private http: HttpClient) {}

  createPayment(payment: PaymentRequest): Observable<string> {
    return this.http.post<string>(`${this.apiUrl}/payments`, payment, {
      responseType: 'text' as 'json'
    });
  }

  capturePayment(token: string, payerId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/payment/success`, {
      params: { token, PayerID: payerId }
    });
  }
}
