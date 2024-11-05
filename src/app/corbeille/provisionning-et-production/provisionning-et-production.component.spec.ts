import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvisionningEtProductionComponent } from './provisionning-et-production.component';

describe('ProvisionningEtProductionComponent', () => {
  let component: ProvisionningEtProductionComponent;
  let fixture: ComponentFixture<ProvisionningEtProductionComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ProvisionningEtProductionComponent]
    });
    fixture = TestBed.createComponent(ProvisionningEtProductionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
