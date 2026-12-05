import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule} from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { Router, RouterOutlet } from "@angular/router";
import { ThemeService } from '../../services/theme.service';
import { AuthService } from '../../services/auth.service';
@Component({
  selector: 'app-main',
  standalone: true,
  imports: [MatDividerModule, MatIconModule, MatButtonModule, CommonModule, RouterOutlet],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent implements OnInit {

  menuItems = [
    { label: 'Dashboard', route: '/dashboard', icon: 'home', isActive: true },
    { label: 'Documents', route: '/documents', icon: 'article', isActive: false },
    { label: 'User Stories', route: '/user-stories', icon: 'calendar_today', isActive: false },
    { label: 'Sprints', route: '/sprints', icon: 'calendar_month', isActive: false },
    { label: 'Test Cases', route: '/test-cases', icon: 'biotech', isActive: false },
    { label: 'Reports', route: '/report', icon: 'auto_stories', isActive: false },
    { label: 'Analytics', route: '/analytics', icon: 'analytics', isActive: false },
    { label: 'Settings', route: '/settings', icon: 'settings', isActive: false },

    
  ];

  constructor(private router: Router, private authService: AuthService, private themeService: ThemeService) { }
  ngOnInit(): void {
    this.themeService.toggleTheme();
    
  }



  logOut(router: Router): void {
    this.authService.logout(router);
  }

  navigateTo(route: string): void {
    this.router.navigate([`/main/${route}`]);
    this.menuItems.forEach(item => {
      item.isActive = (item.route === route);
    });
  }



}
