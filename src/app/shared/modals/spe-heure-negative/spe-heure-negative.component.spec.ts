import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeHeureNegativeComponent } from './spe-heure-negative.component';

describe('SpeHeureNegativeComponent', () => {
  let component: SpeHeureNegativeComponent;
  let fixture: ComponentFixture<SpeHeureNegativeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpeHeureNegativeComponent]
    });
    fixture = TestBed.createComponent(SpeHeureNegativeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
