import { Component, OnInit } from '@angular/core';
import { OrderService, Order } from '../../services/order.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css'],
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  editingOrder: Order | null = null;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.fetchOrders();
  }

  fetchOrders(): void {
    const token = localStorage.getItem('token');
    if (token) {
      this.orderService.getAllOrders(token).subscribe({
        next: (orders) => {
          this.orders = orders;
        },
        error: (err) => {
          console.error('Failed to fetch orders:', err);
        },
      });
    }
  }

  editOrder(order: Order): void {
    this.editingOrder = { ...order };
  }

  updateOrder(): void {
    if (!this.editingOrder || !this.editingOrder.id) return;
    const token = localStorage.getItem('token');
    if (token) {
      this.orderService.updateOrder(this.editingOrder.id, this.editingOrder, token).subscribe({
        next: (updated) => {
          this.fetchOrders();
          this.editingOrder = null;
        },
        error: (err) => {
          console.error('Failed to update order:', err);
        },
      });
    }
  }

  deleteOrder(id?: number): void {
    if (!id) return;
    const token = localStorage.getItem('token');
    if (token) {
      this.orderService.deleteOrder(id, token).subscribe({
        next: () => {
          this.fetchOrders();
        },
        error: (err) => {
          console.error('Failed to delete order:', err);
        },
      });
    }
  }

  cancelEdit(): void {
    this.editingOrder = null;
  }
}
