import { Component, OnInit } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-user-infor',
  templateUrl: './user-infor.component.html',
  styleUrls: ['./user-infor.component.css'],
})
export class UserInforComponent implements OnInit {
  user: any = null;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    const token = localStorage.getItem('token');
    if (token) {
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`,
      });
      this.http
        .get('http://localhost:8081/api/auth/me', { headers })
        .subscribe({
          next: (user: any) => {
            this.user = user;
          },
          error: (err) => {
            console.error('Failed to fetch user info:', err);
          },
        });
    }
  }
}
