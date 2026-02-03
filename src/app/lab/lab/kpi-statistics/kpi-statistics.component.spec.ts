import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KpiStatisticsComponent } from './kpi-statistics.component';

describe('KpiStatisticsComponent', () => {
  let component: KpiStatisticsComponent;
  let fixture: ComponentFixture<KpiStatisticsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ KpiStatisticsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(KpiStatisticsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
