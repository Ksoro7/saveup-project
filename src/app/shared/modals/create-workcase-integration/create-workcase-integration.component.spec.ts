import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateWorkcaseIntegrationComponent } from './create-workcase-integration.component';

describe('CreateWorkcaseIntegrationComponent', () => {
  let component: CreateWorkcaseIntegrationComponent;
  let fixture: ComponentFixture<CreateWorkcaseIntegrationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateWorkcaseIntegrationComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreateWorkcaseIntegrationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
