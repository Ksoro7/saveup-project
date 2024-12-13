import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmReassignTaskBlComponent } from './frm-reassign-task-bl.component';

describe('FrmReassignTaskBlComponent', () => {
  let component: FrmReassignTaskBlComponent;
  let fixture: ComponentFixture<FrmReassignTaskBlComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FrmReassignTaskBlComponent]
    });
    fixture = TestBed.createComponent(FrmReassignTaskBlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
