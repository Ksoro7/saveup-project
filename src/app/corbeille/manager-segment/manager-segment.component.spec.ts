import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManagerSegmentComponent } from './manager-segment.component';

describe('ManagerSegmentComponent', () => {
  let component: ManagerSegmentComponent;
  let fixture: ComponentFixture<ManagerSegmentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ManagerSegmentComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ManagerSegmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
