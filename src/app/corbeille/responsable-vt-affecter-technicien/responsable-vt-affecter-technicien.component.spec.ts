import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResponsableVtAffecterTechnicienComponent } from './responsable-vt-affecter-technicien.component';

describe('ResponsableVtAffecterTechnicienComponent', () => {
  let component: ResponsableVtAffecterTechnicienComponent;
  let fixture: ComponentFixture<ResponsableVtAffecterTechnicienComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResponsableVtAffecterTechnicienComponent]
    });
    fixture = TestBed.createComponent(ResponsableVtAffecterTechnicienComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
