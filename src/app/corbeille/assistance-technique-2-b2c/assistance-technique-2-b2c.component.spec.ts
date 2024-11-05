import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssistanceTechnique2B2cComponent } from './assistance-technique-2-b2c.component';

describe('AssistanceTechnique2B2cComponent', () => {
  let component: AssistanceTechnique2B2cComponent;
  let fixture: ComponentFixture<AssistanceTechnique2B2cComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssistanceTechnique2B2cComponent]
    });
    fixture = TestBed.createComponent(AssistanceTechnique2B2cComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
