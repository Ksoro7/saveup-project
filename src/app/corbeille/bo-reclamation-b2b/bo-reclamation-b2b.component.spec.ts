import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoReclamationB2bComponent} from './bo-reclamation-b2b.component';

describe('BackofficeSaisieBscsComponent', () => {
  let component: BoReclamationB2bComponent;
  let fixture: ComponentFixture<BoReclamationB2bComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BoReclamationB2bComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BoReclamationB2bComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
