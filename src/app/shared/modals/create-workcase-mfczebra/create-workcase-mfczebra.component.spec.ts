import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWorkcaseMfczebraComponent } from './create-workcase-mfczebra.component';

describe('CreateWorkcaseMfczebraComponent', () => {
  let component: CreateWorkcaseMfczebraComponent;
  let fixture: ComponentFixture<CreateWorkcaseMfczebraComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateWorkcaseMfczebraComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateWorkcaseMfczebraComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
