import { Component, OnInit } from '@angular/core';
import { MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatDivider } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { UserStory } from '../../models/document';

@Component({
  selector: 'app-add-feature',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatLabel,
    MatDivider,
    MatIconModule,
    MatInputModule,
    MatButtonModule,
    MatTableModule,
  ],
  templateUrl: './add-feature.component.html',
  styleUrl: './add-feature.component.scss',
})
export class AddFeatureComponent implements OnInit {
  tableColumns: string[] = ["feature", "userStory", "role","action"];
  userStories: UserStory[] = []

  ngOnInit(): void {
    
  }
}
