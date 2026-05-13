import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatFormField, MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import {MatSelectModule} from '@angular/material/select';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddNewSprintComponent } from '../add-new-sprint/add-new-sprint.component';
import { Sprint, UserStory } from '../../models/document';
import { DocService } from '../../services/doc.service';
import { AddFeatureComponent } from '../add-feature/add-feature.component';
@Component({
  selector: 'app-sprints',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, MatTreeModule, CommonModule, MatFormFieldModule,MatInputModule,MatSelectModule, MatDialogModule],
  templateUrl: './sprints.component.html',
  styleUrl: './sprints.component.scss',
})
export class SprintsComponent implements OnInit {

  @Input() isFullScreen!: boolean
  @Input() activeDocSprints!: any 
  activeDoc: any = JSON.parse(sessionStorage.getItem("active-doc") || "null")
  priorities!: any[] 
  isEmpty: boolean = false

  constructor(private dialog: MatDialog,private docService: DocService) {}

  ngOnInit(): void {
    if(this.isFullScreen == undefined){
      this.isFullScreen = true;
    }
    if(!this.activeDocSprints){
      this.syncData();
    }
    
  }
  ngOnChanges(): void {
    this.syncData();
  }
  syncData() {
    const stored = sessionStorage.getItem("active-doc");
    const parsed = stored ? JSON.parse(stored) : null;
    this.activeDocSprints = this.activeDocSprints ?? parsed;

    this.isEmpty = !this.activeDocSprints;
  }

  getPriorityClass(priority: string): string {
    switch (priority?.toLowerCase()) {
      case 'high':
        return 'high-priority';
      case 'medium':
        return 'medium-priority';
      case 'low':
        return 'low-priority';
      default:
        return '';
    }
  }
  addNewSprint(): void{
    const dialogRef = this.dialog.open(AddNewSprintComponent, {
      width: '500px',
      hasBackdrop: false,
      data: { activeDocSprints: this.activeDocSprints }
    });

    dialogRef.afterClosed().subscribe((data: Sprint) =>{
      // api call to create the sprint
      this.docService.createSprint(this.activeDoc.document.id, data).subscribe((data: any)=>{
        this.activeDocSprints.sprints = [...this.activeDocSprints.sprints, data];
        sessionStorage.setItem("active-doc", JSON.stringify(this.activeDocSprints))
        console.log("Sucess: ", data)
      })
    })
  }

  addNewFeature(sprint: number): void{
    const dialogRef = this.dialog.open(AddFeatureComponent, {
      width: '600px',
      hasBackdrop: false,
      data: { activeDocSprints: this.activeDocSprints }
    });

    dialogRef.afterClosed().subscribe((data: UserStory[])=>{
      if(data == null || data == undefined){
        // snackbar
        return
      }
      this.docService.saveUserStories(sprint, data).subscribe((data: UserStory[]) => {
        this.activeDocSprints.sprints = this.activeDocSprints.sprints.map((sp: Sprint) => {
          if (sp.id === sprint) {
            return {
              ...sp,
              stories: [
                ...(sp.stories ?? []),
                ...data
              ]
            };
          }
          return sp;
        });
        
        sessionStorage.setItem("active-doc", JSON.stringify(this.activeDocSprints))
      });
    })
  }
}
