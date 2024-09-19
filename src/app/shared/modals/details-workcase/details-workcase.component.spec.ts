import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailsWorkcaseComponent } from './details-workcase.component';

describe('DetailsWorkcaseComponent', () => {
  let component: DetailsWorkcaseComponent;
  let fixture: ComponentFixture<DetailsWorkcaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DetailsWorkcaseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailsWorkcaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
