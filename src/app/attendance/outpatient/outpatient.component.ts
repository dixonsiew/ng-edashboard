import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { OutpatientAttendanceService } from "./outpatient.service";
import * as Highcharts from 'highcharts';

import { Theme } from 'src/app/app.theme';
import { BsModalRef, ModalDirective } from "ngx-bootstrap/modal";

@Component({
  selector: 'app-outpatient-attendance',
  templateUrl: './outpatient.component.html',
  styleUrls: ['./outpatient.component.scss']
})

export class OutpatientAttendanceComponent implements OnInit, AfterViewInit {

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
  sHospitalCode = '';

  durationTypeCode = '7D';
  durationTypeText = '7 Days'

  sType = 'DoctorPopup';
  selectedCategory = '';

  constructor(
    private route: ActivatedRoute,
    private readonly sv: OutpatientAttendanceService
  ) {
    this.route.queryParams.subscribe(params => {
      this.vx_environment = params['vx_environment'];
      this.vx_user_session_id = params['vx_user_session_id'];
      this.vx_user_name = params['vx_user_name'];
      this.vx_comp_name = params['vx_comp_name'];
      this.vx_scheme_code = params['vx_scheme_code'] == '' || !params['vx_scheme_code'] ? 'OCEAN' : params['vx_scheme_code'];
      this.sHospitalCode = params['sHospitalCode'];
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

    if (this.durationTypeCode == '12M') {
      this.sv.getAttendancesByMonth(
        this.vx_environment,
        this.vx_user_session_id,
        this.vx_user_name,
        12,
        this.sHospitalCode
      ).subscribe((res: any) => {
        this.set(res);
        this.spinnerMAIN = false;
      },
        (error) => {
          this.spinnerMAIN = false;
        }
      );
    }
    else if (this.durationTypeCode == '6M') {
      this.sv.getAttendancesByMonth(
        this.vx_environment,
        this.vx_user_session_id,
        this.vx_user_name,
        6,
        this.sHospitalCode
      ).subscribe((res: any) => {
        this.set(res);
        this.spinnerMAIN = false;
      },
        (error) => {
          this.spinnerMAIN = false;
        }
      );
    }
    else if (this.durationTypeCode == '30D') {
      this.sv.getAttendancesByDay(
        this.vx_environment,
        this.vx_user_session_id,
        this.vx_user_name,
        this.durationTypeCode,
        this.sHospitalCode
      ).subscribe((res: any) => {
        this.set(res);
        this.spinnerMAIN = false;
      },
        (error) => {
          this.spinnerMAIN = false;
        }
      );
    }
    else if (this.durationTypeCode == '7D') {
      this.sv.getAttendancesByDay(
        this.vx_environment,
        this.vx_user_session_id,
        this.vx_user_name,
        this.durationTypeCode,
        this.sHospitalCode
      ).subscribe((res: any) => {
        this.set(res);
        this.spinnerMAIN = false;
      },
        (error) => {
          this.spinnerMAIN = false;
        }
      );
    }
  }

  set(lx: any[]) {
    let ls = [];
    let ls1 = [];
    let dayMonthYear = 'Day/Month';

    if (this.durationTypeCode == '7D' || this.durationTypeCode == '30D') {
      for (let i = 0; i < lx.length; i++) {
        const x = lx[i];
        ls.push(x.DayMonth);
        ls1.push(x.Total);
      }
    }
    else if (this.durationTypeCode == '6M' || this.durationTypeCode == '12M') {
      dayMonthYear = 'Month/Year';
      for (let i = 0; i < lx.length; i++) {
        const x = lx[i];
        ls.push(x.YearMonth);
        ls1.push(x.Total);
      }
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
          text: dayMonthYear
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
          return `<div style="font-size:11px">${dayMonthYear}: ${this.key}</div><br/><div style="font-size:11px">Total: ${this.point.y}</div>`;
        }
      },
      series: [
        {
          name: 'Attendance Statistics',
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

  setType(s: string) {
    this.sType = s;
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
    this.sv.getAttendancesPopup(
      this.vx_environment,
      this.sType,
      this.selectedCategory,
      this.vx_user_session_id,
      this.durationTypeCode
    ).subscribe((res: any) => {
      this.showSpinner(false);
      this.setPopup(res);
      this.isModalOpen = true;
      this.modal0.show();
    })
  }

  get durationTypeLabel(): string {
    let s = '(Past 7 Days)';

    if (this.durationTypeCode === '30D') {
      s = '(Past 30 Days)';
    }

    else if (this.durationTypeCode === '6M') {
      s = '(Past 6 Months)';
    }

    else if (this.durationTypeCode === '12M') {
      s = '(Past 12 Months)';
    }

    return s;

  }

  setPopup(lx: any[]) {
    let ls = [];
    let ls1 = [];
    let xAxis_title_text = this.sType === 'DoctorPopup' ? 'Doctor Name' : 'Clinic Name';
    let tooltip_label = this.sType === 'DoctorPopup' ? 'Doctor Name' : 'Clinic Name';
    for (let i = 0; i < lx.length; i++) {
      const x = lx[i];
      if (this.sType === 'DoctorPopup') {
        ls.push(x.DOCTOR_NAME);
      }

      else {
        ls.push(x.CLINIC_NAME);
      }

      ls1.push(x.TOTALCOUNT);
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
          text: 'Attendances'
        },
        gridLineColor: '#A0A0A0'
      },
      tooltip: {
        formatter: function (this: Highcharts.TooltipFormatterContextObject) {
          let s = this.series.name;
          if (this.series.name !== 'Total') {
            s = `Total ${this.series.name}`;
          }

          return `<div style="font-size:11px">${tooltip_label}: ${this.key}</div><br/><div style="font-size:11px">${s}: ${this.point.y}</div>`;
        },
      },
      series: [
        {
          name: 'Total',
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
          groupPadding: 0.1,
          dataLabels: {
            enabled: false,
            format: '{point.y}'
          }
        }
      }
    }
    Highcharts.chart(this.container_popup.nativeElement, opts);
  }

  get infoText(): string {
    let s = 'Displays total Outpatient Attendance Report by months (up to past 7 days).';

    if (this.durationTypeCode === '30D') {
      s = 'Displays total Outpatient Attendance Report by months (up to past 30 days).'
    }

    else if (this.durationTypeCode === '6M') {
      s = 'Displays total Outpatient Attendance Report by months (up to past 6 months).'
    }

    else if (this.durationTypeCode === '12M') {
      s = 'Displays total Outpatient Attendance Report by months (up to past 12 months).'
    }

    return s;
  }

  onDurationType(code: string, txt: string) {
    this.durationTypeCode = code;
    this.durationTypeText = txt;
    this.load();
    return false;
  }

  onPopup(category: string) {
    this.selectedCategory = category;
    this.loadPopup();
  }

  onCloseModal() {
    this.sType = 'DoctorPopup';
    this.isModalOpen = false;
    this.modal0.hide();
  }

  get infoTextPopup(): string {
    let s = '';

    if (this.durationTypeCode === '7D') {
      if (this.sType === 'DoctorPopup') {
        s = 'Displays outpatient total count by Top 10 Doctors in 7 days';
      }
      else if (this.sType === 'ClinicPopup') {
        s = 'Displays outpatient total count by Top 10 Clinics in 7 days';
      }
    }

    else if (this.durationTypeCode === '30D') {
      if (this.sType === 'DoctorPopup') {
        s = 'Displays outpatient total count by Top 10 Doctors in 30 days';
      }
      else if (this.sType === 'ClinicPopup') {
        s = 'Displays outpatient total count by Top 10 Clinics in 30 days';
      }
    }

    else if (this.durationTypeCode === '6M') {
      if (this.sType === 'DoctorPopup') {
        s = 'Displays outpatient total count by Top 10 Doctors in 6 months';
      }
      else if (this.sType === 'ClinicPopup') {
        s = 'Displays outpatient total count by Top 10 Clinics in 6 months';
      }
    }

    else if (this.durationTypeCode === '12M') {
      if (this.sType === 'DoctorPopup') {
        s = 'Displays outpatient total count by Top 10 Doctors in 12 months';
      }
      else if (this.sType === 'ClinicPopup') {
        s = 'Displays outpatient total count by Top 10 Clinics in 12 months';
      }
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