import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutpatientAttendanceComponent } from './outpatient.component';

describe('OutpatientAttendanceComponent', () => {
  let component: OutpatientAttendanceComponent;
  let fixture: ComponentFixture<OutpatientAttendanceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OutpatientAttendanceComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OutpatientAttendanceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
