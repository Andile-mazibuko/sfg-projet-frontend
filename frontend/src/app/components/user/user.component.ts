import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
import { MatDividerModule } from '@angular/material/divider';
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [MatIconModule,MatSlideToggleModule,MatDividerModule],
  templateUrl: './user.component.html',
  styleUrl: './user.component.scss'
})
export class UserComponent {

}
