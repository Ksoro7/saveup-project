import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartenaireTravauxComponent } from './partenaire-travaux.component';

describe('PartenaireTravauxComponent', () => {
  let component: PartenaireTravauxComponent;
  let fixture: ComponentFixture<PartenaireTravauxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PartenaireTravauxComponent]
    });
    fixture = TestBed.createComponent(PartenaireTravauxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
