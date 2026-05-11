import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import {MatExpansionModule} from '@angular/material/expansion';
import { ɵInternalFormsSharedModule } from "@angular/forms";
import { MatDivider } from "@angular/material/divider";

@Component({
  selector: 'app-userstories',
  standalone: true,
  imports: [MatExpansionModule, CommonModule, ɵInternalFormsSharedModule, MatDivider],
  templateUrl: './userstories.component.html',
  styleUrl: './userstories.component.scss'
})
export class UserstoriesComponent implements OnInit{
  readonly panelOpenState = signal(false);
  activeDocSprints!: any[]

  ngOnInit(): void {
    const activeDoc = JSON.parse(sessionStorage.getItem("active-doc") || "null");

    this.activeDocSprints = activeDoc?.sprints || [];
    console.log('active doc', this.activeDocSprints)
  }
}
