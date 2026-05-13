import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { APP_CONFIG } from '../app.config';
import { Observable } from 'rxjs';
import { DocumentResponse, Sprint, UserStory } from '../models/document';

@Injectable({
  providedIn: 'root'
})
export class DocService {

  constructor(private http: HttpClient) { }

  uploadDoc(body: any): Observable<any>{
    return this.http.post(`${APP_CONFIG.apiUrl}/doc/upload`,body)
  }
  deleteDoc(doc_id: number): Observable<boolean>{
    return this.http.get<boolean>(`${APP_CONFIG.apiUrl}/doc/delete/${doc_id}`)
  }
  createSprint(doc_id: number, sprint: Sprint): Observable<any>{
    return this.http.post(`${APP_CONFIG.apiUrl}/doc/add-sprints/${doc_id}`,sprint)
  }

  saveUserStories(sprint_id: number, user_stories: UserStory[]): Observable<any>{
    return this.http.post(`${APP_CONFIG.apiUrl}/doc/add/user-stories/${sprint_id}`,user_stories)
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
  getDocumentSprints(doc_id: number): Observable<any>{
    return this.http.get(`${APP_CONFIG.apiUrl}/doc/sprints/${doc_id}`)
  }
  sortDocuments(documents: DocumentResponse[]): DocumentResponse[] {
  return documents.sort(
    (a, b) =>
      new Date(b.uploadDate).getTime() -
      new Date(a.uploadDate).getTime()
  );
}
}
