import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BackofficeAttenteGoEgpComponent } from './backoffice-attente-go-egp.component';

describe('BackofficeAttenteGoEgpComponent', () => {
  let component: BackofficeAttenteGoEgpComponent;
  let fixture: ComponentFixture<BackofficeAttenteGoEgpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ BackofficeAttenteGoEgpComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BackofficeAttenteGoEgpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
