import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class OrderItemsService {
  private apiUrl = 'http://localhost:8081/api/order-items/admin';

  private userOrdersUrl = 'http://localhost:8081/api/orders/user';

  constructor(private http: HttpClient) {
    console.log('userOrdersUrl:', this.userOrdersUrl);
  }

  getOrdersByUserId(userId: number, token: string): Observable<any[]> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get<any[]>(`${this.userOrdersUrl}/${userId}`, { headers });
  }

  getOrderItems(): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;
    return this.http.get<any>(this.apiUrl, { headers });
  }

  getOrderItemsByUserId(userId: string): Observable<any> {
    const token = localStorage.getItem('token');
    const headers = token
      ? new HttpHeaders({ Authorization: `Bearer ${token}` })
      : undefined;
    return this.http.get<any>(`${this.userOrdersUrl}/${userId}`, { headers });
  }
}
