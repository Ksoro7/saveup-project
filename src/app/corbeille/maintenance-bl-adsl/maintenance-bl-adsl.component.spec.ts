import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaintenanceBlAdslComponent} from './maintenance-bl-adsl.component';

describe('TraitementPriseInteretComponent', () => {
  let component: MaintenanceBlAdslComponent;
  let fixture: ComponentFixture<MaintenanceBlAdslComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MaintenanceBlAdslComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MaintenanceBlAdslComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
