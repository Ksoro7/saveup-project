import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenanceBlFibreComponent} from './maintenance-bl-fibre.component';

describe('TraitementRobotComponent', () => {
  let component: MaintenanceBlFibreComponent;
  let fixture: ComponentFixture<MaintenanceBlFibreComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MaintenanceBlFibreComponent]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MaintenanceBlFibreComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
