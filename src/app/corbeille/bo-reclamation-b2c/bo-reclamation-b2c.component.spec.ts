import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoReclamationB2cComponent } from './bo-reclamation-b2c.component';

describe('CheckPrerequisValidationComponent', () => {
  let component: BoReclamationB2cComponent;
  let fixture: ComponentFixture<BoReclamationB2cComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BoReclamationB2cComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BoReclamationB2cComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
