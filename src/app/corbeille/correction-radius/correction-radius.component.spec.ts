import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CorrectionRadiusComponent } from './correction-radius.component';

describe('SaisieCommercialeComponent', () => {
  let component: CorrectionRadiusComponent;
  let fixture: ComponentFixture<CorrectionRadiusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CorrectionRadiusComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CorrectionRadiusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
