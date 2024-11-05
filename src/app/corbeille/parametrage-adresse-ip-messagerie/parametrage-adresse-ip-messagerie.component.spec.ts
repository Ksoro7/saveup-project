import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParametrageAdresseIpMessagerieComponent } from './parametrage-adresse-ip-messagerie.component';

describe('ParametrageAdresseIpMessagerieComponent', () => {
  let component: ParametrageAdresseIpMessagerieComponent;
  let fixture: ComponentFixture<ParametrageAdresseIpMessagerieComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ParametrageAdresseIpMessagerieComponent]
    });
    fixture = TestBed.createComponent(ParametrageAdresseIpMessagerieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
