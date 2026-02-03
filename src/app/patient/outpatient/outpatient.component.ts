import { Component, OnInit, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OutpatientService } from './outpatient.service';
import { BsModalRef, ModalDirective } from 'ngx-bootstrap/modal';
import * as Highcharts from 'highcharts';
import { Theme } from 'src/app/app.theme';

declare var require: any;
let Boost = require('highcharts/modules/boost');
let noData = require('highcharts/modules/no-data-to-display');

Boost(Highcharts);
noData(Highcharts);

@Component({
  selector: 'app-outpatient',
  templateUrl: './outpatient.component.html',
  styleUrls: ['./outpatient.component.scss']
})
export class OutpatientComponent implements OnInit, AfterViewInit {

  @ViewChild('op_tab_content_fullscreen')
  op_tab_content_fullscreen!: ElementRef;

  @ViewChild('op_clinic_queue_kpi_panel')
  op_clinic_queue_kpi_panel!: ElementRef;

  @ViewChild('op_clinic_queue_kpi_panelbody')
  op_clinic_queue_kpi_panelbody!: ElementRef;

  @ViewChild('container_op_clinic_queue_kpi')
  container_op_clinic_queue_kpi!: ElementRef;

  @ViewChild('op_consultation_kpi_panel')
  op_consultation_kpi_panel!: ElementRef;

  @ViewChild('op_consultation_kpi_panelbody')
  op_consultation_kpi_panelbody!: ElementRef;

  @ViewChild('container_op_consultation_kpi')
  container_op_consultation_kpi!: ElementRef;

  @ViewChild('op_attendances_panel')
  op_attendances_panel!: ElementRef;

  @ViewChild('op_attendances_panelbody')
  op_attendances_panelbody!: ElementRef;

  @ViewChild('container_op_attendances')
  container_op_attendances!: ElementRef;

  @ViewChild('op_demographics_panel')
  op_demographics_panel!: ElementRef;

  @ViewChild('op_demographics_panelbody')
  op_demographics_panelbody!: ElementRef;

  @ViewChild('container_op_demographics')
  container_op_demographics!: ElementRef;

  @ViewChild('modal0')
  modal0!: ModalDirective;

  @ViewChild('container_popup')
  container_popup!: ElementRef;

  spinnerOutpatientPopup = false;
  spinnerOPCLINICQUEUEKPI = false;
  spinnerOPCONSULTATIONKPI = false;
  spinnerOPATTENDANCES = false;
  spinnerOPDEMOGRAPHICS = false;

  modalRef!: BsModalRef;

  vx_environment = '';
  vx_user_session_id = '';
  vx_user_name = '';
  vx_comp_name = '';
  COMPANY_ID = '';
  vx_scheme_code = '';

  code = 'Nationality';
  text = 'Nationality';
  expand = false;
  exi = 0;

  constructor(
    private route: ActivatedRoute,
    private readonly sv: OutpatientService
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
    this.op_tab_content_fullscreen.nativeElement.style.height = `${k}px`;

    let h = k / 2;
    this.setBoxHeight0(h);
    this.setBoxHeight1(h);
    this.setBoxHeight2(h);
    this.setBoxHeight3(h);
  }

  setBoxHeight0(h: number) {
    this.op_clinic_queue_kpi_panel.nativeElement.style.height = `${h - 16}px`;
    this.op_clinic_queue_kpi_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_op_clinic_queue_kpi.nativeElement.style.height = `${h - 65}px`;
  }

  setBoxHeight1(h: number) {
    this.op_consultation_kpi_panel.nativeElement.style.height = `${h - 16}px`;
    this.op_consultation_kpi_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_op_consultation_kpi.nativeElement.style.height = `${h - 65}px`;
  }

  setBoxHeight2(h: number) {
    this.op_attendances_panel.nativeElement.style.height = `${h - 16}px`;
    this.op_attendances_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_op_attendances.nativeElement.style.height = `${h - 65}px`;
  }

  setBoxHeight3(h: number) {
    this.op_demographics_panel.nativeElement.style.height = `${h - 16}px`;
    this.op_demographics_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_op_demographics.nativeElement.style.height = `${h - 65}px`;
  }

  load() {
    this.loadClinicQueueKPI();
    this.loadClinicConsultationKPI();
    this.loadAttendance();
    this.loadDemographics();
  }

  loadClinicQueueKPI() {
    this.spinnerOPCLINICQUEUEKPI = true;
    this.sv.getClinic(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID,
      'OPClinicQueue').subscribe((res: any) => {
      this.setClinicQueueKPI(res);
      this.spinnerOPCLINICQUEUEKPI = false;
    },
    (error) => {
      this.spinnerOPCLINICQUEUEKPI = false;
    });
  }

  loadClinicConsultationKPI() {
    this.spinnerOPCONSULTATIONKPI = true;
    this.sv.getClinic(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID,
      'OPConsultant').subscribe((res: any) => {
      this.setClinicConsultationKPI(res);
      this.spinnerOPCONSULTATIONKPI = false;
    },
    (error) => {
      this.spinnerOPCONSULTATIONKPI = false;
    });
  }

  loadAttendance() {
    this.spinnerOPATTENDANCES = true;
    this.sv.getAttendance(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID).subscribe((res: any) => {
      this.setAttendance(res);
      this.spinnerOPATTENDANCES = false;
    },
    (error) => {
      this.spinnerOPATTENDANCES = false;
    });
  }

  loadDemographics() {
    this.spinnerOPDEMOGRAPHICS = true;
    this.sv.getDemographics(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID,
      this.code).subscribe((res: any) => {
      this.setDemographics(res);
      this.spinnerOPDEMOGRAPHICS = false;
    },
    (error) => {
      this.spinnerOPDEMOGRAPHICS = false;
    });
  }

  setClinicQueueKPI(lx: any[]) {
    let ls = [];
    let ls1 = [];
    let ls2 = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x.CLINIC_CODE);
      ls1.push(x.TOTALWITHINKPI);
      ls2.push(x.TOTALEXCEEDKPI);
    }
    const opts: any = {
      chart: {
        type: 'column',
        height: this.container_op_clinic_queue_kpi.nativeElement.style.height,
        options3d: {
          enabled: false,
          alpha: 5,
          beta: 10,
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
        x: -20
      },
      subtitle: {
        text: ''
      },
      xAxis:{
        gridLineColor: '#A0A0A0',
        tickColor: '#A0A0A0',
        tickWidth: 1,
        categories: ls
      },
      yAxis: {     
        allowDecimals: false,     
        title: {
           text: 'Patients'
        },
        gridLineColor: '#A0A0A0'
      },
      tooltip: {
        formatter: function (this: Highcharts.TooltipFormatterContextObject) {
          let text = '';
          if (this.series.name == 'Queue Count') {
            text = `<div style="font-size:11px">Queue Count</div><br/><div style="font-size:11px">Clinic: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;
          } else {
						text = `<div style="font-size:11px">Queue Count (Exceeded)</div><br/><div style="font-size:11px">Clinic: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;						
          }
          return text;
        }
      },
      series: [
        {
          name: 'Queue Count',
          data: ls1,
          index: 1
        },
        {
          name: 'Queue Count (Exceeded)',
          data: ls2,
          index: 0
        }
      ],
      legend: {
        align: 'center',
        verticalAlign: 'bottom',
        y: 13,
        borderWidth: 0,
        backgroundColor: '#FFFFFF',
        labelFormat: '<span style="color:black; font-weight:normal">{name}<br/>',
        shadow: true,
        reversed: true,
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
                  this.onPopupClinicQueueKPI(p.category);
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
    Highcharts.chart(this.container_op_clinic_queue_kpi.nativeElement, opts);
  }

  setClinicConsultationKPI(lx: any[]) {
    let ls = [];
    let ls1 = [];
    let ls2 = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x.CLINIC_CODE);
      ls1.push(x.TOTALWITHINKPI);
      ls2.push(x.TOTALEXCEEDKPI);
    }
    const opts: any = {
      chart: {
        type: 'column',
        height: this.container_op_consultation_kpi.nativeElement.style.height,
        options3d: {
          enabled: false,
          alpha: 5,
          beta: 10,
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
        x: -20
      },
      subtitle: {
        text: ''
      },
      xAxis:{
        gridLineColor: '#A0A0A0',
        tickColor: '#A0A0A0',
        tickWidth: 1,
        categories: ls
      },
      yAxis: { 
        allowDecimals: false,         
        title: {
           text: 'Patients'
        },
        gridLineColor: '#A0A0A0'
      },
      tooltip: {
        formatter: function (this: Highcharts.TooltipFormatterContextObject) {
          let text = '';
          if (this.series.name == 'Consultation Count') {
            text = `<div style="font-size:11px">Consultation Count</div><br/><div style="font-size:11px">Clinic: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;
          } else {
            text = `<div style="font-size:11px">Consultation Count(Exceeded)</div><br/><div style="font-size:11px">Clinic: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;					
          }
          return text;
        }
      },
      series: [
        {
          name: 'Consultation Count',
          data: ls1,
          index: 1
        },
        {
          name: 'Consultation Count (Exceeded)',
          data: ls2,
          index: 0
        }
      ],
      legend: {
        align: 'center',
        verticalAlign: 'bottom',
        y: 13,
        borderWidth: 0,
        backgroundColor: '#FFFFFF',
        labelFormat: '<span style="color:black; font-weight:normal">{name}<br/>',
        shadow: true,
        reversed: true,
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
                  this.onPopupClinicConsultationKPI(p.category);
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
    Highcharts.chart(this.container_op_consultation_kpi.nativeElement, opts);
  }

  setAttendance(lx: any[]) {
    let ls = [];
    let lm = [];
    for (let i = 0; i < 24; i++) {
      ls.push(i);
      let s = `${i}`;
      if (i < 10) {
        s = `0${i}`;
      }

      let m = lx.find((v, k, o) => {
        return v.TIME_SLOT === s;
      });
      lm.push(m !== undefined ? m.TOTAL_PATIENT : null);
    }

    if (lx.length < 1) {
      lm = [];
    }

    const opts: any = {
      chart: {
        type: 'column',
        height: this.container_op_attendances.nativeElement.style.height,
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
      subtitle: {
        text: ''
      },
      xAxis:{
        title: {
          text: 'Hour'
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
           text: 'Patients'
        },
        gridLineColor: '#A0A0A0'
      },
      tooltip: {
        headerFormat: 'Hour: {point.x} Total <span style="font-size:11px"></span>',
				pointFormat: '<span style="color:{point.color}">{point.name}</span>:{point.y}</b><br/>'
      },
      series: [
        {
          name: 'Patient(s)',
          data: lm
        }
      ],
      legend: {
        enabled: false
      },
      plotOptions: {
        series: {
          borderWidth: 0,
          groupPadding: 0,
          dataLabels: {
            enabled: true,
            format: '{point.y}'
          }
        },
        column: {
          depth: 25,
          colorByPoint: false
        }
      }
    }
    Highcharts.chart(this.container_op_attendances.nativeElement, opts);
  }

  setDemographics(lx: any[]) {
    let ls = [];
    let ls1 = [];
    let ls2 = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x.Category);
      ls1.push(x.New === 0 ? '' : x.New);
      ls2.push(x.FollowUp === 0 ? '' : x.FollowUp);
    }
    let xAxis_title_text = this.text;
    let tooltip_headerformat = `<div style="font-size:11px">${this.text}: {point.key}</div><div style="font-size:11px">Case Type</div>`;

    const opts: any = {
      chart: {
        type: 'column',
        height: this.container_op_demographics.nativeElement.style.height,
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
        x: -20
      },
      subtitle: {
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
        allowDecimals: false,        
        title: {
           text: 'Patients'
        },
        gridLineColor: '#A0A0A0'
      },
      tooltip: {
        headerFormat: tooltip_headerformat,
				pointFormat: '<div style="padding:0; font-size:11px">{series.name}:&nbsp;{point.y}</div>',
				shared: true,
				useHTML: true
      },
      series: [
        {
          name: 'New Case',
          data: ls1
        },
        {
          name: 'Follow-Up',
          data: ls2
        }
      ],
      legend: {
        y: 13,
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
            format: '{point.y}'
          }
        },
        column: {
          colorByPoint: false
        }
      }
    }
    Highcharts.chart(this.container_op_demographics.nativeElement, opts);
  }

  setPopupClinicQueueKPI(lx: any[]) {
    let ls = [];
    let ls1 = [];
    let ls2 = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x.CONSULTATION_DR_NAME);
      ls1.push(x.TOTALWITHINKPI);
      ls2.push(x.TOTALEXCEEDKPI);
    }
    const opts: any = {
      chart: {
				type: 'column',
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
					text: 'Doctor Name',
					align: "middle"
				},			
				gridLineColor: '#A0A0A0',
				tickColor: '#A0A0A0',
        tickWidth: 1,
				categories: ls
			},
			yAxis: {
        allowDecimals: false,
				title: {
					text: 'Patients'
				},
				gridLineColor: '#A0A0A0'
			},
      tooltip: {
        formatter: function (this: Highcharts.TooltipFormatterContextObject) {
          let text = '';
          if (this.series.name == 'Queue Count') {
            text = `<div style="font-size:11px">Queue Count</div><br/><div style="font-size:11px">Doctor: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;
          } else {  
            text = `<div style="font-size:11px">Queue Count (Exceeded)</div><br/><div style="font-size:11px">Doctor: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;						
          }
          return text;
        },
      },
      series: [
        {
          name: 'Queue Count',
          data: ls1,
          index: 1
        },
        {
          name: 'Queue Count (Exceeded)',
          data: ls2,
          index: 0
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
				},
				column: {		
					depth: 25,
					stacking: 'normal'
				}
			}
    }
    Highcharts.chart(this.container_popup.nativeElement, opts);
  }

  onPopupClinicQueueKPI(category: string) {
    this.spinnerOutpatientPopup = true;
    this.sv.getClinicPopup(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID,
      'OPClinicQueuePopup',
      category).subscribe((res: any) => {
      this.spinnerOutpatientPopup = false;
      this.setPopupClinicQueueKPI(res);
      this.modal0.show();
    },
    (error) => {
      this.spinnerOutpatientPopup = false;
    });
  }

  setPopupClinicConsultationKPI(lx: any[]) {
    let ls = [];
    let ls1 = [];
    let ls2 = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x.CONSULTATION_DR_NAME);
      ls1.push(x.TOTALWITHINKPI);
      ls2.push(x.TOTALEXCEEDKPI);
    }
    const opts: any = {
      chart: {
				type: 'column',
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
					text: 'Doctor Name',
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
					text: 'Patients'
				},
				gridLineColor: '#A0A0A0'
			},
      tooltip: {
        formatter: function (this: Highcharts.TooltipFormatterContextObject) {
          let text = '';
          if (this.series.name == 'Consultation Count') {
            text = `<div style="font-size:11px">Consultation Count</div><br/><div style="font-size:11px">Doctor: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;
          } else {  
            text = `<div style="font-size:11px">Consultation Count (Exceeded)</div><br/><div style="font-size:11px">Doctor: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;						
          }
          return text;
        },
      },
      series: [
        {
          name: 'Consultation Count',
          data: ls1,
          index: 1
        },
        {
          name: 'Consultation Count (Exceeded)',
          data: ls2,
          index: 0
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
				},
				column: {		
					depth: 25,
					stacking: 'normal'
				}
			}
    }
    Highcharts.chart(this.container_popup.nativeElement, opts);
  }

  onPopupClinicConsultationKPI(category: string) {
    this.spinnerOutpatientPopup = true;
    this.sv.getClinicPopup(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID,
      'OPConsultantPopup',
      category).subscribe((res: any) => {
      this.spinnerOutpatientPopup = false;
      this.setPopupClinicConsultationKPI(res);
      this.modal0.show();
    },
    (error) => {
      this.spinnerOutpatientPopup = false;
    });
  }

  onDemographics(code: string, txt: string) {
    this.code = code;
    this.text = txt;
    this.loadDemographics();
    return false;
  }

  onExpand(i: number) {
    this.expand = !this.expand;
    this.exi = i;
    if (this.expand === false) {
      if (i === 0) {
        this.container_op_clinic_queue_kpi.nativeElement.innerHTML = '';
        this.setInitHeight();
        this.loadClinicQueueKPI();
      }

      else if (i === 1) {
        this.container_op_consultation_kpi.nativeElement.innerHTML = '';
        this.setInitHeight();
        this.loadClinicConsultationKPI();
      }

      else if (i === 2) {
        this.container_op_attendances.nativeElement.innerHTML = '';
        this.setInitHeight();
        this.loadAttendance();
      }

      else if (i === 3) {
        this.container_op_demographics.nativeElement.innerHTML = '';
        this.setInitHeight();
        this.loadDemographics();
      }

      return;
    }

    let k = window.innerHeight - 54;
    if (i === 0) {
      this.container_op_clinic_queue_kpi.nativeElement.innerHTML = '';
      this.setBoxHeight0(k);
      this.loadClinicQueueKPI();
    }
    
    else if (i === 1) {
      this.container_op_consultation_kpi.nativeElement.innerHTML = '';
      this.setBoxHeight1(k);
      this.loadClinicConsultationKPI();
    }

    else if (i === 2) {
      this.container_op_attendances.nativeElement.innerHTML = '';
      this.setBoxHeight2(k);
      this.loadAttendance();
    }

    else if (i === 3) {
      this.container_op_demographics.nativeElement.innerHTML = '';
      this.setBoxHeight3(k);
      this.loadDemographics();
    }
  }

  getImgExpand(i: number) {
    let s = 'assets/img/expand.png';
    let j = 'assets/img/collapse.png';
    if (this.expand === true && this.exi === i) {
      return j;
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
      vx_environment: this.vx_environment
    };
  }
}
