import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink,
    MatIconModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  // Form fields
  email: string = '';
  password: string = '';

  // Handle form submission
  handleSubmit(): void {
    if (this.email && this.password) {
      console.log('Login attempt with:', {
        email: this.email,
        password: this.password
      });
      
      // Add your login logic here
      // For example:
      // this.authService.login(this.email, this.password).subscribe(
      //   response => {
      //     // Handle successful login
      //   },
      //   error => {
      //     // Handle login error
      //   }
      // );
    }
  }
}