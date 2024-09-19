import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWorkcaseChangeFormuleComponent } from './create-workcase-change-formule.component';

describe('CreateWorkcaseChangeFormuleComponent', () => {
  let component: CreateWorkcaseChangeFormuleComponent;
  let fixture: ComponentFixture<CreateWorkcaseChangeFormuleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateWorkcaseChangeFormuleComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateWorkcaseChangeFormuleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
