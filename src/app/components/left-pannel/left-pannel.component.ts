import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderItemsService } from '../../services/order-items.service';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-left-pannel',
  templateUrl: './left-pannel.component.html',
  styleUrls: ['./left-pannel.component.css'],
})
export class LeftPannelComponent implements OnInit {
  userRole: string | null = null;
  constructor(
    private orderItemsService: OrderItemsService,
    private router: Router,
    private http: HttpClient
  ) {}

  downloadProductReport(): void {
    this.http
      .get('http://localhost:8081/api/products/report/pdf', {
        responseType: 'blob',
      })
      .subscribe({
        next: (blob) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = 'products_report.pdf';
          a.click();
          window.URL.revokeObjectURL(url);
        },
        error: (err) => {
          console.error('Download error:', err);
        },
      });
  }

  ngOnInit(): void {
    // Get user role from localStorage
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        this.userRole = user.role || null;
      } catch (e) {
        this.userRole = null;
      }
    }
    this.orderItemsService.getOrderItems().subscribe({
      next: (data) => {
        console.log('Fetched order items:', data);
      },
      error: (err) => {
        console.error('Failed to fetch order items:', err);
      },
    });
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}
