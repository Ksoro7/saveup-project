import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SmcFixeNiveau2Component } from './smc-fixe-niveau2.component';

describe('SmcFixeNiveau2Component', () => {
  let component: SmcFixeNiveau2Component;
  let fixture: ComponentFixture<SmcFixeNiveau2Component>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SmcFixeNiveau2Component]
    });
    fixture = TestBed.createComponent(SmcFixeNiveau2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
