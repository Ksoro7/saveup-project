import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BackofficeSaisieBscsComponent } from './backoffice-saisie-bscs.component';

describe('BackofficeSaisieBscsComponent', () => {
  let component: BackofficeSaisieBscsComponent;
  let fixture: ComponentFixture<BackofficeSaisieBscsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BackofficeSaisieBscsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BackofficeSaisieBscsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
