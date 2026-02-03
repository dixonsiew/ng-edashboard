import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse, HttpHeaders } from '@angular/common/http';
import { ConfigService } from 'src/app/config.service';

@Injectable({
  providedIn: 'root'
})
export class OutpatientService {

  private baseUrl = '';

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {
    this.baseUrl = `${this.configService.config.baseUrl}/outpatient`;
  }

  getClinic(env: string, sessionid: string, username: string, compname: string, compid: string, type: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('sType', type)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/clinic`, { params: prm });
  }

  getClinicPopup(env: string, sessionid: string, username: string, compname: string, compid: string, type: string, cliniccode: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('sType', type)
      .set('sClinicCode', cliniccode)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/clinic-popup`, { params: prm });
  }

  getAttendance(env: string, sessionid: string, username: string, compname: string, compid: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/attendances`, { params: prm });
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
}
