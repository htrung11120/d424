import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Order {
  id?: number;
  totalAmount: number;
  status: string;
  orderDate?: string;
  orderItems?: any[];
}

@Injectable({ providedIn: 'root' })
export class OrderService {
  private apiUrl = 'http://localhost:8081/api/orders';

  constructor(private http: HttpClient) {}

  createOrder(order: Order, token: string): Observable<Order> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.post<Order>(this.apiUrl, order, { headers });
  }

  getAllOrders(token: string): Observable<Order[]> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get<Order[]>(this.apiUrl, { headers });
  }

  getOrderById(id: number, token: string): Observable<Order> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.get<Order>(`${this.apiUrl}/${id}`, { headers });
  }

  updateOrder(id: number, order: Order, token: string): Observable<Order> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.put<Order>(`${this.apiUrl}/${id}`, order, { headers });
  }

  deleteOrder(id: number, token: string): Observable<void> {
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });
    return this.http.delete<void>(`${this.apiUrl}/${id}`, { headers });
  }
}
