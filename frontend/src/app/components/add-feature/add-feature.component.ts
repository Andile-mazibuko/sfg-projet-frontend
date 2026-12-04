import { Component, OnInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDivider } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { UserStory } from '../../models/document';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogRef } from '@angular/material/dialog';


@Component({
  selector: 'app-add-feature',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatDivider,
    MatIconModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
    CommonModule,
    FormsModule
],
  templateUrl: './add-feature.component.html',
  styleUrl: './add-feature.component.scss',
})
export class AddFeatureComponent implements OnInit {
  tableColumns: string[] = ["feature", "userStory", "role","action"];
  userStories: UserStory[] = []
  newStory: UserStory = {feature: '',role:'', testCases: [], userStory:''}

  constructor(private snackBar: MatSnackBar, private dialogRef: MatDialogRef<AddFeatureComponent>){}
  ngOnInit(): void {
    this.createEmptyRow();
  }
  addNewFeature(): void{
    console.log(this.newStory)
    if (
        this.newStory.feature === '' ||
        this.newStory.role === '' ||
        this.newStory.userStory === ''
      ) {
        this.snackBar.open("Fill in the requred fields", "close", {duration: 5000, verticalPosition: 'top' })
        return;
      }

      this.userStories = [this.newStory,...this.userStories];
      this.newStory = {feature: '',role:'', testCases: [], userStory:''}

  }
  createEmptyRow(){
    this.userStories = [...this.userStories,{} as UserStory];
  }
  isRowValid(element: any): boolean {
  return (
      element.feature?.trim() !== '' &&
      element.userStory?.trim() !== '' &&
      element.role?.trim() !== ''
    );
  }

  closeDialog(): void{
    this.dialogRef.close();
  }
  saveUserStories(){
    // TODO: Check if there's unsaved data
    this.userStories = this.userStories.filter(item =>
      Object.keys(item).length !== 0
    );
    this.dialogRef.close(this.userStories)
  }
}
