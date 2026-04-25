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
}
