import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartenaireCorrectionTravauxComponent } from './partenaire-correction-travaux.component';

describe('PartenaireCorrectionTravauxComponent', () => {
  let component: PartenaireCorrectionTravauxComponent;
  let fixture: ComponentFixture<PartenaireCorrectionTravauxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PartenaireCorrectionTravauxComponent]
    });
    fixture = TestBed.createComponent(PartenaireCorrectionTravauxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
