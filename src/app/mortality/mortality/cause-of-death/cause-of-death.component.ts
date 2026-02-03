import { Component, OnInit, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MortalityService } from '../mortality.service';
import * as Highcharts from 'highcharts';
import { Theme } from 'src/app/app.theme';

declare var require: any;
let Boost = require('highcharts/modules/boost');
let noData = require('highcharts/modules/no-data-to-display');
// let Export = require('highcharts/modules/exporting');

Boost(Highcharts);
noData(Highcharts);
// Export(Highcharts);

@Component({
  selector: 'app-cause-of-death',
  templateUrl: './cause-of-death.component.html',
  styleUrls: ['./cause-of-death.component.scss']
})
export class CauseOfDeathComponent implements OnInit, AfterViewInit {

  @ViewChild('tab_content_fullscreen')
  tab_content_fullscreen!: ElementRef;

  @ViewChild('main_panel')
  main_panel!: ElementRef;

  @ViewChild('main_panelbody')
  main_panelbody!: ElementRef;

  @ViewChild('container_main')
  container_main!: ElementRef;

  spinnerMAIN = false;
  spinnerPOPUP = false;

  vx_environment = '';
  vx_user_session_id = '';
  vx_user_name = '';
  vx_comp_name = '';
  vx_scheme_code = '';

  year = '';
  lsyear: number[] = [];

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
    this.container_main.nativeElement.style.height = `${h - 65}px`;
  }

  load() {
    this.spinnerMAIN = true;
    this.sv.getTotalDeathCase(this.vx_environment, this.year).subscribe((res: any) => {
      this.set(res);
      this.spinnerMAIN = false;
    },
    (error) => {
      this.spinnerMAIN = false;
    });
  }

  set(lx: any[]) {
    let ls = [];
    let ls1 = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x.REASON);
      ls1.push(x.TOTAL_DEATH);
    }
    const opts: any = {
      chart: {
        type: 'column',
				spacingBottom: 50, 
				options3d: {
					enabled: false,
					alpha: 15,
					beta: 5,
					depth: 50
				}
      },
      credits: {
        enabled: false
      },
      colors: Theme[this.vx_scheme_code].colors,
      lang: Theme[this.vx_scheme_code].lang,
      title: {
        text: ''
      },
      xAxis: {
				title: {
					text: 'Reason'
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
        formatter: function (this: Highcharts.TooltipFormatterContextObject) {
          return `<div style="font-size:11px">Reason: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;
        }
			},
      series: [
        {
          name: 'Total Cause of Death',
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

  onSelectYear(year: number) {
    this.year = `${year}`;
    this.load();
    return false;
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
