import { Component, OnInit } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatButtonModule} from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';
import {MatSelectModule} from '@angular/material/select';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {MatSnackBar, MatSnackBarModule} from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';
import { UserLogin } from '../../models/user';
import { Router } from '@angular/router';
import { ThemeService } from '../../services/theme.service';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    MatFormFieldModule, 
    MatInputModule,
    MatIconModule,
    MatCheckboxModule,
    MatButtonModule,
    MatDividerModule,
    ReactiveFormsModule,
    CommonModule,
    MatSelectModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {

  logInformGroup! : FormGroup;
  signUpformGroup! : FormGroup;
  showLoginForm: boolean = true;
  userToLogin!: UserLogin;

  constructor(private auth: AuthService, private snackBar : MatSnackBar, private router: Router, private themeService: ThemeService) { }
  ngOnInit(): void {
    this.themeService.toggleTheme();
    this.logInformGroup = new FormGroup({
      email: new FormControl('', [Validators.required,Validators.email]),
      password: new FormControl('', Validators.required),
      keepLoggedIn: new FormControl(true)
    });

    this.signUpformGroup = new FormGroup({
      fullName: new FormControl('',Validators.required),
      email: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
      role: new FormControl('', Validators.required),
      confirmPassword: new FormControl('', Validators.required)
    });
  }
  userLogin(): void {
  
      this.userToLogin = this.logInformGroup.value;
     
      this.auth.login(this.userToLogin).subscribe({
        next: (response) => {
          if(response && response.error){
            this.snackBar.open(response.error, 'Close', {
              duration: 2000,
              horizontalPosition: 'center',
              verticalPosition: 'bottom',
            });
          }else if(response && response.user){
            this.auth.saveSession('user', response.user);
            this.auth.saveSession('documents', response.documents);
            this.router.navigate(['/main']);
          }
        }
      });
  }
  createUserAccount(): void {
    console.log(this.signUpformGroup.value);
    const pass = this.signUpformGroup.get('password')?.value;
    const confirmPass = this.signUpformGroup.get('confirmPassword')?.value;

    if(pass !== confirmPass){
      this.snackBar.open('Passwords do not match', 'Close', {
        duration: 2000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom',
      });
      return;
    }else{

      this.auth.createAccount(this.signUpformGroup.value).subscribe({
        next: (response) => {
          if(response && response.error){
            this.snackBar.open(response.error, 'Close', {
              duration: 5000,
              horizontalPosition: 'center',
              verticalPosition: 'bottom',
            });
          }else if(response && response.user){
            this.auth.saveSession('user', response.user);
            this.router.navigate(['/main']);
          }
        }
      });
    }

  }
  showCreateAccountForm(): void {
    this.showLoginForm = !this.showLoginForm;
  }
  

}
