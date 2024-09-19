import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TraitementPriseInteretComponent } from './traitement-prise-interet.component';

describe('TraitementPriseInteretComponent', () => {
  let component: TraitementPriseInteretComponent;
  let fixture: ComponentFixture<TraitementPriseInteretComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TraitementPriseInteretComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TraitementPriseInteretComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
