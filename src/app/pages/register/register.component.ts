import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
    showError = false;
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit(form: any) {
    if (form.valid) {
      const apiUrl = 'http://localhost:8081/api/register';
      this.http.post(apiUrl, form.value).subscribe({
        next: (response: any) => {
          this.showError = false;
          this.errorMessage = '';
          this.router.navigate(['/login']);
        },
        error: (error: any) => {
          this.showError = true;
          this.errorMessage = error?.error?.message || 'Registration failed. Please try again.';
        }
      });
    }
  }
}
