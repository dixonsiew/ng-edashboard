import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse, HttpHeaders } from '@angular/common/http';
import { ConfigService } from 'src/app/config.service';

@Injectable({
  providedIn: 'root'
})
export class ArAgeingService {

  private baseUrl = '';

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {
    this.baseUrl = `${this.configService.config.baseUrl}/finance`;
  }

  getARAgeingReport(env: string, sessionid: string, username: string, compname: string, compid: string, type: string, topnum: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_user_session_id', sessionid)
      .set('vx_user_name', username)
      .set('vx_comp_name', compname)
      .set('COMPANY_ID', compid)
      .set('sType', type)
      .set('sTopARNum', topnum)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/ar-ageing`, { params: prm });
  }
}
