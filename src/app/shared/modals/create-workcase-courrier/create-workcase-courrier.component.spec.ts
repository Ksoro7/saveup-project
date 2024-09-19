import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWorkcaseCourrierComponent } from './create-workcase-courrier.component';

describe('CreateWorkcaseCourrierComponent', () => {
  let component: CreateWorkcaseCourrierComponent;
  let fixture: ComponentFixture<CreateWorkcaseCourrierComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateWorkcaseCourrierComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateWorkcaseCourrierComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
