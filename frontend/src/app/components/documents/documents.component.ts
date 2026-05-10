import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, Output } from '@angular/core';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { DocumentResponse } from '../../models/document';
import { MatDialog } from '@angular/material/dialog';
import { PdfViewerComponent } from '../pdf-viewer/pdf-viewer.component';
import { DocService } from '../../services/doc.service';
import { EventEmitter } from 'stream';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [MatButtonModule, MatDividerModule, MatIconModule, CommonModule],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss',
})
export class DocumentsComponent implements OnInit {
  @Input() documents!: DocumentResponse[];
  @Input() isFullScreen!: boolean
  activeDoc: any = JSON.parse(sessionStorage.getItem("active-doc") || "null")
  constructor(
    private docService: DocService,
    private dialog: MatDialog,
  ) {}

  ngOnInit(): void {
    
    if (!this.documents) {
      this.documents = JSON.parse(sessionStorage.getItem('documents') || '');
    }
    if(this.isFullScreen == undefined){
      this.isFullScreen = true;
    }

  }

  openPdf(id: number) {

    this.docService.getDocument(id).subscribe((data) => {

      const blob = new Blob([data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      this.dialog.open(PdfViewerComponent, {
        width: '40%',
        height: '90%',
        data: url,
      });
    });


  }
  downloadPdf(doc: DocumentResponse) {
    this.docService.getDocument(doc.id).subscribe((data: ArrayBuffer) => {

      const blob = new Blob([data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = doc.fileName; // file name
      a.click();

      window.URL.revokeObjectURL(url);
    });
  }

}
