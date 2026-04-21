import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import {MatBadgeModule} from '@angular/material/badge';
import { RouterOutlet } from "@angular/router";
@Component({
  selector: 'app-main',
  standalone: true,
  imports: [MatDividerModule, MatIconModule, MatButtonModule, CommonModule, MatFormFieldModule, MatInputModule, MatBadgeModule, RouterOutlet],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent implements OnInit {

  user = JSON.parse(sessionStorage.getItem('user') || 'null');
  menuItems = [
    { label: 'Dashboard', route: '/dashboard', icon: 'home' },
    { label: 'Documents', route: '/Document', icon: 'article' },
    { label: 'User Stories', route: '/user-stories', icon: 'calendar_today' },
    { label: 'Settings', route: '/settings', icon: 'settings'},
    { label: 'Sprints', route: '/sprints', icon: 'calendar_month'},
    { label: 'Reports', route: '/report', icon: 'settings'},
    { label: 'Test Cases', route: '/test-cases', icon: 'biotech'},
    { label: 'Analytics', route: '/analytics', icon: 'analytics'},
    // { label: 'Reports', route: '/settings', icon: 'settings'},
    // { label: 'Settings', route: '/settings', icon: 'settings'},

    
  ];

  ngOnInit(): void {
    console.log('Auth User in MainComponent:', JSON.parse(sessionStorage.getItem('user') || 'null'));

  }
  

}
