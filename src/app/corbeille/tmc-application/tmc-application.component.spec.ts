import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TmcApplicationComponent } from './tmc-application.component';

describe('TmcApplicationComponent', () => {
  let component: TmcApplicationComponent;
  let fixture: ComponentFixture<TmcApplicationComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TmcApplicationComponent]
    });
    fixture = TestBed.createComponent(TmcApplicationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
