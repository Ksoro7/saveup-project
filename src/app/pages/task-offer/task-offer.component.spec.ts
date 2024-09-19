import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskOfferComponent } from './task-offer.component';

describe('TaskOfferComponent', () => {
  let component: TaskOfferComponent;
  let fixture: ComponentFixture<TaskOfferComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TaskOfferComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TaskOfferComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
