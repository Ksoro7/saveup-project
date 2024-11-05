import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeRegularisationComponent } from './spe-regularisation.component';

describe('SpeRegularisationComponent', () => {
  let component: SpeRegularisationComponent;
  let fixture: ComponentFixture<SpeRegularisationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpeRegularisationComponent]
    });
    fixture = TestBed.createComponent(SpeRegularisationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
