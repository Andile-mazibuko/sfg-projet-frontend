import { CommonModule } from '@angular/common';
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { DocumentResponse, Sprint } from '../../models/document';
import { MatDialog } from '@angular/material/dialog';
import { PdfViewerComponent } from '../pdf-viewer/pdf-viewer.component';
import { DocService } from '../../services/doc.service';
import { SharedService } from '../../services/shared.service';
import { User } from '../../models/user';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConfirmActionComponent } from '../confirm-action/confirm-action.component';
import { ProfileContainerComponent } from '../profile-container/profile-container.component';

@Component({
  selector: 'app-documents',
  standalone: true,
  imports: [MatButtonModule, MatDividerModule, MatIconModule, CommonModule, MatProgressSpinnerModule, ProfileContainerComponent],
  templateUrl: './documents.component.html',
  styleUrl: './documents.component.scss',
})
export class DocumentsComponent implements OnChanges, OnInit {
  user: User | null = null;
  @Input() documents!: DocumentResponse[];
  @Input() isFullScreen!: boolean
  @Input() activeDoc: any = JSON.parse(sessionStorage.getItem("active-doc") || "null")
  @Output() activeDocChange = new EventEmitter<any>();
  isProcessingFailed: boolean = false
  sortNewestFirst = true;
  selectedStatus = 'all';
  private allDocuments: DocumentResponse[] = [];
  private searchTerm = '';
  constructor(
    private docService: DocService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private sharedService: SharedService
  ) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['documents'] && this.documents) {
      this.allDocuments = [...this.documents];
      this.applyFilters();
    }
  }

  ngOnInit(): void {
    this.user = this.sharedService.getUserFromSession();
    
    if (!this.documents) {
      this.documents = JSON.parse(sessionStorage.getItem('documents') || '');
    }
    if(this.isFullScreen == undefined){
      this.isFullScreen = true;
    }
    this.allDocuments = [...this.documents];
    this.applyFilters();
    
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
      // update user documents
      this.docService.getUserDocuments(this.user!.id!).subscribe((data: DocumentResponse[]) => {
        this.allDocuments = data;
        this.applyFilters();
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
            this.allDocuments = this.allDocuments.filter((dc: DocumentResponse) => dc.id !== doc.id);
            this.applyFilters();
            sessionStorage.setItem("documents", JSON.stringify(this.allDocuments))
            return;
          }
          this.snackBar.open("Document not found", "close", { verticalPosition: 'top'})
        })
      }
    })
  }

  filterDocuments(event: Event): void {
    if (event.target instanceof HTMLInputElement) {
      this.searchTerm = event.target.value.trim().toLowerCase();
      this.applyFilters();
    }
  }

  filterByStatus(event: Event): void {
    if (event.target instanceof HTMLSelectElement) {
      this.selectedStatus = event.target.value;
      this.applyFilters();
    }
  }

  toggleSortOrder(): void {
    this.sortNewestFirst = !this.sortNewestFirst;
    this.applyFilters();
  }

  private applyFilters(): void {
    const filteredDocuments = this.allDocuments.filter(doc => {
      const matchesSearch = doc.fileName.toLowerCase().includes(this.searchTerm);
      const matchesStatus =
        this.selectedStatus === 'all' ||
        this.normalizeStatus(doc.status) === this.selectedStatus;
      return matchesSearch && matchesStatus;
    });
    const sortedDocuments = this.docService.sortDocuments(filteredDocuments);
    this.documents = this.sortNewestFirst
      ? sortedDocuments
      : sortedDocuments.reverse();
  }

  private normalizeStatus(status: string): string {
    const normalized = status.trim().toLowerCase();
    return normalized === 'processed' ? 'completed' : normalized;
  }
}
