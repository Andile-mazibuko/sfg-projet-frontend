import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { User } from '../../models/user';
import { ThemeService } from '../../services/theme.service';
import { SharedService } from '../../services/shared.service';
import { UserComponent } from '../user/user.component';
import { MatDialog } from '@angular/material/dialog';
import {MatBadgeModule} from '@angular/material/badge';
import { NotificationsComponent } from '../notifications/notifications.component';

@Component({
  selector: 'app-profile-container',
  standalone: true,
  imports: [MatIconModule, MatButtonModule, MatBadgeModule, CommonModule],
  templateUrl: './profile-container.component.html',
  styleUrl: './profile-container.component.scss',
})
export class ProfileContainerComponent implements OnInit {
  user: User | null = null;
  theme: string = localStorage.getItem('theme') || 'light';

  constructor(
    private themeService: ThemeService, 
    private sharedService: SharedService, 
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.user = this.sharedService.getUserFromSession();
  }

  toggleTheme(): void {
    const nextTheme =
      localStorage.getItem('theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    this.theme = nextTheme;
    this.themeService.toggleTheme();
  }
  openUserInfo(): void{
    this.dialog.open(UserComponent,{ height: "26%",width: '15%',position:{top: "calc(7vh + 5px)",right: "1%"}})
  }

  openNotificationsInfo(): void{
    this.dialog.open(NotificationsComponent,{ height: "70%",width: '16%',position:{top: "calc(7vh + 5px)",right: "1%"}})
  }

  get displayName(): string {
    return this.user?.userName || this.user?.fullName || this.user?.email || 'User';
  }
}
