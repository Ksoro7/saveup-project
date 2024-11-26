import { ComponentFixture, TestBed } from '@angular/core/testing';

import { verificationNdComponent } from './verification-nd.component';

describe('CreateWorkcaseActivationComponent', () => {
  let component: verificationNdComponent;
  let fixture: ComponentFixture<verificationNdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ verificationNdComponent]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(verificationNdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
