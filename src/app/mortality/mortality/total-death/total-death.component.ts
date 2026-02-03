import { Component, OnInit, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { forkJoin } from 'rxjs';
import { MortalityService } from '../mortality.service';
import { BsModalRef, ModalDirective } from 'ngx-bootstrap/modal';
import * as Highcharts from 'highcharts';
import { Theme } from 'src/app/app.theme';
import { GenderMap } from './gender-map';

declare var require: any;
let Boost = require('highcharts/modules/boost');
let noData = require('highcharts/modules/no-data-to-display');
// let Export = require('highcharts/modules/exporting');

Boost(Highcharts);
noData(Highcharts);
// Export(Highcharts);

@Component({
  selector: 'app-total-death',
  templateUrl: './total-death.component.html',
  styleUrls: ['./total-death.component.scss']
})
export class TotalDeathComponent implements OnInit, AfterViewInit {

  @ViewChild('tab_content_fullscreen')
  tab_content_fullscreen!: ElementRef;

  @ViewChild('main_panel')
  main_panel!: ElementRef;

  @ViewChild('main_panelbody')
  main_panelbody!: ElementRef;

  @ViewChild('container_main')
  container_main!: ElementRef;

  @ViewChild('modal0')
  modal0!: ModalDirective;

  @ViewChild('container_popup')
  container_popup!: ElementRef;

  spinnerMAIN = false;
  spinnerPOPUP = false;
  isModalOpen = false;

  modalRef!: BsModalRef;

  vx_environment = '';
  vx_user_session_id = '';
  vx_user_name = '';
  vx_comp_name = '';
  vx_scheme_code = '';

  year = '';
  lsyear: number[] = [];
  totalDeath = 0;
  totalMale = 0;
  totalFemale = 0;
  totalUnknown = 0;
  gender = '';
  lblGender = '';
  genderMap: any = {};
  popupTitle = 'Total Deaths';

  constructor(
    private route: ActivatedRoute,
    private readonly sv: MortalityService
  ) { 
    this.lsyear = this.getYears();
    this.route.queryParams.subscribe(params => {
      this.vx_environment = params['vx_environment'];
      this.vx_user_session_id = params['vx_user_session_id'];
      this.vx_user_name = params['vx_user_name'];
      this.vx_comp_name = params['vx_comp_name'];
      this.vx_scheme_code = params['vx_scheme_code'] == '' || !params['vx_scheme_code'] ? 'OCEAN' : params['vx_scheme_code'];
    });
  }

  ngOnInit(): void {
  }

  ngAfterViewInit(): void {
    this.setInitHeight();
    setTimeout(() => {
      this.load();
    });
  }

  setInitHeight() {
    let k = window.innerHeight - 54;
    this.tab_content_fullscreen.nativeElement.style.height = `${k}px`;

    let h = k;
    this.main_panel.nativeElement.style.height = `${h - 16}px`;
    this.main_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_main.nativeElement.style.height = `${h - 240}px`;
    this.container_popup.nativeElement.style.height = `${h - 245}px`;
  }

  load() {
    this.spinnerMAIN = true;
    this.totalDeath = 0;
    this.totalFemale = 0;
    this.totalMale = 0;
    this.totalUnknown = 0;
    let q1 = this.sv.getTotalDeathCountGender(this.vx_environment, this.year);
    let q2 = this.sv.getMortality(this.vx_environment, this.year);
    let q3 = this.sv.getLookupGender(this.vx_environment);
    forkJoin([q1, q2, q3]).subscribe((res: any) => {
      this.setGenderMap(res[2]);
      this.setTotal(res[0]);
      this.set(res[1]);
      this.spinnerMAIN = false;
    },
    (error) => {
      this.spinnerMAIN = false;
    });
  }

  loadPopup() {
    this.showSpinner(true);
    this.sv.getTotalDeathGender(this.vx_environment, this.year, this.gender).subscribe((res: any) => {
      this.showSpinner(false);
      this.setPopup(res);
      this.isModalOpen = true;
      this.modal0.show();
    },
    (error) => {
      this.showSpinner(false);
    });
  }

  setGenderMap(lx: any[]) {
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      this.genderMap[x['VALUE']] = x['MEANING'];
    }
  }

  setTotal(lx: any[]) {
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      const f = this.genderMap['F'].toUpperCase();
      const m = this.genderMap['M'].toUpperCase();
      // const u = this.genderMap['U'].toUpperCase();
      if (x.GENDER === f) {
        this.totalFemale = x.TOTAL_DEATH;
      }

      else if (x.GENDER === m) {
        this.totalMale = x.TOTAL_DEATH;
      }

      else {
        this.totalUnknown = x.TOTAL_DEATH;
      }

      /* if (this.vx_environment in GenderMap.map) {
        let f = GenderMap.map[this.vx_environment]['FEMALE'].toUpperCase();
        let m = GenderMap.map[this.vx_environment]['MALE'].toUpperCase();
        let u = GenderMap.map[this.vx_environment]['UNSPECIFIED'].toUpperCase();
        if (x.GENDER === f) {
          this.totalFemale = x.TOTAL_DEATH;
        }

        else if (x.GENDER === m) {
          this.totalMale = x.TOTAL_DEATH;
        }
  
        else {
          this.totalUnknown = x.TOTAL_DEATH;
        }
      }

      else {
        if (x.GENDER === 'FEMALE') {
          this.totalFemale = x.TOTAL_DEATH;
        }
  
        else if (x.GENDER === 'MALE') {
          this.totalMale = x.TOTAL_DEATH;
        }
  
        else {
          this.totalUnknown = x.TOTAL_DEATH;
        }
      } */

      this.totalDeath += x.TOTAL_DEATH;
    }
  }

  set(lx: any[]) {
    let ls = [];
    let ls1 = [];
    let isEmpty = true;
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x.AGEGROUP);
      ls1.push(x.TOTAL_DEATH);
      if (x.TOTAL_DEATH > 0) {
        isEmpty = false;
      }
    }

    if (isEmpty === true) {
      ls1 = [];
    }

    let tooltip_headerformat = `<div style="font-size:11px">Age Range: {point.key}</div>`;

    const opts: any = {
      chart: {
        type: 'column',
				spacingBottom: 15, 
				options3d: {
					enabled: false,
					alpha: 5,
					beta: 10,
					depth: 100,
          viewDistance: 50
				}
      },
      credits: {
        enabled: false
      },
      colors: Theme[this.vx_scheme_code].colors,
      lang: Theme[this.vx_scheme_code].lang,
      title: {
        text: '',
        x: -20 //center
      },
      xAxis: {
				title: {
					text: 'Age Range'
				},
				gridLineColor: '#A0A0A0',
				lineColor: '#A0A0A0',
				tickColor: '#A0A0A0',
        tickWidth: 1,
				categories: ls
			},
      yAxis: {
        allowDecimals: false,
				title: {
					text: 'Total'
				},
				gridLineColor: '#A0A0A0'
			},
      tooltip: {
        headerFormat: tooltip_headerformat,
        pointFormat: '<div style="font-size:11px">Total: {point.y}</div>',
				shared: true,
				useHTML: true
			},
      series: [
        {
          name: 'Total Deaths by Age and Gender',
          data: ls1
        }
      ],
      legend: {
				y: 10,
				borderWidth: 1,
				backgroundColor: '#FFFFFF',
				labelFormat: '<span style="color:black; font-weight:normal">{name}<br/>',
				shadow: true,
				reversed: false,
				enabled: true,
        symbolRadius: 0
			},
      plotOptions: {
        series: {
          borderWidth: 0,
          groupPadding: 0,
          dataLabels: {
            enabled: false,
            format: '{point.y}'
          }
        },
        column: {
          depth: 25,
          stacking: 'normal'
        }
      }
    }
    Highcharts.chart(this.container_main.nativeElement, opts);
  }

  showSpinner(b: boolean) {
    if (this.isModalOpen) {
      this.spinnerPOPUP = b;
    }

    else {
      this.spinnerMAIN = b;
    }
  }

  setPopup(lx: any[]) {
    let ls = [];
    let ls1: any[] = [];
    let isEmpty = true;
    let isMoreThan1 = false;
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x.AGEGROUP);
      ls1.push(x.TOTAL_DEATH);
      if (x.TOTAL_DEATH > 0) {
        isEmpty = false;
      }

      if (x.TOTAL_DEATH > 1) {
        isMoreThan1 = true;
      }
    }

    if (isEmpty === true) {
      ls1 = [];
    }

    this.popupTitle = isMoreThan1 === true ? 'Total Deaths' : 'Total Death';

	  let tooltip_headerformat = `<div style="font-size:11px">Gender: ${this.lblGender}</div><div style="font-size:11px">Age Range: {point.key}</div>`;

    const opts: any = {
      chart: {
				type: 'column',
        spacingBottom: 15, 
				options3d: {
					enabled: false,
					alpha: 5,
					beta: 10,
					depth: 100,
					viewDistance: 50
				}
			},
      credits: {
        enabled: false
      },
      colors: Theme[this.vx_scheme_code].colors,
      lang: Theme[this.vx_scheme_code].lang,
			title: {
				text: '',
				x: -20 //center
			},
      xAxis: {
				title: {
          text: 'Age Range'
				},			
				gridLineColor: '#A0A0A0',
				tickColor: '#A0A0A0',
        tickWidth: 1,
				categories: ls
			},
      yAxis: {
        allowDecimals: false,
				title: {
					text: 'Total'
				},
				gridLineColor: '#A0A0A0'
			},
      tooltip: {
        headerFormat: tooltip_headerformat,
				pointFormat: '<div style="font-size:11px">Total: {point.y}</div>',
				shared: true,
				useHTML: true,
        followPointer: false,
        // formatter: function (this: Highcharts.TooltipFormatterContextObject) {
        //  // console.log(this);
        //   return `<div style="font-size:11px">Gender: </div><div style="font-size:11px">Age Group (Years): ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;
        // }
      },
      series: [
        {
          name: `${this.popupTitle} (${this.lblGender})`,
          data: ls1
        }
      ],
      legend: {
				backgroundColor: '#FFFFFF',
				labelFormat: '<span style="color:black; font-weight:normal">{name}<br/>',
				y: 13,
				shadow: true,
				reversed: false,
				enabled: true,
        symbolRadius: 0
			},
      plotOptions: {
				series: {
					borderWidth: 0,
          groupPadding: 0,
					dataLabels: {
						enabled: false,
						format: '{point.y}'
					}
				},
        column: {
          depth: 25,
          stacking: 'normal'
        }
			}
    }
    Highcharts.chart(this.container_popup.nativeElement, opts);
  }

  onSelectYear(year: number) {
    this.year = `${year}`;
    this.load();
    return false;
  }

  onCloseModal() {
    this.isModalOpen = false;
    this.modal0.hide();
  }

  onSelectGender(gender: string) {
    this.gender = this.genderMap[gender];
    this.lblGender = this.getGender(gender);
    this.loadPopup();
  }

  private getGender(gender: string) {
    let s = 'Unspecified';
    if (gender === 'F') {
      s = 'Female'
    }

    else if (gender === 'M') {
      s = 'Male';
    }

    return s;
  }

  private getYears() {
    let date =  new Date().getFullYear();
    this.year = `${date}`;
    let ls = [];
    for (let i = 0; i < 10; i++) {
      ls.push(date - i);
    }

    return ls;
  }

  get queryParams() {
    return {
      vx_user_session_id: this.vx_user_session_id,
      vx_user_name: this.vx_user_name,
      vx_comp_name: this.vx_comp_name,
      vx_scheme_code: this.vx_scheme_code,
      vx_environment: this.vx_environment
    };
  }
}
