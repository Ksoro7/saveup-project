import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWorkcaseActivationComponent } from './create-workcase-activation.component';

describe('CreateWorkcaseActivationComponent', () => {
  let component: CreateWorkcaseActivationComponent;
  let fixture: ComponentFixture<CreateWorkcaseActivationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateWorkcaseActivationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateWorkcaseActivationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
