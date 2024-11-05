import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssistanceCeaComponent } from './assistance-cea.component';

describe('AssistanceCeaComponent', () => {
  let component: AssistanceCeaComponent;
  let fixture: ComponentFixture<AssistanceCeaComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AssistanceCeaComponent]
    });
    fixture = TestBed.createComponent(AssistanceCeaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
