import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FrmReassignTaskComponent } from './frm-reassign-task.component';

describe('FrmReassignTaskComponent', () => {
  let component: FrmReassignTaskComponent;
  let fixture: ComponentFixture<FrmReassignTaskComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [FrmReassignTaskComponent]
    });
    fixture = TestBed.createComponent(FrmReassignTaskComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
