import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWorkcaseMnemoniqueComponent } from './create-workcase-mnemonique.component';

describe('CreateWorkcaseMnemoniqueComponent', () => {
  let component: CreateWorkcaseMnemoniqueComponent;
  let fixture: ComponentFixture<CreateWorkcaseMnemoniqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateWorkcaseMnemoniqueComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateWorkcaseMnemoniqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
