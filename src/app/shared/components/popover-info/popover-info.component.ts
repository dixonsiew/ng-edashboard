import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'popover-info',
  templateUrl: './popover-info.component.html',
  styleUrls: ['./popover-info.component.scss']
})
export class PopoverInfoComponent implements OnInit {

  @Input()
  popover = '';

  @Input()
  placement: 'top' | 'bottom' | 'left' | 'right' | 'auto' | 'top left' | 'top right' | 'right top' | 'right bottom' | 'bottom right' | 'bottom left' | 'left bottom' | 'left top' = 'bottom';

  constructor() { }

  ngOnInit(): void {
  }
}
