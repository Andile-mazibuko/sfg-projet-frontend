import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-test-cases',
  standalone: true,
  imports: [],
  templateUrl: './test-cases.component.html',
  styleUrl: './test-cases.component.scss'
})
export class TestCasesComponent implements OnInit{
  
  userStories: any[] = []

  ngOnInit(): void {
    
  }

  getActiveProjectUserStories(): void{

  }

}
