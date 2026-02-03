import { TestBed } from '@angular/core/testing';

import { OutpatientAttendanceService } from './outpatient.service';

describe('OutpatientAttendanceService', () => {
  let service: OutpatientAttendanceService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OutpatientAttendanceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
