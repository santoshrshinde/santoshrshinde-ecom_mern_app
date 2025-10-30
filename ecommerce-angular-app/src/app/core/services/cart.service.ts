import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Cart } from '../../models/cart.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = `${environment.apiUrl}/api/cart`;

  constructor(private http: HttpClient) {}

  getCart(): Observable<Cart> {
    return this.http.get<Cart>(this.apiUrl);
  }

  addToCart(productId: string, quantity: number): Observable<Cart> {
    return this.http.post<Cart>(this.apiUrl, { productId, quantity });
  }

  removeFromCart(productId: string): Observable<Cart> {
    return this.http.post<Cart>(`${this.apiUrl}/remove`, { productId });
  }

  clearCart(): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/clear`, {});
  }
}