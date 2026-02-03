import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ArAgeingComponent } from './ar-ageing.component';

describe('ArAgeingComponent', () => {
  let component: ArAgeingComponent;
  let fixture: ComponentFixture<ArAgeingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ArAgeingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ArAgeingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
