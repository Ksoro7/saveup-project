import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeRadiusPasswordComponent } from './spe-radius-password.component';

describe('SpeRadiusPasswordComponent', () => {
  let component: SpeRadiusPasswordComponent;
  let fixture: ComponentFixture<SpeRadiusPasswordComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpeRadiusPasswordComponent]
    });
    fixture = TestBed.createComponent(SpeRadiusPasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
