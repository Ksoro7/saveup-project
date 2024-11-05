import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReceptionMaBoxOrangeComponent } from './reception-ma-box-orange.component';

describe('ReceptionMaBoxOrangeComponent', () => {
  let component: ReceptionMaBoxOrangeComponent;
  let fixture: ComponentFixture<ReceptionMaBoxOrangeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ReceptionMaBoxOrangeComponent]
    });
    fixture = TestBed.createComponent(ReceptionMaBoxOrangeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
