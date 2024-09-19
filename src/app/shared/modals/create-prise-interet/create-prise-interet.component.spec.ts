import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatePriseInteretComponent } from './create-prise-interet.component';

describe('CreatePriseInteretComponent', () => {
  let component: CreatePriseInteretComponent;
  let fixture: ComponentFixture<CreatePriseInteretComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreatePriseInteretComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreatePriseInteretComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
