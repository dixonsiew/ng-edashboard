import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse, HttpHeaders } from '@angular/common/http';
import { ConfigService } from 'src/app/config.service';

@Injectable({
  providedIn: 'root'
})
export class InternalService {

  private baseUrl = '';

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) {
    this.baseUrl = `${this.configService.config.baseUrl}/referral`;
  }

  getInternal(env: string, compname: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_comp_name', compname)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/internal`, { params: prm });
  }

  getInternalPopup(env: string, compname: string, type: string, dt: string) {
    let prm: HttpParams = new HttpParams()
      .set('vx_environment', env)
      .set('vx_comp_name', compname)
      .set('sDate', dt)
      .set('sType', type)
      .set('tx', `${new Date().getTime()}`);
    return this.http.get(`${this.baseUrl}/internal-popup`, { params: prm });
  }
}
