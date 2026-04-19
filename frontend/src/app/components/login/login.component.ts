import { Component, OnInit } from '@angular/core';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatInputModule} from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatButtonModule} from '@angular/material/button';
import {MatDividerModule} from '@angular/material/divider';
import { User } from '../../models/user';
import { FormControl, FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatFormFieldModule, MatInputModule,MatIconModule,MatCheckboxModule,MatButtonModule,MatDividerModule,ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit {

  logInformGroup! : FormGroup;

  ngOnInit(): void {
    this.logInformGroup = new FormGroup({
      username: new FormControl(''),
      password: new FormControl(''),
      keepLoggedIn: new FormControl(true)
    });
  }
  userLogin(user: User): void {
      console.log(user);
  }

}
