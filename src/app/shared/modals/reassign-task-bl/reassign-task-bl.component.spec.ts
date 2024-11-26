import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReassignTaskBlComponent } from './reassign-task-bl.component';

describe('ReassignTaskBlComponent', () => {
  let component: ReassignTaskBlComponent;
  let fixture: ComponentFixture<ReassignTaskBlComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReassignTaskBlComponent]
    });
    fixture = TestBed.createComponent(ReassignTaskBlComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
