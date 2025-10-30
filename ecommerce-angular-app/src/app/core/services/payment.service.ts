import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Payment } from '../../models/payment.model';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = `${environment.apiUrl}/api/payments`;

  constructor(private http: HttpClient) {}

  createPayment(paymentData: Payment): Observable<Payment> {
    return this.http.post<Payment>(this.apiUrl, paymentData);
  }

  getUserPayments(): Observable<Payment[]> {
    return this.http.get<Payment[]>(this.apiUrl);
  }

  getPaymentById(paymentId: string): Observable<Payment> {
    return this.http.get<Payment>(`${this.apiUrl}/${paymentId}`);
  }

  updatePayment(paymentId: string, status: string): Observable<Payment> {
    return this.http.put<Payment>(`${this.apiUrl}/${paymentId}`, { status });
  }
}