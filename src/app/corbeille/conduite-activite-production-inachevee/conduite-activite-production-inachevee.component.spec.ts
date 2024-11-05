import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConduiteActiviteProductionInacheveeComponent} from './conduite-activite-production-inachevee.component';

describe('ManagerSegmentComponent', () => {
  let component: ConduiteActiviteProductionInacheveeComponent;
  let fixture: ComponentFixture<ConduiteActiviteProductionInacheveeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConduiteActiviteProductionInacheveeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConduiteActiviteProductionInacheveeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
