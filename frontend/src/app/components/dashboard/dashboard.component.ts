import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {MatProgressBarModule} from '@angular/material/progress-bar';
import { DocService } from '../../services/doc.service';
import {MatStepperModule} from '@angular/material/stepper';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,MatIconModule,MatButtonModule,MatProgressBarModule,MatStepperModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  fileName!: string;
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
  ];

  constructor(private docService: DocService){}

  ngOnInit(): void {
    
  }
  onFileSelected(event: any): void {
    const files: FileList = event.target.files;
    console.log('Selected files:', files[0].name);
    this.fileName = files[0].name;
    // Here you can implement the logic to upload the files to the server or process them as needed.
  }
  uploadFile(): void{

  }
}
