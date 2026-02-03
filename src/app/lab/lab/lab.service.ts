import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse, HttpHeaders } from '@angular/common/http';
import { ConfigService } from 'src/app/config.service';

@Injectable({
  providedIn: 'root'
})
export class LabService {

  private baseUrl = '';

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {
    this.baseUrl = `${this.configService.config.baseUrl}/lab`;
  }

  getServiceClass(env: string, sessionid: string, username: string, compname: string, compid: string, rpttype: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('sRptType', rpttype)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/service-cls`, { params: prm });
  }

  getCharges(env: string, sessionid: string, username: string, compname: string, compid: string, rpttype: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('sRptType', rpttype)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/charges`, { params: prm });
  }

  getKPIStatistics(env: string, sessionid: string, username: string, compname: string, compid: string, rpttype: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('sRptType', rpttype)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/kpi-statistics`, { params: prm });
  }
}
