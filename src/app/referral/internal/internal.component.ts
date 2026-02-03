import { Component, OnInit, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { InternalService } from './internal.service';
import { BsModalRef, ModalDirective } from 'ngx-bootstrap/modal';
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
  selector: 'app-internal',
  templateUrl: './internal.component.html',
  styleUrls: ['./internal.component.scss']
})
export class InternalComponent implements OnInit, AfterViewInit {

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

  intType = 'SenderPopup';
  selectedCategory = '';

  constructor(
    private route: ActivatedRoute,
    private readonly sv: InternalService
  ) {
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
    this.container_popup.nativeElement.style.height = `${h - 245}px`;
  }

  load() {
    this.spinnerMAIN = true;
    this.sv.getInternal(this.vx_environment, this.vx_comp_name).subscribe((res: any) => {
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
      ls.push(x.YearMonth);
      ls1.push(x.Total);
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
        min: 0,
				title: {
					text: 'Month/Year'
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
          return `<div style="font-size:11px">Month/Year: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;
        }
			},
      series: [
        {
          name: 'Total Internal Referral',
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
          cursor: 'pointer',
          dataLabels: {
            enabled: false,
            format: '{point.y}'
          },
          point: {
            events: {
              click: (o: any) => {
                let p = o.point;
                let yValue = p.y;
                if (yValue !== 0) {
                  this.onPopup(p.category);
                }
              }
            }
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

  setIntType(s: string) {
    this.intType = s;
    this.loadPopup();
  }

  showSpinner(b: boolean) {
    if (this.isModalOpen) {
      this.spinnerPOPUP = b;
    }

    else {
      this.spinnerMAIN = b;
    }
  }

  loadPopup() {
    this.showSpinner(true);
    this.sv.getInternalPopup(this.vx_environment, this.vx_comp_name, this.intType, this.selectedCategory).subscribe((res: any) => {
      console.log(res);
      this.showSpinner(false);
      this.setPopup(res);
      this.isModalOpen = true;
      this.modal0.show();
    },
    (error) => {
      this.showSpinner(false);
    });
  }

  setPopup(lx: any[]) {
    let ls = [];
    let ls1 = [];
    let xAxis_title_text = this.intType === 'SenderPopup' ? 'Sender Doctor Name' : 'Receiving Doctor Name';
    let tooltip_label = this.intType === 'SenderPopup' ? 'Sender Doctor' : 'Receiving Doctor';
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      if (this.intType === 'SenderPopup') {
        ls.push(x.ReferralDoctorName);
      }
      
      else {
        ls.push(x.ReferralDoctorName);
      }

      ls1.push(x.TotalCount);
    }
    const opts: any = {
      chart: {
				type: 'bar',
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
        allowDecimals: false,
        min: 0,
				title: {
					text: xAxis_title_text,
					align: "middle",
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
        formatter: function (this: Highcharts.TooltipFormatterContextObject) {
          return `<div style="font-size:11px">${tooltip_label}: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;
        },
      },
      series: [
        {
          name: `Total Internal Referral By ${tooltip_label}`,
          data: ls1
        }
      ],
      legend: {
				backgroundColor: '#FFFFFF',
				labelFormat: '<span style="color:black; font-weight:normal">{name}<br/>',
				y: 13,
				shadow: true,
				reversed: true,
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
				}
			}
    }
    Highcharts.chart(this.container_popup.nativeElement, opts);
  }

  onPopup(category: string) {
    this.selectedCategory = category;
    this.loadPopup();
  }

  onCloseModal() {
    this.intType = 'SenderPopup';
    this.isModalOpen = false;
    this.modal0.hide();
  }

  get infoTextPopup(): string {
    let s = 'Displays total internal referrals by Top 10 Referring Doctors in selected month';
    if (this.intType === 'RecvPopup') {
      s = 'Displays total internal referrals by Top 10 Receiving Doctors based on the selected month';
    }

    return s;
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
