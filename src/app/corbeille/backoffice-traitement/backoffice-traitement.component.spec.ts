import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BackofficeTraitementComponent } from './backoffice-traitement.component';

describe('BackofficeTraitementComponent', () => {
  let component: BackofficeTraitementComponent;
  let fixture: ComponentFixture<BackofficeTraitementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BackofficeTraitementComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BackofficeTraitementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
