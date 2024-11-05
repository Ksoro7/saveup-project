import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeRadiusInformationsComponent } from './spe-radius-informations.component';

describe('SpeRadiusInformationsComponent', () => {
  let component: SpeRadiusInformationsComponent;
  let fixture: ComponentFixture<SpeRadiusInformationsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpeRadiusInformationsComponent]
    });
    fixture = TestBed.createComponent(SpeRadiusInformationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
