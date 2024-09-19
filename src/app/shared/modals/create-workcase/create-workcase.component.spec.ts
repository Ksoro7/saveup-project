import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWorkcaseComponent } from './create-workcase.component';

describe('CreateWorkcaseComponent', () => {
  let component: CreateWorkcaseComponent;
  let fixture: ComponentFixture<CreateWorkcaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateWorkcaseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateWorkcaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
