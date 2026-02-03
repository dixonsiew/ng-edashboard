import { Component, OnInit, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LabService } from '../lab.service';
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
  selector: 'app-charges',
  templateUrl: './charges.component.html',
  styleUrls: ['./charges.component.scss']
})
export class ChargesComponent implements OnInit, AfterViewInit {

  @ViewChild('tab_content_fullscreen')
  tab_content_fullscreen!: ElementRef;

  @ViewChild('ChargesClass_panel')
  ChargesClass_panel!: ElementRef;

  @ViewChild('ChargesClass_panelbody')
  ChargesClass_panelbody!: ElementRef;

  @ViewChild('container_ChargesClass')
  container_ChargesClass!: ElementRef;

  spinnerChargesClass = false;

  vx_environment = '';
  vx_user_session_id = '';
  vx_user_name = '';
  vx_comp_name = '';
  COMPANY_ID = '';
  vx_scheme_code = '';
  type = 'LABS';

  constructor(
    private route: ActivatedRoute,
    private readonly sv: LabService
  ) {
    this.route.queryParams.subscribe(params => {
      this.vx_environment = params['vx_environment'];
      this.vx_user_session_id = params['vx_user_session_id'];
      this.vx_user_name = params['vx_user_name'];
      this.vx_comp_name = params['vx_comp_name'];
      this.COMPANY_ID = params['COMPANY_ID'];
      this.vx_scheme_code = params['vx_scheme_code'] == '' || !params['vx_scheme_code'] ? 'OCEAN' : params['vx_scheme_code'];
      this.type = params['type'] == '' || !params['type'] ? 'labs' : params['type'];
      this.type = this.type.toUpperCase();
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
    this.ChargesClass_panel.nativeElement.style.height = `${h - 16}px`;
    this.ChargesClass_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_ChargesClass.nativeElement.style.height = `${h - 65}px`;
  }

  load() {
    this.spinnerChargesClass = true;
    this.sv.getCharges(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID,
      this.type).subscribe((res: any) => {
      this.set(res);
      this.spinnerChargesClass = false;
    },
    (error) => {
      this.spinnerChargesClass = false;
    });
  }

  set(lx: any[]) {
    let xAxis_title_text = '';
		let tooltip_headerformat = '';
    if (this.type === 'LABS') {
			xAxis_title_text = ' Laboratory Service Class';
			tooltip_headerformat = '<div style="font-size:11px">Laboratory Service Class: {point.key}&nbsp;</div>';
		}
    
    else {
			xAxis_title_text = ' Radiology Service Class';
			tooltip_headerformat = '<div style="font-size:11px">Radiology Service Class: {point.key}&nbsp;</div>';
		}

    let ls = [];
    let ls1 = [];
    let ls2 = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x['Service Class']);
      ls1.push(x['Outpatient Charges'] ? x['Outpatient Charges'] : 0);
      ls2.push(x['Inpatient Charges'] ? x['Inpatient Charges'] : 0);
    }

    const opts: any = {
      chart: {
				type: 'column',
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
				text: '',
			},
			xAxis: {
				title: {
					text: xAxis_title_text,
				},
				gridLineColor: '#A0A0A0',
				lineColor: '#A0A0A0',
				tickColor: '#A0A0A0',
        tickWidth: 1,
				categories: ls
			},
      yAxis: {
				title: {
					text: 'Charges'
				},
				gridLineColor: '#A0A0A0'
			},
      tooltip: {
				headerFormat: tooltip_headerformat,
        formatter: function (this: Highcharts.TooltipFormatterContextObject) {
          let Total_Charges = `<b>${this.x}</b>`;
          let sum = 0;

          this.points?.forEach((point) => {
            Total_Charges += `<br/>${point.series.name}: ${Highcharts.numberFormat((point.y), 0, '.', ',')}`;
            sum += point.y;
          });
          
          Total_Charges += `<br/><br/><b>Total Charges for the day: ${Highcharts.numberFormat((sum), 0, '.', ',')}</b>`;
          return Total_Charges;
        },
				shared: true,
				useHTML: true
			},
      series: [
        {
          name: 'Total Charges - Outpatient',
          data: ls1
        },
        {
          name: 'Total Charges - Inpatient',
          data: ls2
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
						enabled: true,
						formatter: function (this: Highcharts.PointLabelObject) {
              if (!this.y) {
                return '';
              }

              return `${Highcharts.numberFormat((this.y), 0, '.', ',')}`;
            }
					}
				},
				column: {
					colorByPoint: false
				}				
			}
    }
    Highcharts.chart(this.container_ChargesClass.nativeElement, opts);
  }

  get title(): string {
    return this.type === 'LABS' ? 'Laboratory' : 'Radiology';
  }

  get infoText(): string {
    let s = 'Displays today’s total charges for outpatient and inpatient by Laboratory Service Class.';
    if (this.type !== 'LABS') {
      s = 'Displays today’s total charges for outpatient and inpatient by Radiology Service Class.';
    }

    return s;
  }

  get queryParams() {
    return {
      vx_user_session_id: this.vx_user_session_id,
      vx_user_name: this.vx_user_name,
      vx_comp_name: this.vx_comp_name,
      COMPANY_ID: this.COMPANY_ID,
      vx_scheme_code: this.vx_scheme_code,
      vx_environment: this.vx_environment,
      type: this.type
    };
  }
}
