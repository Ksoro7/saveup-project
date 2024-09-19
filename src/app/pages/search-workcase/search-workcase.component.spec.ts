import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SearchWorkcaseComponent } from './search-workcase.component';

describe('SearchWorkcaseComponent', () => {
  let component: SearchWorkcaseComponent;
  let fixture: ComponentFixture<SearchWorkcaseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SearchWorkcaseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SearchWorkcaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
