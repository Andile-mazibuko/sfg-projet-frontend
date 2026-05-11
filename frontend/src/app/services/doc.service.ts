import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { APP_CONFIG } from '../app.config';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DocService {

  constructor(private http: HttpClient) { }

  uploadDoc(body: any): Observable<any>{
    return this.http.post(`${APP_CONFIG.apiUrl}/doc/upload`,body)
  }

  getDocument(id: number) {
    return this.http.get(`${APP_CONFIG.apiUrl}/doc/pdf/${id}`, {
      responseType: 'arraybuffer'
    });
  }

  getLastProcessedDocumentInfo(user_id: number): Observable<any>{
    return this.http.get(`${APP_CONFIG.apiUrl}/doc/last-doc-info/${user_id}`)
  }
  getDocumentInfo(id: number):Observable<any>{
    return this.http.get(`${APP_CONFIG.apiUrl}/doc/${id}`)
  }
  getUserDocuments(user_id: number):Observable<any>{
    return this.http.get(`${APP_CONFIG.apiUrl}/doc/user/docs/${user_id}`)
  }

  repocessFailedDoc(doc_id: number):Observable<any>{
    return this.http.get(`${APP_CONFIG.apiUrl}/doc/process/${doc_id}`)
  }
}
