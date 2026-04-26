import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-pdf-viewer',
  standalone: true,
  imports: [],
  templateUrl: './pdf-viewer.component.html',
  styleUrl: './pdf-viewer.component.scss'
})
export class PdfViewerComponent implements OnInit{
  safeUrl: SafeResourceUrl
  constructor(@Inject(MAT_DIALOG_DATA) public data: string,private sanitizer: DomSanitizer) {
    this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(data);
   }

  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }

createPdfUrl(bytes: any): string {
  const blob = new Blob([bytes], { type: 'application/pdf' });
  return window.URL.createObjectURL(blob);
}
}
