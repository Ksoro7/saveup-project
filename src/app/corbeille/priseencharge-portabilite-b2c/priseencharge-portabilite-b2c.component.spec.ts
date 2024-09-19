import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PriseenchargePortabiliteB2cComponent } from './priseencharge-portabilite-b2c.component';

describe('PriseenchargePortabiliteB2cComponent', () => {
  let component: PriseenchargePortabiliteB2cComponent;
  let fixture: ComponentFixture<PriseenchargePortabiliteB2cComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PriseenchargePortabiliteB2cComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PriseenchargePortabiliteB2cComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
