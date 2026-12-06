import { Component, Input, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { AddNewSprintComponent } from '../add-new-sprint/add-new-sprint.component';
import { Sprint, UserStory } from '../../models/document';
import { DocService } from '../../services/doc.service';
import { AddFeatureComponent } from '../add-feature/add-feature.component';
import { ProfileContainerComponent } from '../profile-container/profile-container.component';
@Component({
  selector: 'app-sprints',
  standalone: true,
  imports: [MatButtonModule, MatIconModule, CommonModule, MatDialogModule, ProfileContainerComponent],
  templateUrl: './sprints.component.html',
  styleUrl: './sprints.component.scss',
})
export class SprintsComponent implements OnInit {

  @Input() isFullScreen!: boolean
  @Input() activeDocSprints!: any 
  activeDoc: any = JSON.parse(sessionStorage.getItem("active-doc") || "null")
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
      hasBackdrop: false
    });

    dialogRef.afterClosed().subscribe((data: Sprint) =>{
      this.docService.createSprint(this.activeDoc.document.id, data).subscribe((data: any)=>{
        this.activeDocSprints.sprints = [...this.activeDocSprints.sprints, data];
        sessionStorage.setItem("active-doc", JSON.stringify(this.activeDocSprints))
      })
    })
  }

  addNewFeature(sprint: number): void{
    const dialogRef = this.dialog.open(AddFeatureComponent, {
      width: '600px',
      hasBackdrop: false
    });

    dialogRef.afterClosed().subscribe((data: UserStory[])=>{
      if(data == null || data == undefined){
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
