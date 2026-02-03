import { TestBed } from '@angular/core/testing';

import { OutpatientService } from './outpatient.service';

describe('OutpatientService', () => {
  let service: OutpatientService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OutpatientService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
