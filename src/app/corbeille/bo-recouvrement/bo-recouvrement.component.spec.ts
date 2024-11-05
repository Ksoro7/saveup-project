import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoRecouvrementComponent } from './bo-recouvrement.component';

describe('CommercialCorrectionComponent', () => {
  let component: BoRecouvrementComponent;
  let fixture: ComponentFixture<BoRecouvrementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BoRecouvrementComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BoRecouvrementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
