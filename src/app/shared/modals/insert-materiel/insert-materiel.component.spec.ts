import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InsertMaterielComponent } from './insert-materiel.component';

describe('InsertMaterielComponent', () => {
  let component: InsertMaterielComponent;
  let fixture: ComponentFixture<InsertMaterielComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [InsertMaterielComponent]
    });
    fixture = TestBed.createComponent(InsertMaterielComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
