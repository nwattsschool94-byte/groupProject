import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AuthService } from '../services/auth';
import { FormsModule } from '@angular/forms'; 
import { trigger, style, animate, transition } from '@angular/animations';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.css'],
  animations: [
    trigger('slideInForm', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('400ms ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('400ms ease-in', style({ transform: 'translateX(100%)', opacity: 0 }))
      ])
    ])
  ]
})
export class AuthComponent {

  // 🔥 These now connect HomeComponent <→> AuthComponent via two-way binding

  @Input() username: string = '';
  @Output() usernameChange = new EventEmitter<string>();

  @Input() email: string = '';
  @Output() emailChange = new EventEmitter<string>();

  @Input() password: string = '';
  @Output() passwordChange = new EventEmitter<string>();

  @Input() message: string = '';
  @Output() messageChange = new EventEmitter<string>();

  @Input() isRegisterMode: boolean = true;
  @Output() isRegisterModeChange = new EventEmitter<boolean>();
  @Output() closeForm = new EventEmitter<void>();
  @Output() loginSuccess = new EventEmitter<string>();


   showRegister = false;
   isCounselor = false;
   isCounselorForm = false;

  constructor(private authService: AuthService) {}

  // --- Registration ---
register(isCounselor: boolean) {
  const user = {
    username: this.username,
    email: this.email,
    password: this.password,
    is_counselor: isCounselor
  };

  this.authService.register(user).subscribe({
    next: (res: any) => {
      this.message = 'Account created successfully!';
      this.messageChange.emit(this.message);
      this.closeForm.emit();
    },
    error: (err: any) => {
      this.message = err.error.error || 'Registration failed.';
      this.messageChange.emit(this.message);
    }
  });
}



  // --- Login ---
login() {
  this.authService.login(this.username, this.password).subscribe({
    next: (res: any) => {
      this.message = `Welcome back, ${res.username}!`;
      this.messageChange.emit(this.message);

        this.closeForm.emit();

      // 🔥 Send role to HomeComponent
      if (res.is_counselor) {
        this.loginSuccess.emit("counselor");
      } else {
        this.loginSuccess.emit("youth");
      }
    },
    error: (err: any) => {
      this.message = err.error.error || 'Login failed.';
      this.messageChange.emit(this.message);
    }
  });
}

toggleRegister() {
  this.isRegisterMode = !this.isRegisterMode;
  this.isRegisterModeChange.emit(this.isRegisterMode);

  if (!this.isRegisterMode) {
    this.email = '';
    this.emailChange.emit(this.email);
  }
}

}
