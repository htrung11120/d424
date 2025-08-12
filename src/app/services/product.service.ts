    import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  createdAt?: string;
  cart?: any[];
  orderItems?: any[];
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'http://localhost:8081/api/products';

  constructor(private http: HttpClient) {}

  createProduct(product: Product): Observable<Product> {
    const token = localStorage.getItem('token');
    const headers = token
      ? { headers: { Authorization: `Bearer ${token}` } }
      : {};
    return this.http.post<Product>(this.apiUrl, product, headers);
  }

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl);
  }

  getProductsBySellerId(sellerId: number): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}?sellerId=${sellerId}`);
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`);
  }

  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
