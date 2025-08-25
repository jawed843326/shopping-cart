import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private isUserLoggedIn: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(this.hasToken());
  loggedIn$: Observable<boolean> = this.isUserLoggedIn.asObservable();
  constructor(private router: Router) { }

  login(username: string, password: string) {
    if (username === 'jawed' && password === 'jawed') {
      localStorage.setItem('token', 'sample_jwt_token');
      this.isUserLoggedIn.next(true);
      this.router.navigate(['products']);
    }
  }

  hasToken():boolean {
    return !!localStorage.getItem('token');
  }
   
  logout() {
    localStorage.removeItem('token');
    this.isUserLoggedIn.next(false);
    this.router.navigate(['login']);
  }

  isAuthenticated() {
    return !!localStorage.getItem('token');
  }

}
