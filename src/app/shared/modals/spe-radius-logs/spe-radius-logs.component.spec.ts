import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeRadiusLogsComponent } from './spe-radius-logs.component';

describe('SpeRadiusLogsComponent', () => {
  let component: SpeRadiusLogsComponent;
  let fixture: ComponentFixture<SpeRadiusLogsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpeRadiusLogsComponent]
    });
    fixture = TestBed.createComponent(SpeRadiusLogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
