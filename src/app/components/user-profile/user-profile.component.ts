import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.css'],
})
export class UserProfileComponent implements OnInit {
  token: string | null = null;
  user: any = null;

  constructor(private router: Router, private http: HttpClient) {
    const nav = this.router.getCurrentNavigation();
    const response =
      nav?.extras.state?.['token'] || localStorage.getItem('token');
    if (typeof response === 'string') {
      this.token = response;
    } else if (response && typeof response === 'object') {
      this.token = response.token;
    }
  }

  ngOnInit(): void {
    if (this.token) {
      const headers = new HttpHeaders({
        Authorization: `Bearer ${this.token}`,
      });
      this.http
        .get('http://localhost:8081/api/auth/me', { headers })
        .subscribe({
          next: (user: any) => {
            this.user = user;
            console.log('Fetched user info:', user);
          },
          error: (err) => {
            console.error('Failed to fetch user info:', err);
          },
        });
    }
  }
}
