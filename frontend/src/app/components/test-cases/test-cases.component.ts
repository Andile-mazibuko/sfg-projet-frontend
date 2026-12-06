import { Component, Input, OnInit } from '@angular/core';
import {MatCardModule} from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { DocumentResponse, TestCase } from '../../models/document';
import { MatDivider } from "@angular/material/divider";
import { ProfileContainerComponent } from '../profile-container/profile-container.component';
@Component({
  selector: 'app-test-cases',
  standalone: true,
  imports: [MatCardModule, CommonModule, MatDivider, ProfileContainerComponent],
  templateUrl: './test-cases.component.html',
  styleUrl: './test-cases.component.scss'
})
export class TestCasesComponent implements OnInit{
  @Input() isFullScreen = true;
  
  testCases: TestCase[] = []

  ngOnInit(): void {
    const sprints = JSON.parse(sessionStorage.getItem("active-doc") || "null")
    this.testCases = this.getAllTestCases(sprints)
  }
  getAllTestCases(data: DocumentResponse): TestCase[] {
    return (data?.sprints ?? [])
      .flatMap(sprint => sprint.stories ?? [])
      .flatMap(story => story.testCases ?? [])
      .map(tc => ({
        id: tc.id,
        testId: tc.testId,
        description: tc.description,
        steps: tc.steps,
        expectedResults: tc.expectedResults,
        actualResults: tc.actualResults,
        status: tc.status
      }));
  }


}
