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
  selector: 'app-kpi-statistics',
  templateUrl: './kpi-statistics.component.html',
  styleUrls: ['./kpi-statistics.component.scss']
})
export class KpiStatisticsComponent implements OnInit, AfterViewInit {

  @ViewChild('tab_content_fullscreen')
  tab_content_fullscreen!: ElementRef;

  @ViewChild('KPIStatistics_panel')
  KPIStatistics_panel!: ElementRef;

  @ViewChild('KPIStatistics_panelbody')
  KPIStatistics_panelbody!: ElementRef;

  @ViewChild('container_KPIStatistics')
  container_KPIStatistics!: ElementRef;

  spinnerKPIStatistics = false;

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
    this.KPIStatistics_panel.nativeElement.style.height = `${h - 16}px`;
    this.KPIStatistics_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_KPIStatistics.nativeElement.style.height = `${h - 65}px`;
  }

  load() {
    this.spinnerKPIStatistics = true;
    this.sv.getKPIStatistics(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID,
      this.type).subscribe((res: any) => {
      this.set(res);
      this.spinnerKPIStatistics = false;
    },
    (error) => {
      this.spinnerKPIStatistics = false;
    });
  }

  set(lx: any[]) {
    let xAxis_title_text = '';
    let yAxis_title_text = '';
		let tooltip_headerformat = '';
    if (this.type === 'LABS') {
			xAxis_title_text = ' Laboratory Services';
			tooltip_headerformat = '<div style="font-size:11px">Laboratory Item: {point.key}&nbsp;</div>';
      yAxis_title_text = 'Time Spent per Laboratory Services (HH:MM)';
		}
    
    else {
			xAxis_title_text = ' Radiology Services';
			tooltip_headerformat = '<div style="font-size:11px">Radiology Service Class: {point.key}&nbsp;</div>';
      yAxis_title_text = 'Time Spent per Radiology Services (HH:MM)';
		}

    let ls = [];
    let ls1 = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x['Item Desc']);
      ls1.push(x['AVG_SECONDS_PERFORM'] ? x['AVG_SECONDS_PERFORM'] : 0);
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
				text: ''
			},
			xAxis: {
				title: {
					text: xAxis_title_text
				},
				gridLineColor: '#A0A0A0',
				lineColor: '#A0A0A0',
				tickColor: '#A0A0A0',
        tickWidth: 1,
				categories: ls
			},
      yAxis: {
				min: 60,
				title: { 
					text: yAxis_title_text
				},
				labels: {
					overflow: 'justify',
					formatter: function (this: Highcharts.AxisLabelsFormatterContextObject) {
            this.value = Number(this.value);
						let seconds = (this.value / 1000) | 0;
						this.value -= seconds * 1000;
						var minutes = (seconds / 60) | 0;
						seconds -= minutes * 60;
						var hours = (minutes / 60) | 0;
						minutes -= hours * 60;
						return hours + ':' + minutes;
					}
				}
			},
      tooltip: {
				headerFormat: tooltip_headerformat,
        formatter: function (this: Highcharts.TooltipFormatterContextObject) {
          let hours = (((this.y / 1000) / 60) / 60).toFixed(2);
          let hourPortion = hours.toString().split(".")[0];
          let minPortion = hours.toString().split(".")[1];
          let minPortionUsed = (parseInt(hours.toString().split(".")[1]) * 0.6).toFixed(0);
          if (Number(minPortionUsed) < 10) {
            minPortionUsed = `0${minPortionUsed.toString()}`;
          }

          let avgPerformTime = `<b>${this.x}</b><br/>`;
          avgPerformTime += `Average Perform Time (HH:MM) is <b> ${hourPortion}:${minPortionUsed}</b>`; 
          return avgPerformTime; 
        },
				pointFormat: '<div style="padding:0; font-size:11px">{series.name}:&nbsp;{point.y}</div>',
				shared: true,
				useHTML: true
			},
      series: [
        {
          name: 'Average Perform Time',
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
				bar: {
          dataLabels: {
            enabled: true,
            formatter: function (this: Highcharts.PointLabelObject) {
              if (!this.y || this.y === 0) {
                return 0;
              }

              else {
                var hours = (((this.y / 1000) / 60) / 60).toFixed(2);
                var hourPortion = hours.toString().split(".")[0];
                var minPortion = hours.toString().split(".")[1];
                var minPortionUsed = (parseInt(hours.toString().split(".")[1]) * 0.6).toFixed(0);
                if (Number(minPortionUsed) < 10) {
                  minPortionUsed = '0' + minPortionUsed.toString();
                }

                return `${hourPortion}:${minPortionUsed}`;
              }
            }
          }
        }			
			}
    }
    Highcharts.chart(this.container_KPIStatistics.nativeElement, opts);
  }

  get title(): string {
    return this.type === 'LABS' ? 'Laboratory' : 'Radiology';
  }

  get infoText(): string {
    let s = 'Displays KPI statistics of laboratory services. Only the lab services having a complete cycle from ordering to validating result will be retrieved. It calculates the average time taken from laboratory order is made to validation/release of results.';
    if (this.type !== 'LABS') {
      s = 'Displays KPI statistics of radiology services. Only radiology services having a complete cycle of ordering to reporting will be retrieved. It calculates the average time taken from radiology order is made to validation/release of results.';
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
