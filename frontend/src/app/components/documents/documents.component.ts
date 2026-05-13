import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatButton, MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { DocumentResponse, Sprint } from '../../models/document';
import { MatDialog } from '@angular/material/dialog';
import { PdfViewerComponent } from '../pdf-viewer/pdf-viewer.component';
import { DocService } from '../../services/doc.service';
import { User } from '../../models/user';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConfirmActionComponent } from '../confirm-action/confirm-action.component';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [MatButtonModule, MatDividerModule, MatIconModule, CommonModule,MatProgressSpinnerModule],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss',
})
export class DocumentsComponent implements OnInit {
  user: User = JSON.parse(sessionStorage.getItem("user") || "null")
  @Input() documents!: DocumentResponse[];
  @Input() isFullScreen!: boolean
  @Input() activeDoc: any = JSON.parse(sessionStorage.getItem("active-doc") || "null")
  @Output() activeDocChange = new EventEmitter<any>();
  isProcessingFailed: boolean = false
  constructor(
    private docService: DocService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    
    if (!this.documents) {
      this.documents = JSON.parse(sessionStorage.getItem('documents') || '');
    }
    if(this.isFullScreen == undefined){
      this.isFullScreen = true;
    }
    this.docService.sortDocuments(this.documents)
    console.log('Documents',this.documents)
    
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

  reprocessDocument(doc_id: number){
    this.isProcessingFailed = true
    this.docService.repocessFailedDoc(doc_id).subscribe((failedDoc: DocumentResponse)=>{
      console.log('Prev failed: ', failedDoc)
      // update user documents
      this.docService.getUserDocuments(this.user.id!).subscribe((data: DocumentResponse[]) => {
        this.documents = data
        sessionStorage.setItem("documents", JSON.stringify(data))
      })

      if(failedDoc.status.toUpperCase() ==="PROCESSED"){
        sessionStorage.setItem("active-doc", JSON.stringify(failedDoc))
        this.activeDoc = failedDoc;
        this.activeDocChange.emit(failedDoc);
      }
      this.isProcessingFailed = false
    })
  }

  activateDocument(doc: any){
    this.docService.getDocumentSprints(doc.id).subscribe((data: Sprint[]) => {
      const newActiveDoc = { 
        document: doc,
        sprints: data
      }
      console.log(newActiveDoc)
      sessionStorage.setItem("active-doc", JSON.stringify(newActiveDoc))
      this.activeDoc = newActiveDoc;
      this.activeDocChange.emit(newActiveDoc);
    })
  }
  deleteDoc(doc: DocumentResponse): void{
    const dialogRef = this.dialog.open(ConfirmActionComponent,{ width: "300px"})
    dialogRef.afterClosed().subscribe((data: boolean)=>{
      if(data){
        this.docService.deleteDoc(doc.id).subscribe((data: boolean) => {
          if(data){
            this.snackBar.open("Document Deleted", "close", { verticalPosition: 'top'})
            this.documents = [...this.documents.filter((dc: DocumentResponse) => dc.id !== doc.id)]
            
            sessionStorage.setItem("documents", JSON.stringify(this.documents))
            return;
          }
          this.snackBar.open("Document not found", "close", { verticalPosition: 'top'})
        })
      }
    })
  }
}
