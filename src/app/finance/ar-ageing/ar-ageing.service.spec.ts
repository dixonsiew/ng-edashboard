import { TestBed } from '@angular/core/testing';

import { ArAgeingService } from './ar-ageing.service';

describe('ArAgeingService', () => {
  let service: ArAgeingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ArAgeingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
