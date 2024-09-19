import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CommercialCorrectionComponent } from './commercial-correction.component';

describe('CommercialCorrectionComponent', () => {
  let component: CommercialCorrectionComponent;
  let fixture: ComponentFixture<CommercialCorrectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CommercialCorrectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CommercialCorrectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
