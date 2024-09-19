import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerificationTraitementRobotComponent } from './verification-traitement-robot.component';

describe('VerificationTraitementRobotComponent', () => {
  let component: VerificationTraitementRobotComponent;
  let fixture: ComponentFixture<VerificationTraitementRobotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VerificationTraitementRobotComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VerificationTraitementRobotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
