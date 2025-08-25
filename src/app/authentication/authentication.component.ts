import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-authentication',
  standalone: false,
  templateUrl: './authentication.component.html',
  styleUrl: './authentication.component.css'
})
export class AuthenticationComponent {

  username: string = '';
  password: string = '';

  constructor(private router: Router, private authService: AuthService) {

  }

  onSubmit() {
      this.authService.login(this.username, this.password);
  }

}
