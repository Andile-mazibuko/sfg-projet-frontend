import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserLogin } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private url = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  login(user: UserLogin): Observable<any> {
    const body = {
      email: user.email,
      password: user.password
      // keepLoggedIn: user.keepLoggedIn
    };
    return this.http.post(`${this.url}/user/login`, body);
  }
  createAccount(user: any): Observable<any> {
    const body = {
      fullName: user.fullName,
      email: user.email,
      password: user.password,
      role: user.role
      
    };
    return this.http.post(`${this.url}/user/create-account`, body);
  }

  saveSession(key: string, data: any ): void {
    sessionStorage.setItem(key, JSON.stringify(data));
  } 

}