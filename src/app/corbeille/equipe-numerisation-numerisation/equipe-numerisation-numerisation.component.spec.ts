import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipeNumerisationNumerisationComponent } from './equipe-numerisation-numerisation.component';

describe('EquipeNumerisationNumerisationComponent', () => {
  let component: EquipeNumerisationNumerisationComponent;
  let fixture: ComponentFixture<EquipeNumerisationNumerisationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [EquipeNumerisationNumerisationComponent]
    });
    fixture = TestBed.createComponent(EquipeNumerisationNumerisationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
