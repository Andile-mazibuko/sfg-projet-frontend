import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { MatDividerModule } from '@angular/material/divider';
import { User } from '../../models/user';
import { SharedService } from '../../services/shared.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [MatIconModule,MatSlideToggleModule,MatDividerModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {

  user: User | null;

  constructor(public sharedService: SharedService, private router : Router, private authService: AuthService, private dialofRef: MatDialogRef<UserComponent>) {
    this.user = this.sharedService.getUserFromSession();
  }

  logOut(): void {
    this.dialofRef.close();
    this.authService.logout(this.router);
    
  }
}
