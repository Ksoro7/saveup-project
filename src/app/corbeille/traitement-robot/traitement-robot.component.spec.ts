import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TraitementRobotComponent } from './traitement-robot.component';

describe('TraitementRobotComponent', () => {
  let component: TraitementRobotComponent;
  let fixture: ComponentFixture<TraitementRobotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TraitementRobotComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TraitementRobotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
