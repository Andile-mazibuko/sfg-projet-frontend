import { CommonModule } from '@angular/common';
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { DocService } from '../../services/doc.service';
import { MatStepper, MatStepperModule } from '@angular/material/stepper';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTabsModule } from '@angular/material/tabs';
import { DocumentsComponent } from '../documents/documents.component';
import { DocumentResponse } from '../../models/document';
import { SprintsComponent } from '../sprints/sprints.component';
import { User } from '../../models/user';
import { UserstoriesComponent } from "../userstories/userstories.component";
import { TestCasesComponent } from "../test-cases/test-cases.component";
import { Console } from 'node:console';
import { ThemeService } from '../../services/theme.service';
import { UserComponent } from '../user/user.component';
import { MatDialog } from '@angular/material/dialog';
import {MatBadgeModule} from '@angular/material/badge';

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
    UserstoriesComponent,
    TestCasesComponent, 
    MatBadgeModule
],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
 
  @ViewChild('stepper') stepper!: MatStepper;
  user!: User;
  activeDoc!: any;
  lastUploadedDoc: any;
  allCompleted = false;
  fileName!: string;
  uploadedFile!: File;
  isFileLoading: boolean = false;
  theme: string = localStorage.getItem('theme') || 'light';
  userDocuments: DocumentResponse[] = JSON.parse(
    sessionStorage.getItem('documents') || 'null',
  );
  isFullScreen: boolean = false;

  sampleData: any[] =[] 

  constructor(
    private snackBar: MatSnackBar,
    private docService: DocService,
    private themeService: ThemeService, 
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.user = JSON.parse(sessionStorage.getItem("user") || "error: 404");
    this.activeDoc = JSON.parse(sessionStorage.getItem("active-doc") || "null");


    if (this.activeDoc) {
      if (this.activeDoc.document?.status?.toUpperCase() === "PROCESSED") {
        this.allCompleted = true;
      }
      this.updateSampleData();
    } else {
      this.getLastProcessedDocumentInfo(this.user.id!);
    }
  }

  get displayName(): string {
    return this.user?.userName || this.user?.fullName || this.user?.email || 'User';
  }
  get userInitials(): string {
    return this.displayName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(name => name.charAt(0).toUpperCase())
      .join('');
  }

  toggleTheme(): void {
    const nextTheme = localStorage.getItem('theme') === 'dark' ? 'light' : 'dark';
    localStorage.setItem('theme', nextTheme);
    this.theme = nextTheme;
    this.themeService.toggleTheme();
  }

  openUserInfo(): void{
    this.dialog.open(UserComponent,{ height: "35%",width: '16%',position:{top: "7vh",right: "1%"}})
  }
  updateSampleData(): void {
    const processedDocsCount = this.userDocuments?.filter(doc => doc.status?.toUpperCase() === 'PROCESSED').length || 0;
      const sprintCount = this.activeDoc?.sprints?.length || 0;

  const userStoryCount =
    this.activeDoc?.sprints?.reduce(
      (total: number, sprint: any) =>
        total + (sprint.stories?.length || 0),
      0
    ) || 0;

  const testCaseCount =
    this.activeDoc?.sprints?.reduce(
      (total: number, sprint: any) =>
        total +
        (sprint.stories?.reduce(
          (storyTotal: number, story: any) =>
            storyTotal + (story.testCases?.length || 0),
          0
        ) || 0),
      0
    ) || 0;

    this.sampleData = [
      {
        name: 'Documents Uploaded',
        subtext: 'Across your workspace',
        value: this.userDocuments == undefined? 0: this.userDocuments.length,
        icon: 'article',
        iconColor: '#2563EB',
      },
      {
        name: 'Processed Documents',
        subtext: 'Successfully processed',
        value: processedDocsCount,
        icon: 'check_circle',
        iconColor: '#059669',
      },
      {
        name: 'User Stories Generated',
        subtext: 'For the selected document',
        value: userStoryCount,
        icon: 'list_alt',
        iconColor: '#7C3AED',
      },
      {
        name: 'Active Sprints',
        subtext: 'For the selected document',
        value: sprintCount,
        icon: 'calendar_today',
        iconColor: '#D97706',
      },
    ];
  }

  onFileSelected(event: any): void {
    this.allCompleted = false;
    const files: FileList = event.target.files;
    this.fileName = files[0].name;
    console.log('file name', this.fileName);
    this.uploadedFile = files[0];
  }
  uploadDocument(): void {
    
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
      this.lastUploadedDoc = data
      
      // update user documents
      this.docService.getUserDocuments(user.id).subscribe((data: DocumentResponse[]) => {
        console.log("All docs", data)
        this.userDocuments = data
        this.docService.sortDocuments(this.userDocuments)
        sessionStorage.setItem("documents", JSON.stringify(data))
        this.updateSampleData();
      })
      this.checkStatus(data.id)
      
    });
  }

  getLastProcessedDocumentInfo(user_id: number){
   this.docService.getLastProcessedDocumentInfo(user_id).subscribe((data: any)=> {
    this.activeDoc = data
    console.log('data', data.document.status);
    if(data.document.status && data.document.status.toUpperCase() === "PROCESSED"){
      this.allCompleted = true
    }
    this.updateSampleData();
    sessionStorage.setItem("active-doc",JSON.stringify(data))

   })
  }

  onActiveDocChanged(newActiveDoc: any): void {
    this.activeDoc = newActiveDoc;
    this.allCompleted = newActiveDoc?.document?.status?.toUpperCase() === 'PROCESSED';
    this.updateSampleData();
  }

  checkStatus(docId: number): string {
    let status = ''
    setTimeout(()=>{
      this.docService.getDocumentInfo(docId).subscribe((data: DocumentResponse)=>{
        if(data.status.toUpperCase() != "PROCESSED"){
          this.checkStatus(docId);
        }
        else{
          if (this.user?.id) {
            this.getLastProcessedDocumentInfo(this.user.id);
            this.isFileLoading = false;
          }
        }
      })
    },2000)

    return status
  }

  
}
