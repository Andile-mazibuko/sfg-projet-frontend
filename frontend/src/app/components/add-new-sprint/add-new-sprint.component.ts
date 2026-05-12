import { Component, Inject, OnInit } from '@angular/core';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from "@angular/material/button";
import { MatDividerModule } from "@angular/material/divider";
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-add-new-sprint',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule, MatButtonModule, MatDividerModule],
  templateUrl: './add-new-sprint.component.html',
  styleUrl: './add-new-sprint.component.scss'
})
export class AddNewSprintComponent implements OnInit{

  constructor(
    public dialogRef: MatDialogRef<AddNewSprintComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
  ) {}

  ngOnInit(): void {
    
  }


  closeDialog(): void{
    this.dialogRef.close()
  }

}
