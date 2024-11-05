import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TmcFacturationComponent } from './tmc-facturation.component';

describe('TmcFacturationComponent', () => {
  let component: TmcFacturationComponent;
  let fixture: ComponentFixture<TmcFacturationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TmcFacturationComponent]
    });
    fixture = TestBed.createComponent(TmcFacturationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
