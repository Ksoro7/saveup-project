import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PartenaireNegociationComponent } from './partenaire-negociation.component';

describe('PartenaireNegociationComponent', () => {
  let component: PartenaireNegociationComponent;
  let fixture: ComponentFixture<PartenaireNegociationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [PartenaireNegociationComponent]
    });
    fixture = TestBed.createComponent(PartenaireNegociationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
