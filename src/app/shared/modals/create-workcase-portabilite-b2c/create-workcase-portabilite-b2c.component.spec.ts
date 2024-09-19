import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWorkcasePortabiliteB2cComponent } from './create-workcase-portabilite-b2c.component';

describe('CreateWorkcasePortabiliteB2cComponent', () => {
  let component: CreateWorkcasePortabiliteB2cComponent;
  let fixture: ComponentFixture<CreateWorkcasePortabiliteB2cComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateWorkcasePortabiliteB2cComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateWorkcasePortabiliteB2cComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
