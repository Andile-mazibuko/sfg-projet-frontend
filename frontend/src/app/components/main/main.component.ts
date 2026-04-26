import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule} from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatBadgeModule} from '@angular/material/badge';
import { Router, RouterOutlet } from "@angular/router";
import { MatDialog, MatDialogModule} from '@angular/material/dialog'
import { UserComponent } from '../user/user.component';
import { User } from '../../models/user';
@Component({
  selector: 'app-main',
  standalone: true,
  imports: [MatDividerModule, MatIconModule, MatButtonModule, CommonModule, MatFormFieldModule, MatInputModule, MatBadgeModule, RouterOutlet,MatDialogModule],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent implements OnInit {

  user: User = JSON.parse(sessionStorage.getItem('user') || 'null');
  menuItems = [
    { label: 'Dashboard', route: '/dashboard', icon: 'home', isActive: true },
    { label: 'Documents', route: '/documents', icon: 'article', isActive: false },
    { label: 'User Stories', route: '/user-stories', icon: 'calendar_today', isActive: false },
    { label: 'Sprints', route: '/sprints', icon: 'calendar_month', isActive: false },
    { label: 'Reports', route: '/report', icon: 'auto_stories', isActive: false },
    { label: 'Test Cases', route: '/test-cases', icon: 'biotech', isActive: false },
    { label: 'Analytics', route: '/analytics', icon: 'analytics', isActive: false },
    { label: 'Settings', route: '/settings', icon: 'settings', isActive: false },
    // { label: 'Reports', route: '/settings', icon: 'settings'},
    // { label: 'Settings', route: '/settings', icon: 'settings'},

    
  ];

  constructor(private router: Router,private dialog: MatDialog) { }
  ngOnInit(): void {
    console.log('Auth User in MainComponent:', JSON.parse(sessionStorage.getItem('user') || 'null'));
    console.log('User Documents:', JSON.parse(sessionStorage.getItem('documents') || 'null'));

  }
  logOut(): void {
    sessionStorage.removeItem('user');
    this.router.navigate(['/login']);
  }
  navigateTo(route: string): void {
    console.log('Route: ', route)
    this.router.navigate([`/main/${route}`]);
    this.menuItems.forEach(item => {
      item.isActive = (item.route === route);
    });
  }
  toogleTheme(): void{
    document.body.classList.toggle('dark');
  }

  openUserInfo(): void{
    this.dialog.open(UserComponent,{ height: "35%",width: '16%',position:{top: "7vh",right: "1%"}})
  }

}
