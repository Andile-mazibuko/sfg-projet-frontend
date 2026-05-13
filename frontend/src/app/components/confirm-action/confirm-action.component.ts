import { Component } from '@angular/core';
import { MatButton } from "@angular/material/button";
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatIconModule } from "@angular/material/icon";

@Component({
  selector: 'app-confirm-action',
  standalone: true,
  imports: [MatButton, MatIconModule],
  templateUrl: './confirm-action.component.html',
  styleUrl: './confirm-action.component.scss'
})
export class ConfirmActionComponent {

  constructor(private dalogRef: MatDialogRef<ConfirmActionComponent>){}
  
  handleUserRes(resp: boolean){
    this.dalogRef.close(resp)
  }
}
