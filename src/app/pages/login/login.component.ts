import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  constructor(private http: HttpClient, private router: Router) {
    const token = localStorage.getItem('token');
    if (token) {
      this.router.navigate(['user-profile/overview']);
    }
  }

  onSubmit(form: any) {
    if (form.valid) {
      const apiUrl = 'http://localhost:8081/api/auth/login';
      const { username, password } = form.value;
      this.http.post(apiUrl, { username, password }).subscribe({
        next: (response: any) => {
          console.log('Login successful:', response);
          if (response && response.token && response.user) {
            localStorage.setItem('token', response.token);
            localStorage.setItem('user', JSON.stringify(response.user));
            this.router.navigate(['user-profile/overview']);
          } else if (response && response.token) {
            localStorage.setItem('token', response.token);
            this.router.navigate(['user-profile/overview']);
          } else {
            console.error('No token found in response.');
          }
        },
        error: (error: any) => {
          console.error('Login failed:', error);
        },
      });
    }
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
}


