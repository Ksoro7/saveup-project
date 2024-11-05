import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccueilDoComponent } from './accueil-do.component';

describe('AccueilDoComponent', () => {
  let component: AccueilDoComponent;
  let fixture: ComponentFixture<AccueilDoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AccueilDoComponent]
    });
    fixture = TestBed.createComponent(AccueilDoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
