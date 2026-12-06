import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleChange, MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatDividerModule } from '@angular/material/divider';
import { User } from '../../models/user';
import { SharedService } from '../../services/shared.service';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { ThemeService } from '../../services/theme.service';
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [MatIconModule,MatSlideToggleModule,MatDividerModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {

  user: User | null;
  theme: string = localStorage.getItem('theme') || 'light';
  isThemeDark: boolean = this.theme=="dark"

  constructor(
    public sharedService: SharedService, 
    private router : Router, 
    private authService: AuthService, 
    private themeService: ThemeService,
    private dialofRef: MatDialogRef<UserComponent>
  ) {
    this.user = this.sharedService.getUserFromSession();
  }

  toggleTheme(event: MatSlideToggleChange): void {
    const nextTheme = event.checked ? 'dark' : 'light';
    this.theme = nextTheme;
    this.isThemeDark = event.checked;
    this.themeService.setTheme(nextTheme);
  }
  logOut(): void {
    this.dialofRef.close();
    this.authService.logout(this.router);
    
  }
}
