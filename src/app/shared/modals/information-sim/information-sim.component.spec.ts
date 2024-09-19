import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InformationSimComponent } from './information-sim.component';

describe('InformationSimComponent', () => {
  let component: InformationSimComponent;
  let fixture: ComponentFixture<InformationSimComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InformationSimComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InformationSimComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
