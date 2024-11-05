import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicienBlFibreComponent } from './technicien-bl-fibre.component';

describe('TechnicienBlFibreComponent', () => {
  let component: TechnicienBlFibreComponent;
  let fixture: ComponentFixture<TechnicienBlFibreComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TechnicienBlFibreComponent]
    });
    fixture = TestBed.createComponent(TechnicienBlFibreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
