import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EquipeOssComponent} from './equipe-oss.component';

describe('TelemarketingComponent', () => {
  let component: EquipeOssComponent;
  let fixture: ComponentFixture<EquipeOssComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EquipeOssComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EquipeOssComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
