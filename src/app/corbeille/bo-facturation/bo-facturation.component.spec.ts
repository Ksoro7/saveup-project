import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BoFacturationComponent } from './bo-facturation.component';

describe('BackofficeAttenteGoEgpComponent', () => {
  let component: BoFacturationComponent;
  let fixture: ComponentFixture<BoFacturationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BoFacturationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BoFacturationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
