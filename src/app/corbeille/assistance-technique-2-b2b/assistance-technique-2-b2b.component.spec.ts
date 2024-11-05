import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssistanceTechnique2B2bComponent } from './assistance-technique-2-b2b.component';

describe('AssistanceTechnique2B2bComponent', () => {
  let component: AssistanceTechnique2B2bComponent;
  let fixture: ComponentFixture<AssistanceTechnique2B2bComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssistanceTechnique2B2bComponent]
    });
    fixture = TestBed.createComponent(AssistanceTechnique2B2bComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
