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

  constructor(private snackBar : MatSnackBar) { }
  ngOnInit(): void {
    
    this.logInformGroup = new FormGroup({
      username: new FormControl('', Validators.required),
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
      console.log(this.logInformGroup.value);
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
    }

  }
  showCreateAccountForm(): void {
    this.showLoginForm = !this.showLoginForm;
  }
  

}
