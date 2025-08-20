import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import Swal from 'sweetalert2';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginData = {
    companyId: 1,
    branchId: 1,
    userName: '',
    password: '',
    rememberMe: false
  };


  constructor(private authService: AuthService, private router: Router) {}


onSubmit() {
    this.authService.login(this.loginData).subscribe({
      next: (res: any) => {
        if (res.Obj?.AccessToken) {
          this.authService.saveToken(res.Obj.AccessToken);

          Swal.fire({
            icon: 'success',
            title: 'Login Successful',
            text: 'Redirecting to store...',
            timer: 1000,
            showConfirmButton: false
          }).then(() => {
            this.router.navigate(['/store']);
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: 'Invalid credentials or token not returned'
          });
        }
      },
      error: (err) => {
        console.error('Login error', err);
        Swal.fire({
          icon: 'error',
          title: 'Login Error',
          text: 'Something went wrong. Please try again.'
        });
      }
    });
  }
}
