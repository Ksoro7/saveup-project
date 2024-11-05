import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeAccountingComponent } from './spe-accounting.component';

describe('SpeAccountingComponent', () => {
  let component: SpeAccountingComponent;
  let fixture: ComponentFixture<SpeAccountingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpeAccountingComponent]
    });
    fixture = TestBed.createComponent(SpeAccountingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
