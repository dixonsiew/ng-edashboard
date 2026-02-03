import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConfigService } from 'src/app/config.service';

@Injectable({
  providedIn: 'root'
})
export class ReportService {

  private baseUrl = '';

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {
    this.baseUrl = `${this.configService.config.baseUrl}/admission`;
  }

  getAdmissionReportsByMonth(env: string, sessionid: string, username: string, months: number, hospital_code: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('months', `${months}`)
      .set('sHospitalCode', hospital_code)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/report/month`, { params: prm });
  }

  getAdmissionReportsByDay(env: string, sessionid: string, username: string, days: string, hospital_code: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('days', days)
      .set('sHospitalCode', hospital_code)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/report/day`, { params: prm });
  }

  getAdmissionReportPopup(env: string, type: string, sDate: string, sessionid: string, dateType: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('sType', type)
      .set('sDate', sDate)
      .set('vx_user_session_id', sessionid)
      .set('dateType', dateType)
    return this.http.get(`${this.baseUrl}/report-popup`, { params: prm });
  }
}
