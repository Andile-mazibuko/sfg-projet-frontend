import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { MatButton, MatButtonModule } from "@angular/material/button";
import { MatDividerModule } from "@angular/material/divider";
import { MatIconModule } from '@angular/material/icon';
import { DocumentResponse } from '../../models/document';


@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [MatButtonModule, MatDividerModule, MatIconModule, CommonModule],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss'
})
export class DocumentsComponent {
  @Input() documents!: DocumentResponse[];

}
