import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { DocService } from '../../services/doc.service';
import { MatStepperModule } from '@angular/material/stepper';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { DocumentsComponent } from '../documents/documents.component';
import { DocumentResponse } from '../../models/document';
import { SprintsComponent } from '../sprints/sprints.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatProgressBarModule,
    MatStepperModule,
    MatTabsModule,
    DocumentsComponent,
    SprintsComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  fileName!: string;
  uploadedFile!: File;
  isFileLoading: boolean = false;
  userDocuments: DocumentResponse[] = JSON.parse(
    sessionStorage.getItem('documents') || 'null',
  );
  isFullScreen: boolean = false;

  sampleData = [
    {
      name: 'Documents Uploaded',
      value: 12,
      icon: 'article',
      iconColor: '#6366f1', // primary
      bg: '#d0d9f8',
    },
    {
      name: 'Processed Documents',
      value: 8,
      icon: 'check_circle',
      iconColor: '#22c55e', // success
      bg: '#b7face',
    },
    {
      name: 'User Stories Generated',
      value: 56,
      icon: 'list_alt',
      iconColor: '#3b82f6', // info (better than warning here)
      bg: '#dbeafe',
    },
    {
      name: 'Active Sprints',
      value: 3,
      icon: 'calendar_today',
      iconColor: '#f59e0b', // warning (ongoing activity)
      bg: '#faedbb',
    },
  ];

  constructor(
    private snackBar: MatSnackBar,
    private docService: DocService,
  ) {}

  ngOnInit(): void {}
  onFileSelected(event: any): void {
    const files: FileList = event.target.files;
    this.fileName = files[0].name;
    console.log('file name', this.fileName);
    this.uploadedFile = files[0];
  }
  uploadFile(): void {
    if (this.uploadedFile == null) {
      this.snackBar.open('No file uploaded', 'close', {
        duration: 2000,
        verticalPosition: 'bottom',
      });
      return;
    }

    const user = JSON.parse(sessionStorage.getItem('user') || 'null');
    const formData = new FormData();

    formData.append('file', this.uploadedFile);
    formData.append('id', String(user.id));

    this.isFileLoading = true;
    this.docService.uploadDoc(formData).subscribe((data: any) => {
      sessionStorage.setItem('documents', data);
      console.log(data);
    });
  }
}
