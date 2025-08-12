import { Component, OnInit } from '@angular/core';
import { OrderItemsService } from '../../services/order-items.service';

@Component({
  selector: 'app-order-tracking',
  templateUrl: './order-tracking.component.html',
  styleUrls: ['./order-tracking.component.css'],
})
export class OrderTrackingComponent implements OnInit {
  orders: any[] = [];
  constructor(private orderItemsService: OrderItemsService) {}

  ngOnInit(): void {
    const userStr = localStorage.getItem('user');
    const token = localStorage.getItem('token');
    const user = userStr ? JSON.parse(userStr) : null;
    if (user && user.id && token) {
      this.orderItemsService.getOrdersByUserId(user.id, token).subscribe({
        next: (orders) => {
          console.log('Order tracking data:', orders);
          this.orders = orders;
        },
        error: (err) => {
          console.error('Failed to fetch order tracking data:', err);
        },
      });
    } else {
      console.error('User id or token not found in localStorage.');
    }
  }
}
