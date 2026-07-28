import { Component,inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth-service';
@Component({
  selector: 'app-register-component',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register-component.html',
  styleUrl: './register-component.css',
})
export class RegisterComponent 
{
  user = {
    username: '',
    email: '',
    password: '',
    isActive: true,
    role: 'ROLE_USER',
  };

  private authService = inject(AuthService);
  private router = inject(Router);

  onRegister() {
    this.authService.register(this.user).subscribe({
      next: () => {
        alert('Registration successful! Redirecting to login...');
        this.router.navigate(['/login']);
      },
      error: (err) => alert('Registration failed.')
    });
  }
}
