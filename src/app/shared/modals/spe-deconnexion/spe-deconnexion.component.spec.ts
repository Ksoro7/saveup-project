import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeDeconnexionComponent } from './spe-deconnexion.component';

describe('SpeDeconnexionComponent', () => {
  let component: SpeDeconnexionComponent;
  let fixture: ComponentFixture<SpeDeconnexionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpeDeconnexionComponent]
    });
    fixture = TestBed.createComponent(SpeDeconnexionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
