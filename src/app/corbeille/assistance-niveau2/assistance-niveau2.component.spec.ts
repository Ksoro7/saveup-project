import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssistanceNiveau2Component } from './assistance-niveau2.component';

describe('AssistanceNiveau2Component', () => {
  let component: AssistanceNiveau2Component;
  let fixture: ComponentFixture<AssistanceNiveau2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssistanceNiveau2Component]
    });
    fixture = TestBed.createComponent(AssistanceNiveau2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
