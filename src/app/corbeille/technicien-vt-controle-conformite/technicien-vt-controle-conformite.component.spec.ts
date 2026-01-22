import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicienVtControleConformiteComponent } from './technicien-vt-controle-conformite.component';

describe('TechnicienVtControleConformiteComponent', () => {
  let component: TechnicienVtControleConformiteComponent;
  let fixture: ComponentFixture<TechnicienVtControleConformiteComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TechnicienVtControleConformiteComponent]
    });
    fixture = TestBed.createComponent(TechnicienVtControleConformiteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
