import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AttributionRessourceComponent } from './attribution-ressource.component';

describe('AttributionRessourceComponent', () => {
  let component: AttributionRessourceComponent;
  let fixture: ComponentFixture<AttributionRessourceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AttributionRessourceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AttributionRessourceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
