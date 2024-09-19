import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SaisieCommercialeComponent } from './saisie-commerciale.component';

describe('SaisieCommercialeComponent', () => {
  let component: SaisieCommercialeComponent;
  let fixture: ComponentFixture<SaisieCommercialeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SaisieCommercialeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SaisieCommercialeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
