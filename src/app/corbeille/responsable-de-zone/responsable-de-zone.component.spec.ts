import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResponsableDeZoneComponent } from './responsable-de-zone.component';

describe('ResponsableDeZoneComponent', () => {
  let component: ResponsableDeZoneComponent;
  let fixture: ComponentFixture<ResponsableDeZoneComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ResponsableDeZoneComponent]
    });
    fixture = TestBed.createComponent(ResponsableDeZoneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
