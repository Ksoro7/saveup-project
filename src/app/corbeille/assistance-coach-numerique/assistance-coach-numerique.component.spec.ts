import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssistanceCoachNumeriqueComponent } from './assistance-coach-numerique.component';

describe('AssistanceCoachNumeriqueComponent', () => {
  let component: AssistanceCoachNumeriqueComponent;
  let fixture: ComponentFixture<AssistanceCoachNumeriqueComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssistanceCoachNumeriqueComponent]
    });
    fixture = TestBed.createComponent(AssistanceCoachNumeriqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
