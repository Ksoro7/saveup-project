import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BbfChoixPartenaireTravauxComponent } from './bbf-choix-partenaire-travaux.component';

describe('BbfChoixPartenaireTravauxComponent', () => {
  let component: BbfChoixPartenaireTravauxComponent;
  let fixture: ComponentFixture<BbfChoixPartenaireTravauxComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BbfChoixPartenaireTravauxComponent]
    });
    fixture = TestBed.createComponent(BbfChoixPartenaireTravauxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
