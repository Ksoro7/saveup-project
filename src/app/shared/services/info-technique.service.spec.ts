import { TestBed } from '@angular/core/testing';

import { InfoTechniqueService } from './info-technique.service';

describe('InfoTechniqueService', () => {
  let service: InfoTechniqueService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(InfoTechniqueService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
