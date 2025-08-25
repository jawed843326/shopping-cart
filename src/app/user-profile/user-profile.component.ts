import { Component, EventEmitter, Output } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-user-profile',
  standalone: false,
  templateUrl: './user-profile.component.html',
  styleUrl: './user-profile.component.css'
})
export class UserProfileComponent {

  @Output() loggedOut: EventEmitter<boolean> = new EventEmitter();
  constructor(private authService: AuthService){}
  onLogout() {
     this.authService.logout();
     this.loggedOut.emit(true);
  }

}
