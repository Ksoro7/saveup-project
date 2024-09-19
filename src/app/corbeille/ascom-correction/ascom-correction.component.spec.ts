import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AscomCorrectionComponent } from './ascom-correction.component';

describe('AscomCorrectionComponent', () => {
  let component: AscomCorrectionComponent;
  let fixture: ComponentFixture<AscomCorrectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AscomCorrectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AscomCorrectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
