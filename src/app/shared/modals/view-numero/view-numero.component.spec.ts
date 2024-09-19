import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewNumeroComponent } from './view-numero.component';

describe('ViewNumeroComponent', () => {
  let component: ViewNumeroComponent;
  let fixture: ComponentFixture<ViewNumeroComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewNumeroComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewNumeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
