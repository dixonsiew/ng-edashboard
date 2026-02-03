import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse, HttpHeaders } from '@angular/common/http';
import { ConfigService } from 'src/app/config.service';

@Injectable({
  providedIn: 'root'
})
export class OutpatientAttendanceService {

  private baseUrl = '';

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {
    this.baseUrl = `${this.configService.config.baseUrl}/attendance`;
  }

  getAttendancesByMonth(env: string, sessionid: string, username: string, months: number, hospital_code: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('months', `${months}`)
      .set('sHospitalCode', hospital_code)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/outpatient/month`, { params: prm });
  }

  getAttendancesByDay(env: string, sessionid: string, username: string, days: string, hospital_code: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('days', days)
      .set('sHospitalCode', hospital_code)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/outpatient/day`, { params: prm });
  }

  getAttendancesPopup(env: string, type: string, sDate: string, sessionid: string, dateType: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('sType', type)
      .set('sDate', sDate)
      .set('vx_user_session_id', sessionid)
      .set('dateType', dateType)
    return this.http.get(`${this.baseUrl}/outpatient-popup`, { params: prm });
  }
}
