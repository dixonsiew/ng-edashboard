import { Component, OnInit, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ArAgeingService } from './ar-ageing.service';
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
  selector: 'app-ar-ageing',
  templateUrl: './ar-ageing.component.html',
  styleUrls: ['./ar-ageing.component.scss']
})
export class ArAgeingComponent implements OnInit, AfterViewInit {

  @ViewChild('tab_content_fullscreen')
  tab_content_fullscreen!: ElementRef;

  @ViewChild('arageing_panel')
  arageing_panel!: ElementRef;

  @ViewChild('arageing_panelbody')
  arageing_panelbody!: ElementRef;

  @ViewChild('container_arageing')
  container_arageing!: ElementRef;

  spinnerARAGEING = false;

  vx_environment = '';
  vx_user_session_id = '';
  vx_user_name = '';
  vx_comp_name = '';
  COMPANY_ID = '';
  vx_scheme_code = '';

  showTopAR = false;
  customerTypeCode = 'O';
  customerTypeText = 'Overall';
  topAR = '5';

  constructor(
    private route: ActivatedRoute,
    private readonly sv: ArAgeingService
  ) {
    this.route.queryParams.subscribe(params => {
      this.vx_environment = params['vx_environment'];
      this.vx_user_session_id = params['vx_user_session_id'];
      this.vx_user_name = params['vx_user_name'];
      this.vx_comp_name = params['vx_comp_name'];
      this.COMPANY_ID = params['COMPANY_ID'];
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
    this.arageing_panel.nativeElement.style.height = `${h - 16}px`;
    this.arageing_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_arageing.nativeElement.style.height = `${h - 65}px`;
  }

  load() {
    this.spinnerARAGEING = true;
    this.sv.getARAgeingReport(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID,
      this.customerTypeCode,
      this.topAR).subscribe((res: any) => {
      this.set(res);
      this.spinnerARAGEING = false;
    },
    (error) => {
      this.spinnerARAGEING = false;
    });
  }

  set(res: any) {
    let o;
    let lx: any[] = [];
    let ls: string[] = [];
    let ls1: any[] = [];
    let xAxis_title_text;
		let tooltip_headerformat;
		let totalReceivableLable = '';
    if (this.customerTypeCode !== 'T') {
      lx = res;
      o = lx.length > 0 ? lx[0] : null;
      if (!o) {
        return;
      }

      if (o['Total']) {
        ls = ['0-30 Days', '31-60 Days', '61-90 Days', '91-120 Days', '121-365 Days', '> 365 Days'];
        ls1 = [o['30Days'], o['60Days'], o['90Days'], o['120Days'], o['365Days'], o['More']];
        totalReceivableLable = `Total Receivable: ${o['Total'].toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
      }
    }

    else {
      lx = res.data;
      for (let i = 0; i < lx.length; i++) {
        const k = lx[i];
        ls.push(k.INSURER_NAME);
        ls1.push(k.AMT_TOTAL);
      }

      totalReceivableLable = `Total Receivable: ${res.total.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
    }

    if (this.customerTypeCode === 'P') {
      xAxis_title_text = 'Period';
			tooltip_headerformat = '<div style="font-size:11px">Period: {point.key}<br/></div>';
    }

    else if (this.customerTypeCode === 'I') {
      xAxis_title_text = 'Period';
			tooltip_headerformat = '<div style="font-size:11px">Period: {point.key}<br/></div>';
    }

    else if (this.customerTypeCode === 'T') {
      xAxis_title_text = 'Top AR Aging 3rd Party Payer';
			tooltip_headerformat = '<div style="font-size:11px">Top: {point.key}<br/></div>';
    }

    else {
      xAxis_title_text = 'Period';
			tooltip_headerformat = '<div style="font-size:11px">Period: {point.key}<br/></div>';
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
				},
        events: {
          load: function (this: any) {
            let label = this.renderer.label(totalReceivableLable)
              .css({
                width: '450px',
                color: '#222',
                fontSize: '16px'
              })
              .add();
      
              label.align(Highcharts.extend(label.getBBox(), {
                align: 'center',
                x: 0,
                verticalAlign: 'bottom',
                y: 45
              }), null, 'spacingBox');
          }
        },					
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
				title: {
					text: 'Value'
				},
				gridLineColor: '#A0A0A0'
			},
      tooltip: {
        headerFormat: tooltip_headerformat,
        pointFormatter: function (this: Highcharts.Point) {
          if (!this.y) {
            return '';
          }

          return `<div style="font-size:11px">Value: ${Highcharts.numberFormat((this.y), 0, '.', ',')}</div>`;
        },
				valueDecimals: 0,
        valuePrefix: '',
				shared: true,
				useHTML: true
			},
      series: [
        {
          name: 'Count',
          data: ls1
        }
      ],
      legend: {
				y: -5,
				floating: false,
				borderWidth: 1,
				backgroundColor: '#FFFFFF',
				labelFormat: '<span style="color:black; font-weight:normal">{name}<br/>',
				shadow: true,
				enabled: false,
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
					colorByPoint: true
				}			
			},
      exporting: {
				buttons: {
					contextButton: {
						menuItems: [
              {
                textKey: 'printChart',
                onclick: function (this: any) {
                  this.print();
                }
              },
              {
                separator: true
              },
              {
                textKey: 'downloadJPEG',
                onclick: function (this: any) {
                  this.exportChart({
                    type: 'image/jpeg'
                  });
                }
              },
              {
                textKey: 'downloadPDF',
                onclick: function (this: any) {
                  this.exportChart({
                  	type: 'application/pdf'
                  });
                }
              }
						]
					}
				}
			}
    }
    Highcharts.chart(this.container_arageing.nativeElement, opts);
  }

  get customerTypeLabel(): string {
    let s = '(Overall)';
    if (this.customerTypeCode === 'P') {
      s = '(Patient)';
    }

    else if (this.customerTypeCode === 'I') {
      s = 'by 3rd Party Payer';
    }

    else if (this.customerTypeCode === 'T') {
      s = 'by Top List 3rd Party Payer';
    }

    return s;
  }

  get infoText(): string {
    let s = 'Displays total receivables (patient and 3rd party payer) against ageing period.';
    if (this.customerTypeCode === 'P') {
      s = 'Displays patient AR amount against ageing period.';
    }

    else if (this.customerTypeCode === 'I') {
      s = 'Displays total 3rd party payer AR amount against ageing period.';
    }

    else if (this.customerTypeCode === 'T') {
      s = `Displays Top ${this.topAR} of 3rd party payer AR amount.`;
    }

    return s;
  }

  onCustomerType(code: string, txt: string) {
    this.customerTypeCode = code;
    this.customerTypeText = txt;
    this.showTopAR = code === 'T' ? true : false;
    this.load();
    return false;
  }

  onTopAR(s: string) {
    this.topAR = s;
    this.load();
    return false;
  }

  get queryParams() {
    return {
      vx_user_session_id: this.vx_user_session_id,
      vx_user_name: this.vx_user_name,
      vx_comp_name: this.vx_comp_name,
      COMPANY_ID: this.COMPANY_ID,
      vx_scheme_code: this.vx_scheme_code,
      vx_environment: this.vx_environment
    };
  }
}
