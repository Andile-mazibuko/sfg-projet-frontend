import { CommonModule } from '@angular/common';
import { Component, Input, OnInit, signal } from '@angular/core';
import {MatExpansionModule} from '@angular/material/expansion';
import { MatDivider } from "@angular/material/divider";
import { ProfileContainerComponent } from '../profile-container/profile-container.component';

@Component({
  selector: 'app-userstories',
  standalone: true,
  imports: [MatExpansionModule, CommonModule, MatDivider, ProfileContainerComponent],
  templateUrl: './userstories.component.html',
  styleUrl: './userstories.component.scss'
})
export class UserstoriesComponent implements OnInit{
  @Input() isFullScreen = true;
  readonly panelOpenState = signal(false);
  activeDocSprints!: any[]

  ngOnInit(): void {
    const activeDoc = JSON.parse(sessionStorage.getItem("active-doc") || "null");

    this.activeDocSprints = activeDoc?.sprints || [];
  }
}
