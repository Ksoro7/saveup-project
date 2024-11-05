import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServiceConsommateurComponent } from './service-consommateur.component';

describe('ServiceConsommateurComponent', () => {
  let component: ServiceConsommateurComponent;
  let fixture: ComponentFixture<ServiceConsommateurComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [ServiceConsommateurComponent]
    });
    fixture = TestBed.createComponent(ServiceConsommateurComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
