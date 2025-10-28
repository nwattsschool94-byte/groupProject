import { Component } from '@angular/core';
import { AuthService } from '../services/auth';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-auth',
  imports: [FormsModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.css']
})
export class AuthComponent {
  username = '';
  email = '';
  password = '';
  message = '';

  constructor(private authService: AuthService) {}

register() {
  const user = {
    username: this.username,
    email: this.email, // make sure you have an email input in your form
    password: this.password
  };

  this.authService.register(user).subscribe({
    next: (res: any) => {
      this.message = 'Account created successfully!';
    },
    error: (err: any) => {
      this.message = err.error.error || 'Registration failed.';
    }
  });
}


  login() {
    this.authService.login(this.username, this.password).subscribe({
      next: (res: any) => {
        this.message = `Welcome back, ${res.username}!`;
      },
      error: (err: any) => {
        this.message = err.error.error || 'Login failed.';
      }
    });
  }
}
