import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../services/notification.service';



@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    FormsModule,
    CommonModule
  ]
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private http: HttpClient, private router: Router, private notify: NotificationService) {}


  login() {
  this.http.post<any>('http://127.0.0.1:8000/api/token/', {
  username: this.username,
  password: this.password
}).subscribe({
  next: res => {
    localStorage.setItem('token', res.access);
    this.router.navigate(['/pokemons']);
  },
  error: err => {
    console.error('Erro no login:', err);
    this.notify.error('Usuário ou senha inválidos');
  }
});
}


}