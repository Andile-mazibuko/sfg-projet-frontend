import { Component, Inject, OnInit } from '@angular/core';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from "@angular/material/button";
import { MatDividerModule } from "@angular/material/divider";
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from "@angular/material/icon";
import { AddFeatureComponent } from '../add-feature/add-feature.component';
import { Sprint, UserStory } from '../../models/document';
import { MatSnackBar } from '@angular/material/snack-bar';
import { FormsModule } from "@angular/forms";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-new-sprint',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, MatDividerModule, MatSelectModule, MatIconModule, FormsModule, CommonModule],
  templateUrl: './add-new-sprint.component.html',
  styleUrl: './add-new-sprint.component.scss'
})
export class AddNewSprintComponent implements OnInit{

  newSprint: Sprint = {name:'',order:0,durationDays: 0, priority:'',stories:[]}

  constructor(private dialog: MatDialog,private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<AddNewSprintComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  ngOnInit(): void {
    
  }


  closeDialog(): void{
    this.dialogRef.close()
  }
  openAddFeatures(){
    const dialogRef = this.dialog.open(AddFeatureComponent,{width: "600px",});
    dialogRef.afterClosed().subscribe((data: UserStory[]) => {
      this.newSprint.stories = data
    })
  }
  addNewSprint(): void{
    // console.log(this.newSprint);
    
    if(this.newSprint.durationDays == 0 || this.newSprint.name == '' || this.newSprint.priority == ''){
      this.dialogRef.close(this.newSprint)
      this.snackBar.open("Mising fields", "close", { duration: 5000, verticalPosition: 'top'})
      return
    }
    // send back new sprint
    this.dialogRef.close(this.newSprint)
  }
}
