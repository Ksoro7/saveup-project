import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadMaterielFileComponent } from './upload-materiel-file.component';

describe('UploadMaterielFileComponent', () => {
  let component: UploadMaterielFileComponent;
  let fixture: ComponentFixture<UploadMaterielFileComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [UploadMaterielFileComponent]
    });
    fixture = TestBed.createComponent(UploadMaterielFileComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
