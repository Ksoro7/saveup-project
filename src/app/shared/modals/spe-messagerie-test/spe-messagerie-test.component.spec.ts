import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SpeMessagerieTestComponent } from './spe-messagerie-test.component';

describe('SpeMessagerieTestComponent', () => {
  let component: SpeMessagerieTestComponent;
  let fixture: ComponentFixture<SpeMessagerieTestComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SpeMessagerieTestComponent]
    });
    fixture = TestBed.createComponent(SpeMessagerieTestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
