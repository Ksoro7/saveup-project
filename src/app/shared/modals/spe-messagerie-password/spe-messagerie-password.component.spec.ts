import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeMessageriePasswordComponent } from './spe-messagerie-password.component';

describe('SpeMessageriePasswordComponent', () => {
  let component: SpeMessageriePasswordComponent;
  let fixture: ComponentFixture<SpeMessageriePasswordComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpeMessageriePasswordComponent]
    });
    fixture = TestBed.createComponent(SpeMessageriePasswordComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
