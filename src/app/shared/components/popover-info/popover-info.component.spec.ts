import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PopoverInfoComponent } from './popover-info.component';

describe('PopoverInfoComponent', () => {
  let component: PopoverInfoComponent;
  let fixture: ComponentFixture<PopoverInfoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PopoverInfoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PopoverInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
