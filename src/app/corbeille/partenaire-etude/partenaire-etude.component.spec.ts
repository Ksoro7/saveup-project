import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartenaireEtudeComponent } from './partenaire-etude.component';

describe('PartenaireEtudeComponent', () => {
  let component: PartenaireEtudeComponent;
  let fixture: ComponentFixture<PartenaireEtudeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PartenaireEtudeComponent]
    });
    fixture = TestBed.createComponent(PartenaireEtudeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
