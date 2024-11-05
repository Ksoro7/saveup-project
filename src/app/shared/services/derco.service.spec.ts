import { TestBed } from '@angular/core/testing';

import { DercoService } from './derco.service';

describe('DercoService', () => {
  let service: DercoService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DercoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
