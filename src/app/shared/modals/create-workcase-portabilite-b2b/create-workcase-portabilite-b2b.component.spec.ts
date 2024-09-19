import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWorkcasePortabiliteB2bComponent } from './create-workcase-portabilite-b2b.component';

describe('CreateWorkcasePortabiliteB2bComponent', () => {
  let component: CreateWorkcasePortabiliteB2bComponent;
  let fixture: ComponentFixture<CreateWorkcasePortabiliteB2bComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateWorkcasePortabiliteB2bComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateWorkcasePortabiliteB2bComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
