import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserLogin } from '../models/user';
import { APP_CONFIG } from '../app.config';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) { }

  login(user: UserLogin): Observable<any> {
    const body = {
      email: user.email,
      password: user.password
    };
    return this.http.post(`${APP_CONFIG.apiUrl}/user/login`, body);
  }

  logout(router: Router): void {
    sessionStorage.clear();
    router.navigate(['/login']);
  }
  createAccount(user: any): Observable<any> {
    const body = {
      fullName: user.fullName,
      email: user.email,
      password: user.password,
      role: user.role
      
    };
    return this.http.post(`${APP_CONFIG.apiUrl}/user/create-account`, body);
  }

  saveSession(key: string, data: any ): void {
    sessionStorage.setItem(key, JSON.stringify(data));
  } 

}