import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoHomologationComponent } from './bo-homologation.component';

describe('BackofficeTraitementComponent', () => {
  let component:  BoHomologationComponent;
  let fixture: ComponentFixture< BoHomologationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [  BoHomologationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent( BoHomologationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
