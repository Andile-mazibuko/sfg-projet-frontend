import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,MatIconModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent {

sampleData = [
  {
    name: 'Documents Uploaded',
    value: 12,
    icon: 'article',
    iconColor: '#6366f1',   // primary
    bg: '#d0d9f8'
  },
  {
    name: 'Processed Documents',
    value: 8,
    icon: 'check_circle',
    iconColor: '#22c55e',   // success
    bg: '#b7face'
  },
  {
    name: 'User Stories Generated',
    value: 56,
    icon: 'list_alt',
    iconColor: '#3b82f6',   // info (better than warning here)
    bg: '#dbeafe'
  },
  {
    name: 'Active Sprints',
    value: 3,
    icon: 'calendar_today',
    iconColor: '#f59e0b',   // warning (ongoing activity)
    bg: '#faedbb'
  }
  // {
  //   name: 'Active Sprints',
  //   value: 3,
  //   icon: 'calendar_today',
  //   iconColor: '#f59e0b',   // warning (ongoing activity)
  //   bg: '#faedbb'
  // }
];
}
