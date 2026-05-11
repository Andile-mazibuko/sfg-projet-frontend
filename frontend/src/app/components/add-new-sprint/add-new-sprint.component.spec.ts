import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddNewSprintComponent } from './add-new-sprint.component';

describe('AddNewSprintComponent', () => {
  let component: AddNewSprintComponent;
  let fixture: ComponentFixture<AddNewSprintComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddNewSprintComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddNewSprintComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
