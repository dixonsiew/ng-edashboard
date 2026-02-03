import { Component, OnInit, ElementRef, AfterViewInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { InpatientService } from './inpatient.service';
import { BsModalRef, ModalDirective } from 'ngx-bootstrap/modal';
import * as Highcharts from 'highcharts';
import highcharts3D from 'highcharts/highcharts-3d';
import { Theme } from 'src/app/app.theme';

declare var require: any;
let Boost = require('highcharts/modules/boost');
let noData = require('highcharts/modules/no-data-to-display');
// let Export = require('highcharts/modules/exporting');

highcharts3D(Highcharts);
Boost(Highcharts);
noData(Highcharts);
// Export(Highcharts);

@Component({
  selector: 'app-inpatient',
  templateUrl: './inpatient.component.html',
  styleUrls: ['./inpatient.component.scss']
})
export class InpatientComponent implements OnInit, AfterViewInit {

  @ViewChild('ip_tab_content_fullscreen')
  ip_tab_content_fullscreen!: ElementRef;

  @ViewChild('bed_status_panel')
  bed_status_panel!: ElementRef;

  @ViewChild('bed_status_panelbody')
  bed_status_panelbody!: ElementRef;

  @ViewChild('container_bed_status')
  container_bed_status!: ElementRef;

  @ViewChild('ip_by_specialty_panel')
  ip_by_specialty_panel!: ElementRef;

  @ViewChild('ip_by_specialty_panelbody')
  ip_by_specialty_panelbody!: ElementRef;

  @ViewChild('container_ip_by_specialty')
  container_ip_by_specialty!: ElementRef;

  @ViewChild('average_los_panel')
  average_los_panel!: ElementRef;

  @ViewChild('average_los_panelbody')
  average_los_panelbody!: ElementRef;

  @ViewChild('container_average_los')
  container_average_los!: ElementRef;

  @ViewChild('ip_demographics_panel')
  ip_demographics_panel!: ElementRef;

  @ViewChild('ip_demographics_panelbody')
  ip_demographics_panelbody!: ElementRef;

  @ViewChild('container_ip_demographics')
  container_ip_demographics!: ElementRef;

  @ViewChild('registration_admission_panel')
  registration_admission_panel!: ElementRef;

  @ViewChild('registration_admission_panelbody')
  registration_admission_panelbody!: ElementRef;

  @ViewChild('container_registration_admission')
  container_registration_admission!: ElementRef;

  @ViewChild('modal0')
  modal0!: ModalDirective;

  @ViewChild('container_popup')
  container_popup!: ElementRef;

  spinnerInpatientPopup = false;
  spinnerBEDSTATUS = false;
  spinnerIPBYSPECIALTY = false;
  spinnerAVERAGELOS = false;
  spinnerIPDEMOGRAPHICS = false;
  spinnerREGISTRATIONADMISSION = false;

  modalRef!: BsModalRef;

  vx_environment = '';
  vx_user_session_id = '';
  vx_user_name = '';
  vx_comp_name = '';
  COMPANY_ID = '';
  vx_scheme_code = '';

  demoType = 'PatientDemographics';
  demoCode = 'Gender';
  demoText = 'Gender';
  wardCensusCode = 'Ward';
  wardCensusText = 'Ward';
  chartType0 = '';
  chartType1 = '';
  chartType2 = '';
  chartType3 = '';
  expand = false;
  exi = 0;

  constructor(
    private route: ActivatedRoute,
    private readonly sv: InpatientService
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
    this.ip_tab_content_fullscreen.nativeElement.style.height = `${k}px`;

    let h = k / 2;
    this.setBoxHeight0(h);
    this.setBoxHeight1(h);
    this.setBoxHeight2(h);
    this.setBoxHeight3(h);
    this.setBoxHeight4(h);
  }

  setBoxHeight0(h: number) {
    this.bed_status_panel.nativeElement.style.height = `${h - 16}px`;
    this.bed_status_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_bed_status.nativeElement.style.height = `${h - 65}px`;
  }

  setBoxHeight1(h: number) {
    this.ip_by_specialty_panel.nativeElement.style.height = `${h - 16}px`;
    this.ip_by_specialty_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_ip_by_specialty.nativeElement.style.height = `${h - 65}px`;
  }

  setBoxHeight2(h: number) {
    this.average_los_panel.nativeElement.style.height = `${h - 16}px`;
    this.average_los_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_average_los.nativeElement.style.height = `${h - 65}px`;
  }

  setBoxHeight3(h: number) {
    this.ip_demographics_panel.nativeElement.style.height = `${h - 16}px`;
    this.ip_demographics_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_ip_demographics.nativeElement.style.height = `${h - 65}px`;
  }

  setBoxHeight4(h: number) {
    this.registration_admission_panel.nativeElement.style.height = `${h - 16}px`;
    this.registration_admission_panelbody.nativeElement.style.height = `${h - 50}px`;
    this.container_registration_admission.nativeElement.style.height = `${h - 65}px`;
  }

  load() {
    this.loadBedStatus();
    this.loadSpecialty();
    this.loadAvgLOS();
    this.loadDemographics();
    this.loadRegistration();
  }

  loadBedStatus() {
    this.spinnerBEDSTATUS = true;
    this.sv.getBedStatus(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID).subscribe((res: any) => {
      this.setBedStatus(res);
      this.spinnerBEDSTATUS = false;
    },
    (error) => {
      this.spinnerBEDSTATUS = false;
    });
  }

  loadSpecialty() {
    this.spinnerIPBYSPECIALTY = true;
    this.sv.getSpecialty(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID).subscribe((res: any) => {
      this.setSpecialty(res);
      this.spinnerIPBYSPECIALTY = false;
    },
    (error) => {
      this.spinnerIPBYSPECIALTY = false;
    });
  }

  loadAvgLOS() {
    this.spinnerAVERAGELOS = true;
    this.sv.getAverageLOS(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID).subscribe((res: any) => {
      this.setAvgLOS(res);
      this.spinnerAVERAGELOS = false;
    },
    (error) => {
      this.spinnerAVERAGELOS = false;
    });
  }

  loadDemographics() {
    if (this.demoType === 'PatientDemographics') {
      this.spinnerIPDEMOGRAPHICS = true;
      this.sv.getDemographics(
        this.vx_environment,
        this.vx_user_session_id,
        this.vx_user_name,
        this.vx_comp_name,
        this.COMPANY_ID,
        this.demoCode).subscribe((res: any) => {
        this.setDemographics(res);
        this.spinnerIPDEMOGRAPHICS = false;
      },
      (error) => {
        this.spinnerIPDEMOGRAPHICS = false;
      });
    }
    
    else {
      this.loadWardCensus();
    }
  }

  loadWardCensus() {
    this.spinnerIPDEMOGRAPHICS = true;
    this.sv.getWardCensus(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID,
      this.wardCensusCode).subscribe((res: any) => {
      this.setDemographics(res);
      this.spinnerIPDEMOGRAPHICS = false;
    },
    (error) => {
      this.spinnerIPDEMOGRAPHICS = false;
    });
  }

  loadRegistration() {
    this.spinnerREGISTRATIONADMISSION = true;
    this.sv.getRegistration(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID).subscribe((res: any) => {
      this.setRegistrationAndAdmission(res);
      this.spinnerREGISTRATIONADMISSION = false;
    },
    (error) => {
      this.spinnerREGISTRATIONADMISSION = false;
    });
  }

  setBedStatus(lx: any[]) {
    let options3d_enable = true;
    let options3d_alpha: number;
		let plotOptions_pie_innerSize: number;
		let plotOptions_pie_size: any = 140;
		let plotOptions_pie_depth = 30;
		let plotOptions_pie_dataLabels_distance = 10;

    if (this.chartType0 === '2D Pie') {
      options3d_enable = false;
			options3d_alpha = 0;
			plotOptions_pie_innerSize = 0;
    }

    else if (this.chartType0 === '3D Pie') {
      options3d_enable = true;
			options3d_alpha = 45;
			plotOptions_pie_innerSize = 0;
    }

    else {
      options3d_enable = true;
      if (this.expand === true && this.exi === 0) {
        options3d_alpha = 45;
			  plotOptions_pie_innerSize = 100;				
        plotOptions_pie_depth = 40;
				plotOptions_pie_size = '50%';
      }

      else {
        options3d_alpha = 45;
			  plotOptions_pie_innerSize = 50;
			  plotOptions_pie_size = '85%';
      }
    }

    let ls = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push([x.STATUS_DESC, x.TOTAL_BEDS]);
    }

    const opts: any = {
      chart: {
        plotBackgroundColor: null,
        plotBorderWidth: null,
        plotShadow: false,
        options3d: {
          enabled: options3d_enable,
          alpha: options3d_alpha,
          beta: 0
        },	
        type: 'pie'
      },
      credits: {
        enabled: false
      },
      colors: Theme[this.vx_scheme_code].colors,
      lang: Theme[this.vx_scheme_code].lang,
      title: {
        text: ''
      },
      tooltip: {
        headerFormat: '<div style="font-size:11px">Bed Status: {point.key}</div><br/>',
        pointFormat: '<div style="font-size:11px">Count: {point.y}</div>'
      },
      plotOptions: {
        pie: {
          borderWidth: 0,
          innerSize: plotOptions_pie_innerSize,
          depth: plotOptions_pie_depth,
          center: ["50%", "50%"],
          allowPointSelect: true,
          cursor: 'pointer',
          dataLabels: {
            enabled: true,
            distance: plotOptions_pie_dataLabels_distance,
            style: {
              color: 'black',
              width: '100%',
              fontWeight: 'normal'
            },
            formatter: function (this: Highcharts.PointLabelObject) {
              return `${this.point.name}: ${this.y}`;
            }
          },
          point: {
            events: {
              click: (o: any) => {
                this.onPopupBedStatus(o.point.name);
              }
            }
          },
          showInLegend: false
        }
      },
      legend: {
        layout: 'vertical',
        align: 'right',
        verticalAlign: 'top',
        x: -10,
        y: 20,
        floating: true,
        borderWidth: 1,
        backgroundColor: '#FFFFFF',
        shadow: true
      },
      series: [
        {
          data: ls
        }
      ]
    }
    Highcharts.chart(this.container_bed_status.nativeElement, opts);
  }

  setSpecialty(lx: any[]) {
    let options3d_enable;
		let options3d_alpha;
		let plotOptions_pie_innerSize;
		let plotOptions_pie_size;
		let plotOptions_pie_depth = 30;
		let plotOptions_pie_dataLabels_distance = 10;		
		let plotOptions_pie_dataLabels_width;

    if (this.chartType1 === '2D Pie') {
			options3d_enable = false;
			options3d_alpha = 0;
			plotOptions_pie_innerSize = 0;
		}
    
    else if (this.chartType1 === '3D Pie') {
			options3d_enable = true;
			options3d_alpha = 45;
			plotOptions_pie_innerSize = 0;
    }

    else {
      options3d_enable = true;
      if (this.expand === true && this.exi === 1) {
        options3d_alpha = 45;
			  plotOptions_pie_innerSize = 100;				
        plotOptions_pie_depth = 40;
				plotOptions_pie_size = '50%';
				plotOptions_pie_dataLabels_width = '200%';
				plotOptions_pie_dataLabels_distance = 50;
      }

      else {
        options3d_alpha = 45;
			  plotOptions_pie_innerSize = 50;
			  plotOptions_pie_size = '85%';				
			  plotOptions_pie_dataLabels_width = '100%';
			  plotOptions_pie_dataLabels_distance = 10;
      }
    }

    let ls = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push([x.SPECIALTY, x.TOTAL]);
    }

    const opts: any = {
      chart: {
        plotBackgroundColor: null,
				plotBorderWidth: null,
				plotShadow: false,
        options3d: {
					enabled: options3d_enable,
					alpha: options3d_alpha,
					beta: 0
				},				
				type: 'pie'
      },
      credits: {
				enabled: false
			},
      colors: Theme[this.vx_scheme_code].colors,
      lang: Theme[this.vx_scheme_code].lang,
      title: {
				text: ''
			},
      tooltip: {
				headerFormat: '<div style="font-size:11px">Specialty: {point.key}<br></div><br/>',
				pointFormat: '<div style="font-size:11px">Count: {point.y}</div>'
			},
      plotOptions: {
        pie: {
          borderWidth: 0,
          size: plotOptions_pie_size,
					innerSize: plotOptions_pie_innerSize,
					depth: plotOptions_pie_depth,
					center: ["50%", "50%"],
					allowPointSelect: true,
          dataLabels: {
						enabled: true,
						distance: plotOptions_pie_dataLabels_distance,
						style: {
							color: 'black',
							fontWeight: 'normal',
							width: plotOptions_pie_dataLabels_width
						},								
						formatter: function (this: Highcharts.PointLabelObject) {
							return `${this.point.name}: ${this.y}`;
						}
					},					
					showInLegend: false
        }
      },
      series: [
        {
          data: ls
        }
      ]
    }
    Highcharts.chart(this.container_ip_by_specialty.nativeElement, opts);
  }

  setAvgLOS(lx: any[]) {
    let options3d_enable;
		let options3d_alpha;
		let plotOptions_pie_innerSize;
		let plotOptions_pie_size;
		let plotOptions_pie_depth = 30;
		let plotOptions_pie_dataLabels_distance = 10;
		let plotOptions_pie_dataLabels_width;

    if (this.chartType2 === '2D Pie') {
			options3d_enable = false;
			options3d_alpha = 0;
			plotOptions_pie_innerSize = 0;
		}
    
    else if (this.chartType2 === '3D Pie') {
			options3d_enable = true;
			options3d_alpha = 45;
			plotOptions_pie_innerSize = 0;			
		}
    
    else {
			options3d_enable = true;
      if (this.expand === true && this.exi === 2) {
        options3d_alpha = 45;
			  plotOptions_pie_innerSize = 100;				
        plotOptions_pie_depth = 40;
				plotOptions_pie_size = '50%';
				plotOptions_pie_dataLabels_width = '200%';
      }

      else {
        options3d_alpha = 45;
			  plotOptions_pie_innerSize = 50;
			  plotOptions_pie_size = '85%';
			  plotOptions_pie_dataLabels_width = '100%';
      }
    }

    let ls = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push([x.SPECIALTY, x.AVG_LOS]);
    }

    const opts: any = {
      chart: {
				plotBackgroundColor: null,
				plotBorderWidth: null,
				plotShadow: false,
        options3d: {
					enabled: options3d_enable,
					alpha: options3d_alpha
				},	
				type: 'pie'
      },
      credits: {
				enabled: false
			},
      colors: Theme[this.vx_scheme_code].colors,
      lang: Theme[this.vx_scheme_code].lang,
      title: {
				text: ''
			},
      tooltip: {
				headerFormat: '<div style="font-size:11px">Specialty: {point.key}<br></div><br/>',
				pointFormat: '<div style="font-size:11px">Count: {point.y}</div>'
			},
      plotOptions: {
        pie: {
          borderWidth: 0,
          size: plotOptions_pie_size,
					innerSize: plotOptions_pie_innerSize,
					depth: plotOptions_pie_depth,
					center: ["50%", "50%"],
					allowPointSelect: true,
					dataLabels: {
						enabled: true,
						distance: plotOptions_pie_dataLabels_distance,
						style: {
							color: 'black',
							fontWeight: 'normal',
							width: plotOptions_pie_dataLabels_width
						},								
						formatter: function (this: Highcharts.PointLabelObject) {
							return `${this.point.name}: ${this.y}`;
						}
					},
					showInLegend: false
        }
      },
      series: [
        {
          data: ls
        }
      ]
    }
    Highcharts.chart(this.container_average_los.nativeElement, opts);
  }

  setDemographics(lx: any[]) {
    let ls = [];
    let ls1 = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x.Category);
      ls1.push(x.Count);
    }
    let xAxis_title_text = this.demoText;
		let tooltip_headerformat = `<div style="font-size:11px">${this.demoText}: {point.key}</div>`;
    if (this.demoType !== 'PatientDemographics') {
      xAxis_title_text = this.wardCensusText;
      tooltip_headerformat = `<div style="font-size:11px">${this.wardCensusText}: {point.key}</div>`;
    }

    const opts: any = {
      chart: {
        type: 'column',
        height: this.container_ip_demographics.nativeElement.style.height,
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
					text: 'No of Patients'
				},
				gridLineColor: '#A0A0A0'
			},
			tooltip: {
				headerFormat: tooltip_headerformat,
				pointFormat: '<div style="font-size:11px">Count: {point.y}</div>',
				shared: true,
				useHTML: true
			},
      plotOptions: {
				series: {
					borderWidth: 0,
					dataLabels: {
						enabled: true,
						format: '{point.y}'
					}
				},
				column: {
					colorByPoint: false
				}				
			},
      legend: {
				y: -5,
				floating: false,
				borderWidth: 1,
				backgroundColor: '#FFFFFF',
				labelFormat: '<span style="color:black; font-weight:normal">{name}<br/>',
				shadow: true,
				enabled: false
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
			},
      series: [
        {
          name: 'Count',
          data: ls1
        }
      ]
    }
    Highcharts.chart(this.container_ip_demographics.nativeElement, opts);
  }

  setRegistrationAndAdmission(lx: any[]) {
    let options3d_enable;
		let options3d_alpha;
		let plotOptions_pie_innerSize;
		let plotOptions_pie_size;
		let plotOptions_pie_depth = 30;
		let plotOptions_pie_dataLabels_distance = 10;		
		let plotOptions_pie_dataLabels_width;

    if (this.chartType3 === '2D Pie') {
			options3d_enable = false;
			options3d_alpha = 0;
			plotOptions_pie_innerSize = 0;
		}
    
    else if (this.chartType3 === '3D Pie') {
			options3d_enable = true;
			options3d_alpha = 45;
			plotOptions_pie_innerSize = 0;
    }

    else {
      options3d_enable = true;
      if (this.expand === true && this.exi === 4) {
        options3d_alpha = 45;
			  plotOptions_pie_innerSize = 100;				
        plotOptions_pie_depth = 40;
				plotOptions_pie_size = '50%';
				plotOptions_pie_dataLabels_width = '200%';
      }

      else {
        options3d_alpha = 45;
			  plotOptions_pie_innerSize = 50;
			  plotOptions_pie_size = '85%';
			  plotOptions_pie_dataLabels_width = '100%';
      }	
    }

    let ls = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push([x.SPECIALTY, x.TOTAL]);
    }

    const opts: any = {
      chart: {
				plotBackgroundColor: null,
				plotBorderWidth: null,
				plotShadow: false,
				options3d: {
					enabled: options3d_enable,
					alpha: options3d_alpha,
					beta: 0
				},				
				type: 'pie'
			},
      credits: {
				enabled: false
			},
      colors: Theme[this.vx_scheme_code].colors,
      lang: Theme[this.vx_scheme_code].lang,
      title: {
				text: ''
			},
			tooltip: {
				headerFormat: '<div style="font-size:11px">Specialty: {point.key}</div>',
				pointFormat: '<div style="font-size:11px">Count: {point.y}</div>'
			},
      plotOptions: {
				pie: {
          borderWidth: 0,
					size: plotOptions_pie_size,
					innerSize: plotOptions_pie_innerSize,
					depth: plotOptions_pie_depth,
					center: ["50%", "50%"],
					allowPointSelect: true,
					dataLabels: {	
						enabled: true,
						distance: plotOptions_pie_dataLabels_distance,
						style: {
							color: 'black',
							fontWeight: 'normal',
							width: plotOptions_pie_dataLabels_width,
						},
						formatter: function (this: Highcharts.PointLabelObject) {
							return `${this.point.name}: ${this.y}`;
						}
					},
					showInLegend: false
				}
			},
      series: [
        {
          data: ls
        }
      ]
    }
    Highcharts.chart(this.container_registration_admission.nativeElement, opts);
  }

  onPopupBedStatus(s: string) {
    this.spinnerInpatientPopup = true;
    this.sv.getBedStatusPopup(
      this.vx_environment,
      this.vx_user_session_id,
      this.vx_user_name,
      this.vx_comp_name,
      this.COMPANY_ID,
      s).subscribe((res: any) => {
      this.spinnerInpatientPopup = false;
      this.setPopupBedStatus(res, s);
      this.modal0.show();
    },
    (error) => {
      this.spinnerInpatientPopup = false;
    });
  }

  setPopupBedStatus(lx: any[], s: string) {
    let ls = [];
    let ls1 = [];
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      ls.push(x.WARDNAME);
      ls1.push(x.TOTAL);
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
					text: 'Ward Name',
					align: "middle",
					offset: 45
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
          let text = '';
					text = `<span style="font-size:11px">Ward Name: ${this.key}</span><br><span style="font-size:11px">Total: ${this.point.y}</span>`;
          return text;
        }		
			},
      series: [
        {
          data: ls1
        }
      ],
      legend: {
				backgroundColor: '#FFFFFF',
				labelFormat: `<span style="color:black; font-weight:normal">Bed Status: ${s}`,
				shadow: true,
				reversed: true,
				enabled: true,
        symbolRadius: 0
			},
      plotOptions: {
				series: {
					borderWidth: 0,
					dataLabels: {
						enabled: false,
						format: '{point.y}'
					}
				}
			}
    }
    Highcharts.chart(this.container_popup.nativeElement, opts);
  }

  onChartType0(s: string) {
    this.chartType0 = s;
    this.loadBedStatus();
    return false;
  }

  onChartType1(s: string) {
    this.chartType1 = s;
    this.loadSpecialty();
    return false;
  }

  onChartType2(s: string) {
    this.chartType2 = s;
    this.loadAvgLOS();
    return false;
  }

  onChartType3(s: string) {
    this.chartType3 = s;
    this.loadRegistration();
    return false;
  }

  setPatientDemo(s: string) {
    this.demoType = s;
    this.loadDemographics();
  }

  onDemographics(code: string, txt: string) {
    this.demoCode = code;
    this.demoText = txt;
    this.loadDemographics();
    return false;
  }

  onWardCensus(code: string, txt: string) {
    this.wardCensusCode = code;
    this.wardCensusText = txt;
    this.loadWardCensus();
    return false;
  }

  onExpand(i: number) {
    this.expand = !this.expand;
    this.exi = i;
    if (this.expand === false) {
      if (i === 0) {
        this.container_bed_status.nativeElement.innerHTML = '';
        this.setInitHeight();
        this.loadBedStatus();
      }

      else if (i === 1) {
        this.container_ip_by_specialty.nativeElement.innerHTML = '';
        this.setInitHeight();
        this.loadSpecialty();
      }

      else if (i === 2) {
        this.container_average_los.nativeElement.innerHTML = '';
        this.setInitHeight();
        this.loadAvgLOS();
      }

      else if (i === 3) {
        this.container_ip_demographics.nativeElement.innerHTML = '';
        this.setInitHeight();
        this.loadDemographics();
      }

      else if (i === 4) {
        this.container_registration_admission.nativeElement.innerHTML = '';
        this.setInitHeight();
        this.loadRegistration();
      }

      return;
    }

    let k = window.innerHeight - 54;
    if (i === 0) {
      this.container_bed_status.nativeElement.innerHTML = '';
      this.setBoxHeight0(k);
      this.loadBedStatus();
    }
    
    else if (i === 1) {
      this.container_ip_by_specialty.nativeElement.innerHTML = '';
      this.setBoxHeight1(k);
      this.loadSpecialty();
    }

    else if (i === 2) {
      this.container_average_los.nativeElement.innerHTML = '';
      this.setBoxHeight2(k);
      this.loadAvgLOS();
    }

    else if (i === 3) {
      this.container_ip_demographics.nativeElement.innerHTML = '';
      this.setBoxHeight3(k);
      this.loadDemographics();
    }

    else if (i === 4) {
      this.container_registration_admission.nativeElement.innerHTML = '';
      this.setBoxHeight4(k);
      this.loadRegistration();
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
