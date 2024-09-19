import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CheckPrerequisValidationComponent } from './check-prerequis-validation.component';

describe('CheckPrerequisValidationComponent', () => {
  let component: CheckPrerequisValidationComponent;
  let fixture: ComponentFixture<CheckPrerequisValidationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CheckPrerequisValidationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CheckPrerequisValidationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
