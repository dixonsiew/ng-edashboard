import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse, HttpHeaders } from '@angular/common/http';
import { ConfigService } from 'src/app/config.service';

@Injectable({
  providedIn: 'root'
})
export class InpatientService {

  private baseUrl = '';

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {
    this.baseUrl = `${this.configService.config.baseUrl}/inpatient`;
  }

  getBedStatus(env: string, sessionid: string, username: string, compname: string, compid: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/bed-status`, { params: prm });
  }

  getBedStatusPopup(env: string, sessionid: string, username: string, compname: string, compid: string, bedstatus: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('sBedStatus', bedstatus)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/bed-status-popup`, { params: prm });
  }

  getSpecialty(env: string, sessionid: string, username: string, compname: string, compid: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/specialty`, { params: prm });
  }

  getAverageLOS(env: string, sessionid: string, username: string, compname: string, compid: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/average-los`, { params: prm });
  }

  getDemographics(env: string, sessionid: string, username: string, compname: string, compid: string, type: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('sType', type)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/demographics`, { params: prm });
  }

  getWardCensus(env: string, sessionid: string, username: string, compname: string, compid: string, type: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('sType', type)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/ward-census`, { params: prm });
  }

  getRegistration(env: string, sessionid: string, username: string, compname: string, compid: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/regadm`, { params: prm });
  }
}
